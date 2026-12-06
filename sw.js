/*!
 * Folia PWA Service Worker
 *
 * 目标：让 Folia 在 iOS Safari「添加到主屏幕」后能完全离线运行。
 * 策略：
 *   - 首次访问时把整个 App 外壳（HTML/JS/CSS/字体/图标）预缓存
 *   - 之后所有请求走 cache-first，离线也能开
 *   - 音频文件（/__folia_audio/ 或无扩展名 blob）不进缓存，避免占满配额
 */

const VERSION = 'folia-v1';
const SHELL_CACHE = `${VERSION}-shell`;

// 核心外壳：必须在 install 阶段全部成功的
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/ios-folia-shim.js',
  '/manifest.json',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      // 逐个添加，单个失败不影响整体（大 bundle 偶尔超时）
      await Promise.all(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      );
      // 首屏后立刻接管
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k.startsWith('folia-') && k !== SHELL_CACHE).map((k) => caches.delete(k))
      );
      await self.clients.claim();
      precacheRemaining();
    })()
  );
});

// 后台增量预缓存：把 assets/ 目录里没缓存的文件补上
async function precacheRemaining() {
  try {
    const cache = await caches.open(SHELL_CACHE);
    // 从主 bundle 的引用推断资源清单过于复杂，直接抓 index.html 里的 preload 列表
    const res = await fetch('/index.html', { cache: 'no-store' });
    const html = await res.text();
    const urls = new Set();

    // 匹配 src="/xxx" 和 href="/xxx"
    const re = /(?:src|href)\s*=\s*["'](\/[^"']+)["']/g;
    let m;
    while ((m = re.exec(html))) {
      const u = m[1];
      if (!u.startsWith('//') && !urls.has(u)) urls.add(u);
    }

    // 主 bundle 里的动态 import 指向大量可视化 chunk，逐个挖出来
    // 形如 import("/assets/VisualizerXxx-HASH.js") 或 "assets/xxx.js"
    const walkBundle = async (bundlePath, depth) => {
      if (depth > 2) return;
      let text;
      try {
        const r = await fetch(bundlePath, { cache: 'no-store' });
        if (!r.ok) return;
        text = await r.text();
      } catch { return; }
      const found = new Set();
      const re2 = /["'`(]\/?(assets\/[A-Za-z0-9_\-\.]+\.(?:js|css|png|webp|json|woff2?|wasm))["'`)]/g;
      let mm;
      while ((mm = re2.exec(text))) {
        const u = '/' + mm[1];
        if (!urls.has(u)) { urls.add(u); found.add(u); }
      }
      // 继续挖新发现的 js chunk
      for (const u of found) {
        if (u.endsWith('.js')) await walkBundle(u, depth + 1);
      }
    };

    // 从已缓存的主 bundle 开始挖
    for (const u of [...urls]) {
      if (u.includes('main-') && u.endsWith('.js')) await walkBundle(u, 0);
    }

    // 逐个补缓存（限制并发，避免打爆）
    const list = [...urls];
    const CONCURRENCY = 4;
    let i = 0;
    async function worker() {
      while (i < list.length) {
        const u = list[i++];
        if (await cache.match(u)) continue;
        try {
          await cache.add(new Request(u, { cache: 'reload' }));
        } catch {
          /* 单个失败忽略 */
        }
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  } catch {
    /* 离线时忽略 */
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // 只处理同源 GET
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // 音频/视频不进缓存，直接走网络（本地 blob 也会绕过这里）
  if (/\.(mp3|m4a|flac|wav|ogg|aac|mp4|webm)$/i.test(url.pathname)) return;

  // 封面缩略图协议直通
  if (url.pathname.startsWith('/__folia_cover/')) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const hit = await cache.match(req, { ignoreSearch: url.pathname === '/' });
      if (hit) return hit;

      try {
        const res = await fetch(req);
        // 只缓存成功的同源静态资源
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          cache.put(req, copy).catch(() => {});
        }
        return res;
      } catch (err) {
        // 离线且没缓存：导航请求退回 index.html，保证 App 能开
        if (req.mode === 'navigate') {
          const shell = await cache.match('/index.html');
          if (shell) return shell;
        }
        throw err;
      }
    })()
  );
});

// 允许页面主动要求预缓存全部��源
self.addEventListener('message', (event) => {
  if (event.data === 'precache-all') {
    precacheRemaining().then(() => {
      event.source?.postMessage({ type: 'precache-done' });
    });
  }
});
