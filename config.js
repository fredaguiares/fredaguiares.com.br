/* PAINEL DO SITE: ligue aqui as próximas camadas. Enquanto estiver "false", nada aparece para quem visita. */
window.SITE = {
  /* CAMADA 2 · CRM: cadastro na página inicial.
     "acao" é o endereço de envio que a ferramenta de CRM ou e-mail fornece (começa com https://).
     Em "campos", use os nomes que a ferramenta pede. */
  crm: {
    ligado: false,
    acao: '',
    campos: { nome: 'NOME', email: 'EMAIL' },
    titulo: 'Quer receber as próximas novidades?',
    texto: 'Deixe seu nome e seu e-mail. Eu aviso quando houver algo novo.'
  },
  /* CAMADA 3 · LOJA: página /loja. O pagamento acontece no site do parceiro (Mercado Pago, Catarse...), nunca aqui.
     Exemplo de item: { nome:'Kit de ímãs da memória', texto:'Uma linha sobre ele', preco:'R$ 00', imagem:'/loja/kit.jpg', link:'https://...' } */
  loja: {
    ligado: false,
    itens: []
  }
};
