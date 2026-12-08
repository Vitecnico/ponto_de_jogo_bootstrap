const botaoInstalar = document.getElementById('instalar');
let conviteInstalacao;

window.addEventListener('beforeinstallprompt', evento => {
    evento.preventDefault();
    conviteInstalacao = evento;
    botaoInstalar.hidden = false;
});

botaoInstalar.addEventListener('click', async () => {
    const convite = conviteInstalacao;
    conviteInstalacao = undefined;
    botaoInstalar.hidden = true;
    await convite?.prompt();
});

window.addEventListener('appinstalled', () => {
    conviteInstalacao = undefined;
    botaoInstalar.hidden = true;
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(erro => {
        console.error('Não foi possível preparar o uso offline.', erro);
    });
}
