/* Mapa da Memória · banners e medição.
   BANNERS fica vazio por enquanto: nada aparece no site.
   Para ligar um banner, copie o exemplo, troque ativo para true e escolha o lugar (slot).
   Lugares: inicio-apos-edicoes, inicio-fim, perguntas-meio, sobre-palestras, sobre-videos, memoria-fim.
   Exemplo:
   {id:'ima-cheiro', slot:'memoria-fim', tipo:'loja', titulo:'Leve esta memória para a geladeira',
    texto:'Ímã em papel recortado.', botao:'Ver o ímã', url:'https://...', imagem:'imagens/loja/ima.jpg',
    ativo:false, so:['memoria-olfativa']}   // so: páginas onde aparece (opcional) */
const BANNERS=[];
(function(){
  const page=location.pathname.split('/').pop().replace('.html','')||'inicio';
  const tag=(u,b)=>{try{const x=new URL(u,location.href);x.searchParams.set('utm_source','mapadamemoria');x.searchParams.set('utm_medium','banner');x.searchParams.set('utm_campaign',b.slot);x.searchParams.set('utm_content',b.id);return x.href;}catch(_){return u;}};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const pre=document.currentScript&&document.currentScript.getAttribute('src').startsWith('../')?'../':'';
  document.querySelectorAll('[data-slot]').forEach(el=>{
    const b=BANNERS.find(x=>x.ativo&&x.slot===el.dataset.slot&&(!x.so||x.so.includes(page)));if(!b)return;
    el.innerHTML=`<a class="bnr" href="${tag(b.url,b)}" data-ev="banner-${esc(b.id)}">${b.imagem?`<img src="${pre}${esc(b.imagem)}" alt="" loading="lazy">`:''}<div><b>${esc(b.titulo)}</b><span>${esc(b.texto)}</span><em>${esc(b.botao)} →</em></div></a>`;
    el.hidden=false;
  });
  /* medição: conta cliques em convites e banners quando o GoatCounter estiver ligado */
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-cta],a[data-ev],a.vt');if(!a||!window.goatcounter||!window.goatcounter.count)return;
    window.goatcounter.count({path:'clique-'+(a.dataset.ev||a.dataset.cta||'edicao')+'-'+page,title:a.textContent.trim().slice(0,60),event:true});});
})();
