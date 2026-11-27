self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = e.request.url;
  if (url.endsWith('.mp3') || url.includes('/wallpapers/') || url.includes('releases/download')) return;
});
