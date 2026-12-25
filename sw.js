/* Mini Tools · Service Worker（离线预缓存首页与全部 29+14 个子工具） */
const CACHE = 'solcat-mini-tools-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './apps/base64-tool.html',
  './apps/binary-hex.html',
  './apps/case-converter.html',
  './apps/color-converter.html',
  './apps/color-picker.html',
  './apps/css-gradient.html',
  './apps/css-shadow.html',
  './apps/emoji-finder.html',
  './apps/hash-tool.html',
  './apps/html-entity.html',
  './apps/image-compress.html',
  './apps/json-formatter.html',
  './apps/lorem-gen.html',
  './apps/markdown-editor.html',
  './apps/morse-code.html',
  './apps/password-gen.html',
  './apps/qrcode-tool.html',
  './apps/regex-tester.html',
  './apps/roman-numeral.html',
  './apps/screenshot-tool.html',
  './apps/stopwatch.html',
  './apps/table-gen.html',
  './apps/text-counter.html',
  './apps/text-diff.html',
  './apps/text-sort.html',
  './apps/timer.html',
  './apps/unicode-tool.html',
  './apps/url-encoder.html',
  './apps/uuid-generator.html',
  './miniapps/2048-game/index.html',
  './miniapps/breathing-exercise/index.html',
  './miniapps/day-counter/index.html',
  './miniapps/memory-game/index.html',
  './miniapps/note-helper/index.html',
  './miniapps/note-pad/index.html',
  './miniapps/password-generator/index.html',
  './miniapps/pixel-draw/index.html',
  './miniapps/pomodoro/index.html',
  './miniapps/quick-calculator/index.html',
  './miniapps/snake-game/index.html',
  './miniapps/todo-list/index.html',
  './miniapps/typing-speed/index.html',
  './miniapps/unit-converter/index.html'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (!res || res.status !== 200) return res;
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      });
    })
  );
});
