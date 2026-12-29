/* Solar Ark — film frames, comparison plates and a synchronized street plan. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const all=selector=>Array.from(document.querySelectorAll(selector));
  const on=(id,event,fn)=>$(id).addEventListener(event,fn);
  const put=(id,t)=>{$(id).textContent=t};
  const pad=n=>String(n).padStart(2,'0');
  const stamp=f=>pad(Math.floor(f/3600))+':'+((f%3600)/60).toFixed(2).padStart(5,'0');
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const styleRange=el=>el.style.setProperty('--amount',(100*(+el.value-+el.min)/(+el.max-+el.min))+'%');
  function choose(selector,key,name){
    for(const el of all(selector)) el.setAttribute('aria-pressed',String(el.dataset[key]===name));
  }
  const clips={
    eclipse:[2555,2372,2578,'横越黑影','几艘引航艇从吸积盘前方飞过'],
    gate:[84,52,249,'第一扇门','片名装在两扇水平滑门上'],
    city:[5338,5256,5486,'穿过西城','阳台与玻璃廊桥围出弯曲的住宅街'],
    flank:[6166,6000,6211,'装配廊反弯','引航艇转向，左右两列翼板向远方飞去'],
    shaft:[6859,6838,7018,'从 O 进入','立体字的中孔对准三列机箱围成的长井']
  };
  let take='eclipse',selected=0;
  const hero=$('heroPic'),movie=$('replay'),theater=$('theater'),contact=$('contact'),run=$('run');
  for(const el of all('[data-hero]')) el.addEventListener('click',()=>{
    take=el.dataset.hero;
    const [f,,,label,alt]=clips[take];
    hero.src='plates/'+f+'.webp';hero.alt=alt;
    put('sceneTime',stamp(f));put('sceneName',label);
    choose('[data-hero]','hero',take);
  });
  function screen(clip){
    run.pause();
    const video=Boolean(clip);
    movie.hidden=!video;$('still').hidden=video;$('modSteps').hidden=video;
    if(video){
      const [,a,b,label]=clips[clip];
      put('detailTitle',label+'　/　无声片段');
      put('detailTime',stamp(a)+' – '+stamp(b)+'　·　'+(b-a)+' 帧');
      movie.src='shots/'+clip+'.mp4';movie.muted=true;
    }else{
      const [f,,,name,caption]=panels[selected];
      put('detailTitle',pad(selected+1)+'　/　'+name);
      put('detailTime',stamp(f)+'　·　F'+f);
      $('still').src='plates/'+f+'.webp';$('still').alt=caption;
    }
    if(!theater.open) theater.showModal();
    if(video) movie.play().catch(()=>{ /* 系统若限制自动播放，使用原生播放键。 */ });
  }
  on('watch','click',()=>screen(take));
  on('enlarge','click',()=>screen());
  theater.addEventListener('close',()=>{movie.pause();movie.removeAttribute('src');movie.load()});
  for(const dlg of [contact,theater]){
    dlg.querySelector('[data-close]').addEventListener('click',()=>dlg.close());
    dlg.addEventListener('click',e=>{
      const r=dlg.getBoundingClientRect();
      if(e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close();
    });
  }
  const clipAt=i=>Object.keys(clips).find(k=>panels[i][0]>=clips[k][1]&&panels[i][0]<clips[k][2]);
  on('playScene','click',()=>screen(clipAt(selected)));
  const reel=$('reel');
  function build(parent,grid){
    panels.forEach(([f,,,name],i)=>{
      const btn=document.createElement('button');
      const img=document.createElement('img'),tag=document.createElement('span');
      img.loading='lazy';img.alt='';img.width=192;img.height=108;img.src='plates/'+f+'.webp';
      btn.dataset.index=i;btn.setAttribute('aria-label',pad(i+1)+' '+name);
      btn.setAttribute('aria-pressed',String(selected===i));
      tag.textContent=pad(i+1)+(grid?'　'+name:'');
      btn.append(img,tag);parent.append(btn);
      btn.addEventListener('click',()=>{
        if(grid) contact.close();
        select(i,true);
        if(grid) $('atlas').scrollIntoView({block:'start',behavior:'instant'});
      });
    });
  }
  function select(want,save){
    selected=clamp(want,0,panels.length-1);
    const [f,a,b,name,copy]=panels[selected];
    $('frame').src='plates/'+f+'.webp';$('frame').alt=copy;
    put('num',pad(selected+1));put('scene',name);put('span',stamp(a)+' – '+stamp(b+1));
    put('tc',stamp(f));put('caption',copy);
    $('seek').value=selected;
    $('seek').setAttribute('aria-valuetext','第 '+(selected+1)+' 幅，'+name);
    styleRange($('seek'));$('playScene').hidden=!clipAt(selected);
    choose('[data-index]','index',String(selected));
    const btn=reel.children[selected];
    reel.scrollTo({left:btn.offsetLeft-reel.children[0].offsetLeft+(btn.offsetWidth-reel.clientWidth)/2,behavior:!save||reduced.matches?'instant':'smooth'});
    all('[data-go]').forEach(btn=>{btn.disabled=selected+(+btn.dataset.go)<0||selected+(+btn.dataset.go)>=panels.length});
    if(theater.open&&movie.hidden)screen();
    if(save) {
      try{history.replaceState(null,'','#frame-'+pad(selected+1))}catch{}
    }
  }
  build(reel,false);
  for(const btn of all('[data-go]'))btn.addEventListener('click',()=>select(selected+Number(btn.dataset.go),true));
  on('seek','input',e=>select(Number(e.target.value),true));
  on('openGrid','click',()=>{
    run.pause();
    if(!$('thumbnails').childElementCount) build($('thumbnails'),true);
    contact.showModal();
    $('thumbnails').children[selected].scrollIntoView({block:'center',behavior:'instant'});
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||contact.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,video,select'))return;
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
    if(theater.open?!movie.hidden:!e.target.closest('#atlas'))return;
    e.preventDefault();select(selected+(e.key==='ArrowLeft'?-1:1),true);
    if(e.target.closest('#reel'))reel.children[selected].focus({preventScroll:true});
  });
  // The two source plates used in a comparison have equal resolution and time.
  const experiments={
    street:['前一版','终剪','看近处的窗带和街道尽头。两张图在原片中占同一个时刻，艇、摄影机和住宅位置都变了。'],
    map:['关闭合成','开启合成','两张图共用相机和底片。把分界线拖到图页边缘，观察细线的折射幅度，再回看中央的铰链。'],
    gate:['关闭合成','开启合成','从画面外侧跟着光轨往中心走。越靠近闸口，线条越需要指向同一个消失点。'],
    harbor:['关闭合成','开启合成','两条指引线对准左右推进舱。小艇转弯前，标记先退出视野，给即将露出的街口留出位置。']
  };
  function experiment(name,save){
    const [a,b,text]=experiments[name];
    $('sideA').src='plates/'+name+'-a.webp';$('sideB').src='plates/'+name+'-b.webp';
    $('sideA').alt=a+'，'+text;$('sideB').alt=b+'，'+text;
    put('leftLabel',a);put('rightLabel',b);put('tech',text);
    choose('[data-compare]','compare',name);
    $('split').value=50;splitAt();
    if(save){try{history.replaceState(null,'','#compare-'+name)}catch{}}
  }
  function splitAt(){
    const n=Number($('split').value);
    $('wipe').style.setProperty('--wipe',n+'%');
    $('split').setAttribute('aria-valuetext',$('leftLabel').textContent+' '+n+'%，'+$('rightLabel').textContent+' '+(100-n)+'%');
    $('leftLabel').hidden=n<20;$('rightLabel').hidden=n>80;
  }
  on('split','input',splitAt);
  all('[data-compare]').forEach(b=>b.addEventListener('click',()=>experiment(b.dataset.compare,true)));
  // Orthographic plan in the original world's XZ plane. Cross streets sit at 8 and 14.
  const svg=(type,attrs,parent)=>{
    const n=document.createElementNS('http://www.w3.org/2000/svg',type);
    Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));
    parent.append(n);return n;
  };
  const plan=$('plan'),graph=$('graph'),aqua='#88f6d1',peach='#f3bf89';
  const project=(x,z)=>[30+(-z-130)*3.95,201+x*3.95];
  const path=(p,xy,stroke,width,fill='none',attrs={})=>svg('polyline',{points:xy.map(pt=>pt.map(v=>v.toFixed(2)).join(',')).join(' '),stroke,'stroke-width':width,fill,...attrs},p);
  const side=(i,d)=>{const [x,z,u,v]=street[i];return project(x+u*d,z+v*d)};
  const edge=(sign,extra=0)=>street.map((r,i)=>side(i,(r[4]+extra)*sign));
  for(let x=30;x<715;x+=40)path(plan,[[x,0],[x,295]],'#183238',.8);
  for(let y=15;y<=295;y+=40)path(plan,[[0,y],[720,y]],'#183238',.8);
  path(plan,edge(-1).concat(edge(1).reverse()),'#547679',1.3,'#0d2228');
  for(let j=0;j<22;j++){
    const i=j*2+1,d=street[i][4],bridge=j===8||j===14;
    for(const sign of [-1,1]){
      if(j===0&&sign<0)continue;
      const right=+(sign>0),pad=!j?1.77:bridge?0:(j+right)%5===0?1.18:(j+2*right)%4===1?.68:0;
      const lo=sign*(d+1.04+pad),hi=lo+4.5*sign;
      path(plan,[side(i-1,lo),side(i+1,lo),side(i+1,hi),side(i-1,hi),side(i-1,lo)],'#0a171c',2,bridge?'#70919c':'#35545f');
    }
    if(bridge) path(plan,[side(i,-d-2),side(i,d+2)],'#80a4b3',6.3);
  }
  const track=(idx)=>flight.map(r=>project(r[idx],r[idx+1]));
  const camera=track(0),craft=track(2);
  path(plan,camera,peach,2.2,'none',{'stroke-dasharray':'6 5',opacity:.75});
  path(plan,craft,aqua,2.3,'none',{opacity:.85});
  const ray=path(plan,[[0,0],[0,0]],'#f6fffe',1.2,'none',{'stroke-dasharray':'2 4'});
  const markers=[peach,aqua].map((fill,j)=>{
    const g=svg('g',{},plan);
    svg('circle',{r:16,fill,opacity:.2},g);
    svg('path',{d:j?'M14 0 -10 -8 -5 0 -10 8Z':'M-8 -7H5V-3L11 -7V7L5 3V7H-8Z',fill,stroke:'#091318','stroke-width':2},g);
    return g;
  });
  const end=flight.length-1;
  const chartX=i=>42+665*i/end,chartY=v=>164-3.37*v;
  for(const val of [0,10,20,30,40]){
    const y=chartY(val);
    path(graph,[[42,y],[707,y]],'#2b4549',1);
    const label=svg('text',{x:28,y:y+6,'text-anchor':'end'},graph);label.textContent=val;
  }
  [4,5].forEach((col,i)=>path(graph,flight.map((r,j)=>[chartX(j),chartY(r[col])]),i?aqua:peach,i?2.7:2,'none',{opacity:i?1:.75}));
  const axis=svg('line',{y1:8,y2:170,stroke:'#d8edf0','stroke-width':1.2},graph);
  const dots=[peach,aqua].map(fill=>svg('circle',{r:5,fill,stroke:'#082228','stroke-width':2},graph));
  function position(i){
    const item=flight[i],x=chartX(i);
    [camera,craft].forEach((points,j)=>{
      const [u,v]=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(i+1,end)];
      const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
      markers[j].setAttribute('transform','translate('+u+' '+v+') rotate('+angle+')');
      dots[j].setAttribute('cx',x);dots[j].setAttribute('cy',chartY(item[4+j]));
    });
    ray.setAttribute('points',camera[i].join(',')+' '+craft[i].join(','));
    axis.setAttribute('x1',x);axis.setAttribute('x2',x);
    put('speedK',item[4].toFixed(2));put('speedL',item[5].toFixed(2));
    put('frameNum','F'+(5256+i));put('realTime',stamp(5256+i));
    $('flightTime').value=i;$('flightTime').setAttribute('aria-valuetext','原片第 '+(5256+i)+' 帧');styleRange($('flightTime'));
  }
  for(const b of all('[data-landmark]')){
    b.addEventListener('click',()=>{
      const f=Number(b.dataset.landmark);
      go(f-5256);
      try{history.replaceState(null,'','#flight-'+f)}catch{}
      if(run.getBoundingClientRect().top<65)run.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  let active=false,token=0,visited=false;
  const tick=(generation,metadata)=>{
    if(generation!==token||!active)return;
    const t=metadata?metadata.mediaTime:run.currentTime;
    position(clamp(Math.floor(t*60+1e-4),0,end));
    if(run.requestVideoFrameCallback)run.requestVideoFrameCallback((_,m)=>tick(generation,m));
    else requestAnimationFrame(()=>tick(generation));
  };
  // Keep the latest requested frame even when a deep link arrives before metadata.
  let pending=null;
  on('run','loadedmetadata',()=>{
    if(pending!==null){run.currentTime=pending;pending=null}
  });
  function go(i){
    run.pause();visited=true;i=clamp(i,0,end);
    const target=(i+.12)/60;
    if(run.readyState===0){
      pending=target;
      if(run.preload!=='auto'){run.preload='auto';run.load()}
    }else{
      pending=null;run.currentTime=target;
    }
    position(i);
  }
  on('toggle','click',()=>{
    if(!run.paused){run.pause();return}
    if(!visited||run.ended||Number($('flightTime').value)===end)go(0);
    run.muted=true;run.play().catch(()=>{run.controls=true;$('toggle').hidden=true});
  });
  on('run','playing',()=>{active=true;$('toggle').classList.add('active');$('toggle').setAttribute('aria-label','暂停试飞');tick(++token)});
  on('run','pause',()=>{active=false;token++;$('toggle').classList.remove('active');$('toggle').setAttribute('aria-label','播放西城试飞')});
  on('run','ended',()=>position(end));
  on('flightTime','input',e=>go(+e.target.value));
  all('[data-step]').forEach(b=>b.addEventListener('click',()=>go(Number($('flightTime').value)+Number(b.dataset.step))));
  function graphSeek(e){
    const box=graph.getBoundingClientRect();
    go(Math.round(((e.clientX-box.left)*720/box.width-42)/665*end));
  }
  graph.addEventListener('pointerdown',e=>{graph.setPointerCapture(e.pointerId);graphSeek(e)});
  graph.addEventListener('pointermove',e=>{if(graph.hasPointerCapture(e.pointerId))graphSeek(e)});
  function link(){
    const key=location.hash.slice(1);
    let m=/^frame-(\d{1,2})$/.exec(key);
    if(m&&+m[1]>0&&+m[1]<=panels.length){
      select(+m[1]-1,false);$('atlas').scrollIntoView({block:'start',behavior:'instant'});
    }
    m=/^compare-(map|street|harbor|gate)$/.exec(key);
    if(m){experiment(m[1],false);$('layers').scrollIntoView({block:'start',behavior:'instant'})}
    m=/^flight-(\d+)$/.exec(key);
    if(m&&+m[1]>=5256&&+m[1]<=5485){
      go(+m[1]-5256);$('passage').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  select(0,false);splitAt();position(82);link();
  window.addEventListener('hashchange',link);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){run.pause();movie.pause()}});
})();
