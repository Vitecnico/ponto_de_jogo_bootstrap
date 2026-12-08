const dados = {
    async listar() {
        const resposta = await fetch('../ws/dados/jogos.json');
        if (!resposta.ok) {
            throw new Error('Falha na consulta do catálogo.');
        }
        return resposta.json();
    },
    async detalhe(id) {
        const resposta = await axios.get(`../ws/dados/jogos/${encodeURIComponent(id)}.json`);
        return resposta.data;
    }
};
