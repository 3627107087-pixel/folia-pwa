/*!
 * Folia iOS 适配层 (folia-ios-shim.js)
 * 目标：iOS 15.4.1 / WKWebView，把 Android 原生插件 FoliaNative / FoliaCompanion 的契约
 *       用 Web 平台能力重新实现，挂到 window.Capacitor.Plugins 上，前端无需改一行代码。
 *
 * 契约来源（逆向自 Folia-v1.0.0 普通版 DEX + main bundle）：
 *   FoliaNative.startAudioSpectrum() / stopAudioSpectrum()
 *   FoliaNative.addListener('audioSpectrum', cb)  → {bands:Uint8Array(32) 0..255, power,bass,lowMid,mid,vocal,treble}
 *   FoliaNative.setKeepScreenOn({enabled})
 *   FoliaCompanion.fetchLyrics({title, artist, duration, mediaId})
 *   FoliaCompanion.getPlaybackState() → {available, playing, state, title, artist, album, positionMs, durationMs, mediaId}
 *
 * 实现策略：
 *   - 频谱：Web Audio AnalyserNode(fftSize=1024) → 32 段对数分频 → 0..255，与原生 FFT=512 bins 对齐
 *   - 播放：本地音频文件 -> <audio> + MediaElementAudioSourceNode（同源，不触碰 CORS）
 *   - 歌词：解析本地 .lrc / 内嵌歌词；在线部分走前端已有的 fetchLyrics 兜底逻辑
 */
