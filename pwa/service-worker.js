const prefixoCache = 'ponto-de-jogo-';
// Atualize a versão ao modificar os arquivos que serão usados offline.
const nomeCache = prefixoCache + 'v1';

const arquivos = [
    './',
    './index.html',
    './script.js',
    './manifest.json',
    './imagens/icone192.png',
    './imagens/icone512.png',
    '../comum/estilos.css',
    '../comum/catalogo.js',
    '../vendor/bootstrap.min.css',
    '../vendor/axios.min.js',
    '../ws/dados.js',
    '../ws/dados/jogos.json',
    '../ws/dados/jogos/cores-do-jardim.json',
    '../ws/dados/jogos/farol-em-equipe.json',
    '../ws/dados/jogos/feira-de-domingo.json'
];

self.addEventListener('install', evento => {
    evento.waitUntil(
        caches.open(nomeCache)
            .then(cache => cache.addAll(arquivos))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', evento => {
    evento.waitUntil(
        caches.keys()
            .then(chaves => Promise.all(chaves.filter(chave => (
                chave.startsWith(prefixoCache) && chave !== nomeCache
            )).map(chave => caches.delete(chave))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', evento => {
    if (evento.request.method !== 'GET') {
        return;
    }

    evento.respondWith(
        caches.open(nomeCache)
            .then(cache => cache.match(evento.request))
            .then(resposta => resposta || fetch(evento.request))
    );
});
