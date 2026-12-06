/*!
 * Folia iOS PWA 播放面板
 *
 * 为什么要有这个文件：
 * 原版 Folia 是「读别人播放状态」的伴侣 App，Android 通过通知监听拿到网易云在放什么。
 * iOS 系统不开放这个能力，网页更拿不到 —— 所以 PWA 版必须自己变成播放器。
 *
 * 本面板做的事：
 *   1. 提供「选择音乐」按钮，让用户从「文件」App 选本地音频
 *   2. 把选中的音频接到 Web Audio，算 32 段频谱喂给 Folia 的可视化
 *   3. 提供播放/暂停/上一首/下一首/进度条
 *   4. 写 navigator.mediaSession，让锁屏和控制中心能控制
 *
 * 不侵入 Folia 原有代码：只通过 Capacitor.Plugins.FoliaNative / FoliaCompanion 的既有契约交互。
 */
(function () {
  'use strict';
  if (window.__FOLIA_IOS_PANEL__) return;
  window.__FOLIA_IOS_PANEL__ = true;

  var FN, FC;
  var panelEl = null;
  var state = {
    files: [],
    index: -1,
    playing: false,
    durationMs: 0,
    positionMs: 0,
    title: '',
    artist: '',
    collapsed: true,
  };

  function $(sel) { return document.querySelector(sel); }

  function fmtTime(ms) {
    if (!isFinite(ms) || ms < 0) ms = 0;
    var s = Math.floor(ms / 1000);
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function buildPanel() {
    if (panelEl) return panelEl;
    panelEl = document.createElement('div');
    panelEl.id = 'folia-ios-panel';
    panelEl.innerHTML = [
      '<div class="fp-shell">',
      '  <button class="fp-handle" id="fp-toggle" aria-label="展开/收起">',
      '    <span class="fp-arrow">▾</span>',
      '  </button>',
      '  <div class="fp-body">',
      '    <div class="fp-now">',
      '      <div class="fp-title" id="fp-title">未选择音乐</div>',
      '      <div class="fp-artist" id="fp-artist">点下面按钮，从「文件」里选歌</div>',
      '    </div>',
      '    <div class="fp-progress">',
      '      <span id="fp-cur">0:00</span>',
      '      <input type="range" id="fp-seek" min="0" max="1000" value="0" step="1" />',
      '      <span id="fp-dur">0:00</span>',
      '    </div>',
      '    <div class="fp-controls">',
      '      <button class="fp-btn fp-pick" id="fp-pick">选择音乐</button>',
      '      <button class="fp-btn" id="fp-prev" aria-label="上一首">⏮</button>',
      '      <button class="fp-btn fp-main" id="fp-play" aria-label="播放">▶</button>',
      '      <button class="fp-btn" id="fp-next" aria-label="下一首">⏭</button>',
      '    </div>',
      '    <div class="fp-hint" id="fp-hint"></div>',
      '  </div>',
      '</div>',
    ].join('\n');

    // 面板与悬浮按钮都挂到 <html> 直属。
    // 注意：两者必须是兄弟节点 —— 若 fab 在面板内，面板的 transform 会让
    // fab 的 position:fixed 退化成相对父级定位，位置全错。
    var root = document.documentElement || document.body;
    root.appendChild(panelEl);

    var fabEl = document.createElement('button');
    fabEl.id = 'fp-fab';
    fabEl.className = 'fp-fab';
    fabEl.setAttribute('aria-label', '选歌播放');
    fabEl.innerHTML = '<span class="fp-fab-icon">♫</span><span class="fp-fab-text">选歌</span>';
    root.appendChild(fabEl);
    injectStyles();
    if (state.collapsed) panelEl.classList.remove('is-open');
    bindEvents();
    return panelEl;
  }

  function injectStyles() {
    if ($('#folia-ios-panel-style')) return;
    var st = document.createElement('style');
    st.id = 'folia-ios-panel-style';
    st.textContent = [
      // 关键：面板默认沉到屏幕外，由悬浮按钮拉起
      '#folia-ios-panel{position:fixed;left:0;right:0;bottom:0;z-index:2147483600;',
      '  padding:0 12px calc(16px + env(safe-area-inset-bottom,0px));',
      '  font-family:-apple-system,system-ui,"SF Pro SC","PingFang SC",sans-serif;',
      '  pointer-events:none;',
      '  transform:translateY(calc(64px + env(safe-area-inset-bottom,0px)));',
      '  transition:transform .28s cubic-bezier(.32,.72,0,1)}',
      '#folia-ios-panel.is-open{transform:translateY(0)}',
      '#folia-ios-panel.is-open .fp-shell{pointer-events:auto}',
      // 右下角悬浮按钮：始终可见，点开面板
      '.fp-fab{position:fixed;right:16px;bottom:calc(140px + env(safe-area-inset-bottom,0px));',
      '  z-index:2147483601;display:flex;align-items:center;gap:6px;',
      '  padding:11px 18px;border-radius:26px;border:1px solid rgba(247,201,24,.45);',
      '  background:rgba(24,24,28,.94);backdrop-filter:blur(14px);',
      '  -webkit-backdrop-filter:blur(14px);color:#f7c918;font-size:14px;font-weight:600;',
      '  box-shadow:0 6px 24px rgba(0,0,0,.45),0 0 0 1px rgba(247,201,24,.1);',
      '  cursor:pointer;font-family:-apple-system,system-ui,"PingFang SC",sans-serif;',
      '  transition:transform .15s,opacity .2s}',
      '.fp-fab:active{transform:scale(.95)}',
      '.fp-fab-icon{font-size:16px}',
      '#folia-ios-panel.is-open ~ .fp-fab{opacity:0;pointer-events:none}',
      // 收起时 shell 不接收事件，避免挡住悬浮按钮
      '.fp-shell{pointer-events:none;background:rgba(18,18,22,.92);backdrop-filter:blur(20px);',
      '  -webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.09);',
      '  border-radius:18px;box-shadow:0 8px 32px rgba(0,0,0,.5);overflow:hidden;',
      '  transition:transform .25s cubic-bezier(.4,0,.2,1)}',
      '.fp-handle{display:block;width:100%;height:22px;background:none;border:0;color:#8a8a92;',
      '  font-size:11px;cursor:pointer;padding:0;line-height:22px}',
      '.fp-arrow{display:inline-block;transition:transform .25s}',
      '#folia-ios-panel.is-collapsed .fp-arrow{transform:rotate(180deg)}',
      '#folia-ios-panel.is-collapsed .fp-body{display:none}',
      '.fp-body{padding:0 14px 14px}',
      '.fp-now{margin-bottom:10px;text-align:center}',
      '.fp-title{color:#fff;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.fp-artist{color:#8a8a92;font-size:12px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.fp-progress{display:flex;align-items:center;gap:8px;margin-bottom:10px}',
      '.fp-progress span{color:#6f6f78;font-size:10px;font-variant-numeric:tabular-nums;min-width:32px}',
      '.fp-progress input{flex:1;-webkit-appearance:none;height:3px;border-radius:2px;',
      '  background:rgba(255,255,255,.16);outline:none}',
      '.fp-progress input::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;',
      '  border-radius:50%;background:#f7c918;box-shadow:0 0 6px rgba(247,201,24,.6)}',
      '.fp-controls{display:flex;align-items:center;justify-content:center;gap:14px}',
      '.fp-btn{background:rgba(255,255,255,.08);border:0;color:#e8e8ea;border-radius:50%;',
      '  width:42px;height:42px;font-size:15px;cursor:pointer;display:flex;align-items:center;',
      '  justify-content:center;transition:background .15s,transform .1s}',
      '.fp-btn:active{transform:scale(.94);background:rgba(255,255,255,.16)}',
      '.fp-pick{width:auto;height:42px;border-radius:21px;padding:0 18px;font-size:13px;',
      '  background:rgba(247,201,24,.14);color:#f7c918;font-weight:600;',
      '  border:1px solid rgba(247,201,24,.3)}',
      '.fp-main{width:54px;height:54px;font-size:19px;background:rgba(247,201,24,.9);color:#111;',
      '  font-weight:700}',
      '.fp-hint{color:#6f6f78;font-size:10.5px;text-align:center;margin-top:9px;line-height:1.5;',
      '  min-height:14px}',
    ].join('');
    document.head.appendChild(st);
  }

  function bindEvents() {
    // 悬浮按钮：打开面板
    var fab = $('#fp-fab');
    if (fab) {
      fab.addEventListener('click', function (e) {
        e.stopPropagation();
        state.collapsed = false;
        panelEl.classList.add('is-open');
        panelEl.classList.remove('is-collapsed');
      });
    }

    // 面板顶部 ▾：收起
    $('#fp-toggle').addEventListener('click', function (e) {
      e.stopPropagation();
      state.collapsed = true;
      panelEl.classList.remove('is-open');
      panelEl.classList.add('is-collapsed');
    });

    $('#fp-pick').addEventListener('click', function () {
      if (!FN || !FN.pickAudioFiles) {
        setHint('播放器初始化中，请稍等…');
        return;
      }
      setHint('正在打开文件选择器…');
      FN.pickAudioFiles().then(function (res) {
        if (!res || res.canceled || !res.items || !res.items.length) {
          setHint('没有选择文件');
          return;
        }
        state.files = res.items;
        state.index = -1;
        setHint('已加载 ' + res.items.length + ' 首，正在播放…');
        playIndex(0);
      }).catch(function (e) {
        setHint('选择失败：' + (e && e.message ? e.message : e));
      });
    });

    $('#fp-play').addEventListener('click', function () {
      if (!FN) return;
      if (state.playing) {
        FN.pause();
      } else {
        if (state.index < 0 && state.files.length) playIndex(0);
        else FN.play();
      }
    });

    $('#fp-prev').addEventListener('click', function () {
      if (!state.files.length) return;
      playIndex(Math.max(0, state.index - 1));
    });
    $('#fp-next').addEventListener('click', function () {
      if (!state.files.length) return;
      playIndex(Math.min(state.files.length - 1, state.index + 1));
    });

    var seek = $('#fp-seek');
    var seeking = false;
    seek.addEventListener('input', function () { seeking = true; });
    seek.addEventListener('change', function () {
      if (FN && state.durationMs > 0) {
        var ms = (Number(seek.value) / 1000) * state.durationMs;
        FN.seek({ positionMs: ms });
      }
      seeking = false;
    });
    window.__fpSeeking = function () { return seeking; };
  }

  function setHint(txt) {
    var h = $('#fp-hint');
    if (h) h.textContent = txt || '';
  }

  function playIndex(i) {
    if (!FN || i < 0 || i >= state.files.length) return;
    state.index = i;
    setHint('');
    FN.playFile({ index: i }).then(function () {
      refreshFromNative();
    }).catch(function (e) {
      // iOS 要求用户手势触发播放；这里提示用户手动点播放键
      setHint('需要手动点一下播放键（iOS 限制）');
      var it = state.files[i];
      if (it) {
        $('#fp-title').textContent = it.title || it.name || '未命名';
        $('#fp-artist').textContent = it.artist || '';
      }
    });
  }

  function refreshFromNative() {
    if (!FN || !FN.getPlaybackState) return;
    FN.getPlaybackState().then(function (s) {
      if (!s) return;
      state.playing = !!s.playing;
      state.durationMs = s.durationMs || 0;
      state.positionMs = s.positionMs || 0;
      state.title = s.title || '';
      state.artist = s.artist || '';

      var t = $('#fp-title');
      if (t && state.title) t.textContent = state.title;
      if (t && !state.title && state.files.length) {
        var f = state.files[state.index];
        if (f) t.textContent = f.title || f.name || '';
      }
      var a = $('#fp-artist');
      if (a && state.artist) a.textContent = state.artist;

      var btn = $('#fp-play');
      if (btn) btn.textContent = state.playing ? '⏸' : '▶';

      $('#fp-dur').textContent = fmtTime(state.durationMs);
      $('#fp-cur').textContent = fmtTime(state.positionMs);

      if (!window.__fpSeeking || !window.__fpSeeking()) {
        var seek = $('#fp-seek');
        if (seek && state.durationMs > 0) {
          seek.value = String(Math.round((state.positionMs / state.durationMs) * 1000));
        }
      }

      // 同步锁屏信息
      if ('mediaSession' in navigator && state.title) {
        try {
          navigator.mediaSession.metadata = new window.MediaMetadata({
            title: state.title,
            artist: state.artist || '',
            album: state.files[state.index] ? (state.files[state.index].name || '') : '',
          });
          navigator.mediaSession.playbackState = state.playing ? 'playing' : 'paused';
          navigator.mediaSession.setActionHandler('play', function () { FN.play(); });
          navigator.mediaSession.setActionHandler('pause', function () { FN.pause(); });
          navigator.mediaSession.setActionHandler('previoustrack', function () {
            playIndex(Math.max(0, state.index - 1));
          });
          navigator.mediaSession.setActionHandler('nexttrack', function () {
            playIndex(Math.min(state.files.length - 1, state.index + 1));
          });
          navigator.mediaSession.setActionHandler('seekto', function (d) {
            if (d && typeof d.seekTime === 'number') FN.seek({ positionMs: d.seekTime * 1000 });
          });
        } catch (e) { /* ignore */ }
      }
    }).catch(function () {});
  }

  function tick() {
    refreshFromNative();
    setTimeout(tick, 500);
  }

  function start() {
    FN = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.FoliaNative;
    FC = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.FoliaCompanion;
    if (!FN) {
      setTimeout(start, 200);
      return;
    }
    buildPanel();
    tick();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