(function () {
  'use strict';
  if (window.__FOLIA_IOS_SHIM__) return;
  window.__FOLIA_IOS_SHIM__ = true;

  var BAND_COUNT = 32;
  var FFT_SIZE = 4096;

  var state = {
    el: null,
    ctx: null,
    src: null,
    analyser: null,
    freq: null,
    running: false,
    listeners: [],
    rafTimer: 0,
    playlist: [],
    index: -1,
  };

  function clamp255(v) { v = Math.round(v); return v < 0 ? 0 : v > 255 ? 255 : v; }

  // 对数分频，并把每段归一化到 0..255（原生同样给的是 0..255）
  function computeBands(freqData) {
    var bins = freqData.length;           // 512
    var nyquist = (state.ctx ? state.ctx.sampleRate : 44100) / 2;
    var bands = new Uint8Array(BAND_COUNT);
    var minHz = 20, maxHz = Math.min(20000, nyquist);
    var logMin = Math.log10(minHz), logMax = Math.log10(maxHz);
    var acc = { bass: 0, lowMid: 0, mid: 0, vocal: 0, treble: 0, n: 0 };
    var sum = 0;
    for (var i = 0; i < BAND_COUNT; i++) {
      var f0 = Math.pow(10, logMin + (logMax - logMin) * (i / BAND_COUNT));
      var f1 = Math.pow(10, logMin + (logMax - logMin) * ((i + 1) / BAND_COUNT));
      var b0 = Math.max(0, Math.floor(f0 / nyquist * bins));
      var b1 = Math.min(bins - 1, Math.ceil(f1 / nyquist * bins));
      var peak = 0;
      for (var b = b0; b <= b1; b++) if (freqData[b] > peak) peak = freqData[b];
      // 高频天然能量低，做一点倾斜补偿，避免 32 段看起来全挤在左边
      // 高频能量天然衰减，按对数曲线补偿到 3.2x，让 32 段分布均匀
      var tilt = 1 + Math.pow(i / BAND_COUNT, 0.7) * 2.2;
      var v = clamp255(peak * tilt);
      bands[i] = v;
      sum += v;
      var hz = (f0 + f1) / 2;
      if (hz < 250) acc.bass += v;
      else if (hz < 800) acc.lowMid += v;
      else if (hz < 3000) acc.mid += v;
      else if (hz < 6000) acc.vocal += v;
      else acc.treble += v;
      acc.n++;
    }
    var avg = clamp255(sum / BAND_COUNT);
    // 频段平均值需要按各段数量归一化，否则每档会被计数放大
    var cnt = { bass: 0, lowMid: 0, mid: 0, vocal: 0, treble: 0 };
    for (var j = 0; j < BAND_COUNT; j++) {
      var fj0 = Math.pow(10, logMin + (logMax - logMin) * (j / BAND_COUNT));
      var fj1 = Math.pow(10, logMin + (logMax - logMin) * ((j + 1) / BAND_COUNT));
      var hzj = (fj0 + fj1) / 2;
      if (hzj < 250) cnt.bass++; else if (hzj < 800) cnt.lowMid++;
      else if (hzj < 3000) cnt.mid++; else if (hzj < 6000) cnt.vocal++; else cnt.treble++;
    }
    return {
      bands: bands,
      power: avg,
      bass: cnt.bass ? clamp255(acc.bass / cnt.bass) : 0,
      lowMid: cnt.lowMid ? clamp255(acc.lowMid / cnt.lowMid) : 0,
      mid: cnt.mid ? clamp255(acc.mid / cnt.mid) : 0,
      vocal: cnt.vocal ? clamp255(acc.vocal / cnt.vocal) : 0,
      treble: cnt.treble ? clamp255(acc.treble / cnt.treble) : 0,
    };
  }

  function ensureGraph() {
    if (!state.el) {
      var a = document.createElement('audio');
      a.id = 'folia-ios-audio';
      a.setAttribute('playsinline', '');
      a.preload = 'auto';
      a.style.cssText = 'position:fixed;left:-9999px;width:1px;height:1px;opacity:0';
      document.body.appendChild(a);
      state.el = a;
      a.addEventListener('ended', function () { playNext(); });
      a.addEventListener('play', function () { patchPlayback({ playing: true, state: 'playing' }); });
      a.addEventListener('pause', function () { patchPlayback({ playing: false, state: 'paused' }); });
      a.addEventListener('loadedmetadata', function () {
        patchPlayback({ durationMs: Math.round((a.duration || 0) * 1000) });
      });
    }
    if (!state.ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      state.ctx = new AC();
      state.analyser = state.ctx.createAnalyser();
      state.analyser.fftSize = FFT_SIZE;
      state.analyser.smoothingTimeConstant = 0.55;
      state.analyser.minDecibels = -100;
      state.analyser.maxDecibels = -30;
      state.freq = new Uint8Array(state.analyser.frequencyBinCount);
      state.src = state.ctx.createMediaElementSource(state.el);
      state.src.connect(state.analyser);
      state.analyser.connect(state.ctx.destination);
    }
    return state;
  }

  function emitSpectrum() {
    if (!state.running || !state.analyser) return;
    state.analyser.getByteFrequencyData(state.freq);
    var payload = computeBands(state.freq);
    for (var i = 0; i < state.listeners.length; i++) {
      try { state.listeners[i](payload); } catch (e) { /* 单点异常不影响主循环 */ }
    }
    state.rafTimer = requestAnimationFrame(emitSpectrum);
  }

  function startSpectrum() {
    ensureGraph();
    if (state.ctx.state === 'suspended') state.ctx.resume().catch(function () {});
    if (!state.running) {
      state.running = true;
      state.rafTimer = requestAnimationFrame(emitSpectrum);
    }
    return Promise.resolve();
  }

  function stopSpectrum() {
    state.running = false;
    if (state.rafTimer) { cancelAnimationFrame(state.rafTimer); state.rafTimer = 0; }
    return Promise.resolve();
  }

  /* ---------------- 播放状态（等价 FoliaCompanion.getPlaybackState） ---------------- */

  var playback = {
    available: false, playing: false, state: 'idle',
    title: '', artist: '', album: '', positionMs: 0, durationMs: 0,
    mediaId: '', packageName: 'com.folia.ios', appLabel: 'Folia',
  };

  function patchPlayback(p) {
    for (var k in p) if (Object.prototype.hasOwnProperty.call(p, k)) playback[k] = p[k];
    if (state.el && state.el.currentSrc) {
      playback.positionMs = Math.round((state.el.currentTime || 0) * 1000);
      playback.durationMs = Math.round((state.el.duration || 0) * 1000);
    }
    syncMediaSession();
    notifyPlayback();
  }

  var playbackListeners = [];
  function notifyPlayback() {
    for (var i = 0; i < playbackListeners.length; i++) {
      try { playbackListeners[i](Object.assign({}, playback)); } catch (e) {}
    }
  }

  function syncMediaSession() {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: playback.title || 'Folia',
        artist: playback.artist || '',
        album: playback.album || '',
      });
      navigator.mediaSession.playbackState = playback.playing ? 'playing' : 'paused';
    } catch (e) {}
  }

  function parseMeta(file) {
    // 文件名通常是 "歌手 - 标题" 或 "标题"
    var name = (file.name || '').replace(/\.[^.]+$/, '');
    var m = name.split(/\s*-\s*/);
    return m.length >= 2
      ? { artist: m[0].trim(), title: m.slice(1).join(' - ').trim() }
      : { artist: '未知艺术家', title: name.trim() };
  }

  function playIndex(i) {
    if (!state.playlist.length) return Promise.reject(new Error('playlist empty'));
    state.index = Math.max(0, Math.min(i, state.playlist.length - 1));
    var file = state.playlist[state.index];
    var meta = parseMeta(file);
    if (state.el.src) URL.revokeObjectURL(state.el.src.split('#')[0]);
    state.el.src = URL.createObjectURL(file);
    patchPlayback({
      available: true, title: meta.title, artist: meta.artist, album: '',
      mediaId: 'local:' + state.index, playing: false, state: 'ready', positionMs: 0,
    });
    return state.el.play().then(function () {
      patchPlayback({ playing: true, state: 'playing' });
      startSpectrum();
    }).catch(function (err) {
      patchPlayback({ playing: false, state: 'paused' });
      throw err;
    });
  }

  function playNext() {
    if (!state.playlist.length) return;
    playIndex((state.index + 1) % state.playlist.length);
  }

  /* ---------------- 原生插件替身 ---------------- */

  function makePlugin(name, impl) {
    var listeners = {};
    impl.addListener = function (eventName, cb) {
      (listeners[eventName] = listeners[eventName] || []).push(cb);
      if (eventName === 'audioSpectrum') state.listeners.push(cb);
      if (eventName === 'playbackState') playbackListeners.push(cb);
      return {
        remove: function () {
          var arr = listeners[eventName] || [];
          var k = arr.indexOf(cb); if (k >= 0) arr.splice(k, 1);
          var s = state.listeners.indexOf(cb); if (s >= 0) state.listeners.splice(s, 1);
          var p = playbackListeners.indexOf(cb); if (p >= 0) playbackListeners.splice(p, 1);
        },
      };
    };
    impl.removeAllListeners = function () {
      listeners = {}; state.listeners.length = 0; playbackListeners.length = 0;
      return Promise.resolve();
    };
    impl.__name = name;
    return impl;
  }

  var FoliaNative = makePlugin('FoliaNative', {
    startAudioSpectrum: startSpectrum,
    stopAudioSpectrum: stopSpectrum,
    requestSpectrumPermission: function () { return Promise.resolve({ granted: true }); },
    hasAudioSpectrumListeners: function () { return Promise.resolve({ enabled: state.listeners.length > 0 }); },
    setKeepScreenOn: function (o) {
      var on = !!(o && o.enabled);
      try {
        if (on) {
          if (navigator.wakeLock && !state._wl) {
            navigator.wakeLock.request('screen').then(function (s) { state._wl = s; }).catch(function () {});
          }
        } else if (state._wl) { state._wl.release(); state._wl = null; }
      } catch (e) {}
      return Promise.resolve();
    },
    pickAudioFiles: function () {
      // iOS 关键点：
      //  1) input 必须真实挂在 DOM 里，且不能用 display:none（Safari 会忽略）
      //  2) 必须在用户手势的同一调用栈里触发 click()
      //  3) 用 position:fixed;opacity:0 隐藏，不能用 visibility:hidden
      if (!state._input) {
        var input = document.createElement('input');
        input.type = 'file';
        input.accept = 'audio/*,.mp3,.m4a,.aac,.wav,.flac,.ogg,.opus';
        input.multiple = true;
        input.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
        document.body.appendChild(input);
        state._input = input;

        input.addEventListener('change', function () {
          var files = Array.prototype.slice.call(input.files || []);
          var pending = state._pending;
          state._pending = null;
          if (!files.length) {
            if (pending) pending({ canceled: true, items: [] });
            return;
          }
          state.playlist = files;
          state.index = -1;
          if (pending) {
            pending({
              canceled: false,
              items: files.map(function (f, i) {
                var meta = parseMeta(f);
                return { index: i, name: f.name, title: meta.title, artist: meta.artist, size: f.size };
              }),
            });
          }
          // 允许再次选同一批文件
          input.value = '';
        });
      }

      return new Promise(function (resolve) {
        state._pending = resolve;
        // 同步触发，保证在用户手势栈内
        state._input.click();
        // 超时兜底：用户取消时 iOS 某些版本不触发 change
        setTimeout(function () {
          if (state._pending === resolve) {
            state._pending = null;
            resolve({ canceled: true, items: [] });
          }
        }, 120000);
      });
    },
    playFile: function (o) { return playIndex((o && o.index) | 0); },
    next: function () { playNext(); return Promise.resolve(); },
    play: function () { return state.el ? state.el.play() : Promise.resolve(); },
    pause: function () { if (state.el) state.el.pause(); return Promise.resolve(); },
    seek: function (o) {
      if (state.el && o && typeof o.positionMs === 'number') {
        state.el.currentTime = Math.max(0, o.positionMs / 1000);
      }
      return Promise.resolve();
    },
    getPlaybackState: function () { return Promise.resolve(Object.assign({}, playback)); },
    getAudioSpectrum: function () {
      if (!state.analyser) return Promise.resolve(null);
      state.analyser.getByteFrequencyData(state.freq);
      return Promise.resolve(computeBands(state.freq));
    },
    setAudioMuted: function (o) { if (state.el) state.el.muted = !!(o && o.muted); return Promise.resolve(); },
  });

  /* ---------------- 歌词：本地 .lrc 优先 ---------------- */
  function parseLrc(text) {
    var lines = [];
    var re = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
    text.split(/\r?\n/).forEach(function (raw) {
      var stamps = [];
      var m;
      re.lastIndex = 0;
      while ((m = re.exec(raw))) {
        var ms = parseInt(m[1], 10) * 60000 + parseInt(m[2], 10) * 1000;
        if (m[3]) ms += parseInt((m[3] + '00').slice(0, 3), 10);
        stamps.push(ms);
      }
      var body = raw.replace(re, '').trim();
      if (!body) return;
      stamps.forEach(function (t) { lines.push({ t: t, x: body }); });
    });
    lines.sort(function (a, b) { return a.t - b.t; });
    return lines;
  }

  var FoliaCompanion = makePlugin('FoliaCompanion', {
    getPlaybackState: function () { return Promise.resolve(Object.assign({}, playback)); },
    fetchLyrics: function (o) {
      // 有同名 .lrc 就返回本地歌词；否则让前端走它自己的在线兜底
      var title = (o && o.title) || '';
      if (!title) return Promise.resolve({ source: 'ios-local', lines: [], provider: 'ios' });
      var hit = (state.lyricMap || {})[title];
      if (hit) {
        return Promise.resolve({ source: 'ios-local', provider: 'ios', lines: hit, hasTranslation: false, wordTimed: false });
      }
      return Promise.resolve({ source: 'ios-local', provider: 'ios', lines: [], error: 'no local lyric' });
    },
    importLyric: function (o) {
      state.lyricMap = state.lyricMap || {};
      if (o && o.title) state.lyricMap[o.title] = parseLrc(o.text || '');
      return Promise.resolve({ ok: true });
    },
    setKeepScreenOn: function (o) { return FoliaNative.setKeepScreenOn(o); },
  });


  // 测试钩子：直接注入本地文件数组并播放/暂停，供自动化验证使用
  FoliaNative.__testLoadFiles = function (files) {
    state.playlist = files.slice();
    state.index = -1;
    return Promise.resolve({ ok: true, count: files.length });
  };
  FoliaNative.__testPlay = function (i) { return playIndex(i || 0); };
  FoliaNative.__testStop = function () { if (state.el) state.el.pause(); return Promise.resolve(); };
  FoliaNative.__debug = function () {
    return {
      hasEl: !!state.el, hasCtx: !!state.ctx, running: state.running,
      listeners: state.listeners.length, playlist: state.playlist.length,
      index: state.index, ctxState: state.ctx ? state.ctx.state : null,
      sampleRate: state.ctx ? state.ctx.sampleRate : null,
    };
  };

  /* ---------------- WebGL 上下文恢复 ----------------
   * iOS WKWebView 在内存压力下会丢弃 WebGL 上下文（CONTEXT_LOST），
   * 原生 Android 版由 Chromium 的 GPU 进程兜底，iOS 上需要显式恢复。
   * 这里监听 canvas 的 webglcontextlost 事件，阻止默认行为并尝试恢复。
   */
  function installWebGLRecovery() {
    var patched = new WeakSet();

    function patch(canvas) {
      if (!canvas || patched.has(canvas)) return;
      patched.add(canvas);
      canvas.addEventListener('webglcontextlost', function (e) {
        // 阻止默认：允许后续 restore
        e.preventDefault();
        console.warn('[Folia] WebGL context lost, waiting for restore');
      }, false);
      canvas.addEventListener('webglcontextrestored', function () {
        console.warn('[Folia] WebGL context restored');
      }, false);
    }

    function scan() {
      document.querySelectorAll('canvas').forEach(patch);
    }

    scan();
    // 可视化 canvas 是动态插入的，用 MutationObserver 跟进
    try {
      var mo = new MutationObserver(function (muts) {
        var need = false;
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].addedNodes && muts[i].addedNodes.length) { need = true; break; }
        }
        if (need) scan();
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) { /* ignore */ }

    // 页面回到前台时重扫一次（iOS 切后台常丢上下文）
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) setTimeout(scan, 300);
    });
  }

  function install() {
    window.Capacitor = window.Capacitor || {};
    var cap = window.Capacitor;
    cap.getPlatform = function () { return 'ios'; };
    cap.isNativePlatform = function () { return true; };
    cap.convertFileSrc = function (u) { return u; };
    cap.Plugins = cap.Plugins || {};
    cap.Plugins.FoliaNative = FoliaNative;
    cap.Plugins.FoliaCompanion = FoliaCompanion;
    // 让前端的 "是否在 Android 容器内" 判定为真，避免直接弹横幅
    window.__FOLIA_IOS_SHIM__READY = true;
    installWebGLRecovery();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
  // 主 bundle 是 module，可能晚于本脚本执行，再兜底挂一次
  setTimeout(install, 0);
  setTimeout(install, 500);
})();
