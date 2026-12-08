const telaLista = document.getElementById('tela-lista');
const telaDetalhe = document.getElementById('tela-detalhe');
const filtro = document.getElementById('categoria');
const lista = document.getElementById('jogos');
const estadoLista = document.getElementById('estado-lista');
const recarregar = document.getElementById('recarregar');
const painel = document.getElementById('painel-jogo');
const categoriaJogo = document.getElementById('categoria-jogo');
const tituloJogo = document.getElementById('titulo-jogo');
const resumoJogo = document.getElementById('resumo-jogo');
const estadoJogo = document.getElementById('estado-jogo');
const sobreJogo = document.getElementById('sobre-jogo');
const descricaoJogo = document.getElementById('descricao-jogo');
const idadeJogo = document.getElementById('idade-jogo');

const modeloCartao = document.createElement('template');
modeloCartao.innerHTML = `
    <div class="col">
        <article class="card card-jogo h-100">
            <div class="card-body d-flex flex-column align-items-start p-4">
                <p class="categoria rounded-pill px-3 py-1 mb-3"></p>
                <h2 class="h4"></h2>
                <p class="text-body-secondary"></p>
                <a class="btn btn-jogo mt-auto">Ver detalhes</a>
            </div>
        </article>
    </div>
`;

let jogos;
let ultimaNavegacao = 0;
let ultimoJogoVisitado;

function resumo(jogo) {
    return `${jogo.jogadores} jogadores · ${jogo.duracao} min`;
}

function mostrarLista() {
    const selecionados = jogos.filter(jogo => !filtro.value || jogo.categoria === filtro.value);
    lista.replaceChildren();

    for (const jogo of selecionados) {
        const cartao = modeloCartao.content.cloneNode(true);
        cartao.querySelector('article').dataset.categoria = jogo.categoria;
        cartao.querySelector('.categoria').textContent = jogo.categoria;
        cartao.querySelector('h2').textContent = jogo.nome;
        cartao.querySelector('.text-body-secondary').textContent = resumo(jogo);

        const link = cartao.querySelector('a');
        link.id = `ver-${jogo.id}`;
        link.href = `#${jogo.id}`;
        link.setAttribute('aria-label', `Ver detalhes de ${jogo.nome}`);
        lista.append(cartao);
    }

    estadoLista.textContent = selecionados.length ? '' : 'Nenhum jogo encontrado.';
}

async function navegar() {
    if (!jogos) {
        return;
    }

    const navegacao = ++ultimaNavegacao;
    const id = location.hash.slice(1);

    if (!id) {
        telaDetalhe.hidden = true;
        telaLista.hidden = false;
        if (ultimoJogoVisitado) {
            const link = document.getElementById(`ver-${ultimoJogoVisitado}`);
            (link || filtro).focus();
            ultimoJogoVisitado = undefined;
        }
        return;
    }

    const jogo = jogos.find(item => item.id === id);
    telaLista.hidden = true;
    telaDetalhe.hidden = false;
    sobreJogo.hidden = true;
    painel.dataset.categoria = jogo?.categoria ?? '';
    categoriaJogo.hidden = !jogo;
    categoriaJogo.textContent = jogo?.categoria ?? '';
    tituloJogo.textContent = jogo?.nome ?? 'Jogo não encontrado';
    resumoJogo.textContent = jogo ? resumo(jogo) : '';
    estadoJogo.textContent = '';
    tituloJogo.focus();
    ultimoJogoVisitado = id;

    if (!jogo) {
        return;
    }

    estadoJogo.textContent = 'Carregando detalhes…';
    try {
        const detalhe = await dados.detalhe(jogo.id);
        if (navegacao !== ultimaNavegacao) {
            return;
        }
        descricaoJogo.textContent = detalhe.descricao;
        idadeJogo.textContent = `A partir de ${detalhe.idade} anos`;
        estadoJogo.textContent = '';
        sobreJogo.hidden = false;
    } catch {
        if (navegacao === ultimaNavegacao) {
            estadoJogo.textContent = 'Não foi possível carregar os detalhes. Volte ao catálogo e tente novamente.';
        }
    }
}

async function carregarLista() {
    recarregar.hidden = true;
    estadoLista.textContent = 'Carregando jogos…';
    try {
        jogos = await dados.listar();
    } catch {
        estadoLista.textContent = 'Não foi possível carregar o catálogo.';
        recarregar.hidden = false;
        return;
    }

    filtro.disabled = false;
    mostrarLista();
    navegar();
}

filtro.addEventListener('change', mostrarLista);
recarregar.addEventListener('click', carregarLista);
window.addEventListener('hashchange', navegar);
carregarLista();
