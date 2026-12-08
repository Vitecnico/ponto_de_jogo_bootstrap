const jogosLocais = [
    {
        id: 'cores-do-jardim',
        nome: 'Cores do Jardim',
        categoria: 'Estratégia',
        jogadores: '2 a 4',
        duracao: 30,
        idade: 8,
        descricao: 'Combine peças coloridas para montar canteiros. Cada jogador ganha pontos ao completar padrões no seu jardim.'
    },
    {
        id: 'farol-em-equipe',
        nome: 'Farol em Equipe',
        categoria: 'Cooperativo',
        jogadores: '2 a 5',
        duracao: 40,
        idade: 10,
        descricao: 'Divida tarefas com o grupo para reunir suprimentos e manter o farol aceso até a tempestade passar.'
    },
    {
        id: 'feira-de-domingo',
        nome: 'Feira de Domingo',
        categoria: 'Estratégia',
        jogadores: '2 a 4',
        duracao: 25,
        idade: 8,
        descricao: 'Escolha os produtos da sua banca e troque cartas com os outros jogadores para montar as melhores cestas da feira.'
    }
];

const dados = {
    listar() {
        return jogosLocais;
    },
    detalhe(id) {
        return jogosLocais.find(jogo => jogo.id === id);
    }
};
