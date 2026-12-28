/* LOJA · nada está à venda enquanto PRODUTOS não tiver item com ativo:true.
   Para vender no CPF:
   1. Crie o link de pagamento do produto no aplicativo do meio de pagamento (com o seu CPF).
   2. Copie o exemplo, preencha e troque ativo para true.
   3. Preencha VENDEDOR. A lei pede nome, CPF ou CNPJ e endereço de quem vende. Não coloque isso aqui antes de decidir: este arquivo é público.
   4. O GitHub Pages não aceita site de loja. Antes de abrir as vendas, mude a hospedagem (por exemplo, para o Cloudflare Pages).
   Exemplo:
   {nome:'Ímã Memória olfativa',texto:'Papel recortado, 7 x 7 cm.',preco:'R$ 00,00',imagem:'imagens/loja/olfativa.jpg',link:'https://...',ativo:false} */
const PRODUTOS=[];
const VENDEDOR='';
const PRAZO='';
(function(){const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const p=PRODUTOS.filter(x=>x.ativo&&/^https:/.test(x.link));if(!p.length||!VENDEDOR)return;
 document.getElementById('lista').innerHTML='<div class="kit">'+p.map(x=>`<div><img src="${e(x.imagem)}" alt="${e(x.nome)}"><h3>${e(x.nome)}</h3><p>${e(x.texto)}</p><p><b>${e(x.preco)}</b></p><a class="btn2" href="${e(x.link)}" rel="noopener">Comprar</a></div>`).join('')+'</div>';
 document.getElementById('vendedor').textContent=VENDEDOR;document.getElementById('prazo').textContent=PRAZO;
 document.querySelectorAll('.venda').forEach(x=>x.hidden=false);})();
