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
// 部署路径可能是子目录（如 /folia-pwa/），用 registration.scope 动态推导
const SCOPE = self.registration.scope;               // e.g. https://x.github.io/folia-pwa/
const BASE = new URL(SCOPE).pathname;                 // e.g. /folia-pwa/
const u = (p) => BASE + p.replace(/^\//, '');        // u('x.js') -> /folia-pwa/x.js

const CORE_ASSETS = [
  u(''),
  u('index.html'),
  u('ios-folia-shim.js'),
  u('manifest.json'),
  u('apple-touch-icon.png'),
  u('icon-192.png'),
  u('icon-512.png'),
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

// 后台增量预缓存：先把 index.html 引用的资源缓存，再挖 main bundle 里的 chunk
async function precacheRemaining() {
  try {
    const cache = await caches.open(SHELL_CACHE);
    const urls = new Set();

    // 1) index.html 里的 src/href（含 ./ 与 / 两种写法）
    const res = await fetch(u('index.html'), { cache: 'no-store' });
    const html = await res.text();
    const reHtml = /(?:src|href)\s*=\s*["'](\.?\/[^"']+)["']/g;
    let mh;
    while ((mh = reHtml.exec(html))) {
      const p = mh[1].replace(/^\.?\//, '');
      if (!p || p.startsWith('//')) continue;
      urls.add(BASE + p);
    }

    // 2) 主 bundle 里以 "./" 引用的 chunk（这是 Vite 输出 chunk 的方式）
    const mainBundle = [...urls].find((x) => x.includes('main-') && x.endsWith('.js'));
    const visited = new Set();
    async function crawl(url) {
      if (visited.has(url) || visited.size > 200) return;
      visited.add(url);
      let text;
      try {
        const r = await fetch(url, { cache: 'no-store' });
        if (!r.ok) return;
        text = await r.text();
      } catch { return; }
      const reChunk = /"\.\/([^"]+\.(?:js|css))"/g;
      let mc;
      const newOnes = [];
      while ((mc = reChunk.exec(text))) {
        const full = u('assets/' + mc[1]);
        if (!urls.has(full)) { urls.add(full); newOnes.push(full); }
      }
      for (const n of newOnes) {
        if (n.endsWith('.js')) await crawl(n);
      }
    }
    if (mainBundle) await crawl(mainBundle);

    // 3) 并发补缓存
    const list = [...urls];
    const CONCURRENCY = 3;
    let i = 0;
    async function worker() {
      while (i < list.length) {
        const target = list[i++];
        if (await cache.match(target)) continue;
        let ok = false;
        for (let attempt = 0; attempt < 2 && !ok; attempt++) {
          try {
            await cache.add(new Request(target, { cache: 'reload' }));
            ok = true;
          } catch {
            await new Promise((r) => setTimeout(r, 300));
          }
        }
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    const done = (await cache.keys()).length;
    self.clients.matchAll().then((cs) => cs.forEach((c) => c.postMessage({ type: 'precache-done', count: done })));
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
          const shell = await cache.match(u('index.html'));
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
