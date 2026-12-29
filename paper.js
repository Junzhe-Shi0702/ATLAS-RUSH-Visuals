(() => {
  'use strict';
  const get=sel=>document.querySelector(sel);
  const bar=get('.ticker');
  const sections=Array.from(document.querySelectorAll('.story section'));
  const toc=get('aside.toc');
  const links=Array.from(toc.querySelectorAll('a'));
  const mobile=get('.tocMobile');
  mobile.addEventListener('click',e=>{if(e.target.closest('a'))mobile.open=false});
  let current=-1,waiting=false;
  function draw(){
    waiting=false;
    const total=document.documentElement.scrollHeight-innerHeight;
    bar.style.width=Math.min(100,Math.max(0,scrollY/Math.max(1,total)*100))+'%';
    const ref=innerHeight*.31;
    let index=0;
    sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=ref)index=i});
    if(index!==current){
      current=index;
      links.forEach((a,i)=>a.setAttribute('aria-current',String(i===index)));
      const anchor=links[index],r=anchor.getBoundingClientRect(),t=toc.getBoundingClientRect();
      if(r.bottom>t.bottom-12||r.top<t.top+12)toc.scrollTop+=r.top-t.top-toc.clientHeight*.44;
    }
  }
  function refresh(){
    if(waiting)return;
    waiting=true;requestAnimationFrame(draw);
  }
  for(const type of ['scroll','resize','load'])addEventListener(type,refresh,{passive:true});
  draw();
  for(const box of document.querySelectorAll('.slider')){
    const input=box.querySelector('input');
    function shift(){
      const v=Number(input.value);
      box.style.setProperty('--wipe',v+'%');
      box.querySelector('.a').hidden=v<21;box.querySelector('.b').hidden=v>79;
      input.setAttribute('aria-valuetext','左图 '+v+'%，右图 '+(100-v)+'%');
    }
    input.addEventListener('input',shift);shift();
  }
})();
