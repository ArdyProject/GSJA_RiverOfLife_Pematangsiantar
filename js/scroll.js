/* Efek scroll ala game: XP bar, parallax hero, transisi level antar section, rail section */
function initScroll(){
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const $=(s,r=document)=>r.querySelector(s);
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
 const bar=document.createElement('div');bar.id='xp';bar.innerHTML='<i></i>';document.body.append(bar);
 const fill=bar.firstChild;
 const secs=[...document.querySelectorAll('main > section[id]')];
 const hero=$('#beranda');
 const heroBg=hero&&hero.firstElementChild,heroFg=hero&&hero.lastElementChild;
 const lv=secs.filter(s=>s.id!=='beranda').map(s=>({s,w:s.firstElementChild}));
 const par=[...document.querySelectorAll('#pendeta .md\\:col-span-2 img')];
 const names={beranda:'Beranda','ayat-harian':'Ayat Harian',warta:'Warta',pendeta:'Pendeta',jadwal:'Jadwal',galeri:'Galeri',dokumentasi:'Dokumentasi',kontak:'Kontak'};
 let rail=null,dots=[];
 if(secs.length){
  rail=document.createElement('nav');rail.id='rail';rail.setAttribute('aria-label','Navigasi section');
  rail.innerHTML=secs.map(s=>`<a href="#${s.id}" data-id="${s.id}"><span>${names[s.id]||s.id}</span><i></i></a>`).join('');
  document.body.append(rail);dots=[...rail.children];
 }
 let busy=false;
 const run=()=>{
  busy=false;
  const vh=innerHeight,y=scrollY,max=document.documentElement.scrollHeight-vh;
  fill.style.transform=`scaleX(${max>0?clamp(y/max):0})`;
  if(!rm){
   if(hero&&y<vh*1.2){
    const k=clamp(y/vh);
    heroBg.style.transform=`translate3d(0,${y*.35}px,0) scale(${1+k*.08})`;
    heroFg.style.transform=`translate3d(0,${y*.12}px,0) scale(${1-k*.05})`;
    heroFg.style.opacity=1-k*.9;
   }
   lv.forEach(({s,w})=>{
    if(!w)return;const r=s.getBoundingClientRect();
    if(r.bottom<-vh*.2||r.top>vh*1.2)return;
    const e=clamp((vh-r.top)/(vh*.5)),x=clamp(1-r.bottom/(vh*.5));
    if(e>=1&&x<=0){w.style.transform='';w.style.opacity='';return}
    const ee=1-Math.pow(1-e,3);
    w.style.transform=`translate3d(0,${(1-ee)*48}px,0) scale(${.94+.06*ee-.04*x})`;
    w.style.opacity=clamp((.1+.9*ee)*(1-.7*x),0,1);
   });
   par.forEach(im=>{const r=im.parentElement.getBoundingClientRect();im.style.transform=`translate3d(0,${((r.top+r.height/2)-vh/2)*-.06}px,0)`});
  }
  let cur=secs[0];const mid=vh*.4;
  secs.forEach(s=>{if(s.getBoundingClientRect().top<=mid)cur=s});
  dots.forEach(a=>a.classList.toggle('on',a.dataset.id===cur.id));
 };
 const req=()=>{if(!busy){busy=true;requestAnimationFrame(run)}};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);run();
}
