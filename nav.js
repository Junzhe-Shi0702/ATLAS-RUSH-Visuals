(() => {
  'use strict';
  const btn=document.querySelector('.mastline .mobile');
  const nav=document.querySelector('.mastline nav');
  if(!btn || !nav) return;
  function reveal(on){
    nav.classList.toggle('open',on);
    btn.setAttribute('aria-expanded',String(on));
    btn.setAttribute('aria-label',on?'收起导航':'展开导航');
  }
  btn.addEventListener('click',()=>reveal(!nav.classList.contains('open')));
  nav.addEventListener('click',()=>reveal(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){reveal(false);btn.focus()}});
  document.addEventListener('click',e=>{if(!e.target.closest('.mastline'))reveal(false)});
})();
