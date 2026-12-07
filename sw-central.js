// Service worker mínimo da Central Magnética: só permite instalar como aplicativo.
// Não guarda nada em cache: a Central sempre abre a versão mais nova e os dados vão direto para a conta.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
