/* Efek scroll ala game: portal section, fly-in 3D, skew kecepatan, speed lines, level toast, XP bar */
function initScroll(){
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const $=(s,r=document)=>r.querySelector(s);
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
 const hero=$('#beranda');
 // ambil efek dari atribut AOS lalu matikan AOS
 const FX={'fade-up':[0,80,0,.95],'fade-right':[-170,0,-8,.88],'fade-left':[170,0,8,.88],'fade-up-right':[-150,60,-6,.92],'fade-up-left':[150,60,6,.92],'zoom-in':[0,40,0,.5],'zoom-in-up':[0,100,0,.6]};
 const els=[];
 document.querySelectorAll('[data-aos]').forEach(el=>{
  const t=el.dataset.aos,d=+(el.dataset.aosDelay||0);
  el.removeAttribute('data-aos');el.removeAttribute('data-aos-delay');
  if(hero&&hero.contains(el)){el.classList.add('hin');el.style.animationDelay=d+'ms';return}
  if(!rm)els.push({el,fx:FX[t]||FX['fade-up'],d,dy:0});
 });
 if(rm)return;
 const bar=document.createElement('div');bar.id='xp';bar.innerHTML='<i></i>';document.body.append(bar);
 const fill=bar.firstChild;
 const secs=[...document.querySelectorAll('main > section[id]')];
 const heroBg=hero&&hero.firstElementChild,heroFg=hero&&hero.lastElementChild;
 const lv=secs.filter(s=>s.id!=='beranda').map(s=>({s,w:s.firstElementChild}));
 const par=[...document.querySelectorAll('#pendeta .md\\:col-span-2 img')];
 const names={beranda:'Beranda','ayat-harian':'Ayat Harian',warta:'Warta Jemaat',pendeta:'Gembala',jadwal:'Jadwal Ibadah',galeri:'Galeri',dokumentasi:'Dokumentasi',kontak:'Kontak'};
 let rail=null,dots=[];
 if(secs.length){
  rail=document.createElement('nav');rail.id='rail';rail.setAttribute('aria-label','Navigasi section');
  rail.innerHTML=secs.map(s=>`<a href="#${s.id}" data-id="${s.id}"><span>${names[s.id]||s.id}</span><i></i></a>`).join('');
  document.body.append(rail);dots=[...rail.children];
 }
 // level toast
 const lvl=document.createElement('div');lvl.id='lvl';document.body.append(lvl);
 let shown=null,tT=0;
 const toast=(i)=>{lvl.innerHTML=`<b>LEVEL ${String(i+1).padStart(2,'0')}<em>/${String(secs.length).padStart(2,'0')}</em></b><span>${names[secs[i].id]||secs[i].id}</span>`;lvl.classList.remove('show');void lvl.offsetWidth;lvl.classList.add('show')};
 // speed lines
 const cv=document.createElement('canvas');cv.id='spd';document.body.append(cv);const cx=cv.getContext('2d');
 let W=0,H=0;const sz=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};sz();
 const LN=Array.from({length:44},(_,i)=>({a:i/44*Math.PI*2+Math.random()*.1,r:.28+Math.random()*.25,l:.18+Math.random()*.3}));
 const lines=a=>{cx.clearRect(0,0,W,H);if(a<=0)return;const mx=W/2,my=H/2,R=Math.hypot(mx,my);cx.lineCap='round';
  LN.forEach(n=>{const j=1+(Math.random()-.5)*.08,r0=R*(n.r*j),r1=Math.min(R,r0+R*n.l*(1+a));cx.strokeStyle=`rgba(127,214,208,${a*.55})`;cx.lineWidth=1+a*2;cx.beginPath();cx.moveTo(mx+Math.cos(n.a)*r0,my+Math.sin(n.a)*r0);cx.lineTo(mx+Math.cos(n.a)*r1,my+Math.sin(n.a)*r1);cx.stroke()})};
 let last=scrollY,vs=0,active=false;
 const frame=()=>{
  const vh=innerHeight,y=scrollY,max=document.documentElement.scrollHeight-vh;
  vs+=((y-last)-vs)*.22;last=y;
  const sk=clamp(vs*.06,-5,5);
  fill.style.transform=`scaleX(${max>0?clamp(y/max):0})`;
  if(hero&&y<vh*1.3){
   const k=clamp(y/vh);
   heroBg.style.transform=`translate3d(0,${y*.4}px,0) scale(${1+k*.7})`;
   heroFg.style.transform=`translate3d(0,${y*.1}px,0) scale(${1+k*.55})`;
   heroFg.style.opacity=clamp(1-k*1.25);
   heroFg.style.filter=k>.02?`blur(${k*10}px)`:'';
  }
  lv.forEach(({s,w})=>{
   if(!w)return;const r=s.getBoundingClientRect();
   if(r.bottom<-vh*.3||r.top>vh*1.3)return;
   const e=clamp((vh-r.top)/(vh*.55)),x=clamp(1-r.bottom/(vh*.55));
   if(e>=1&&x<=0&&Math.abs(sk)<.05){w.style.transform=w.style.opacity=w.style.clipPath='';return}
   const ee=1-Math.pow(1-e,3);
   w.style.transformOrigin='50% 100%';
   w.style.transform=`translate3d(0,${(1-ee)*90}px,0) perspective(1100px) rotateX(${(1-ee)*22-x*14}deg) scale(${.9+.1*ee-.06*x}) skewY(${sk}deg)`;
   w.style.opacity=clamp((.05+.95*ee)*(1-.8*x));
   w.style.clipPath=e<1?`inset(${(1-ee)*14}% ${(1-ee)*10}% 0 round ${(1-ee)*36}px)`:'';
  });
  els.forEach(o=>{
   const el=o.el,r=el.getBoundingClientRect(),top=r.top-o.dy;
   if(top>vh*1.2||r.bottom<-vh*.3){if(top>vh*1.2&&o.dy!==0){/* tetap tersembunyi */}return}
   const e=clamp((vh*.98-top-o.d*.25)/(vh*.42)),ee=1-Math.pow(1-e,3),i=1-ee,[dx,dy,rot,sc]=o.fx;
   o.dy=dy*i;
   if(e>=1){el.style.transform=el.style.opacity='';o.dy=0;return}
   el.style.transform=`translate3d(${dx*i}px,${dy*i}px,0) rotate(${rot*i}deg) scale(${sc+(1-sc)*ee})`;
   el.style.opacity=clamp(ee*1.3);
  });
  par.forEach(im=>{const r=im.parentElement.getBoundingClientRect();im.style.transform=`translate3d(0,${((r.top+r.height/2)-vh/2)*-.08}px,0)`});
  let cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=vh*.4)cur=i});
  dots.forEach((a,i)=>a.classList.toggle('on',i===cur));
  if(secs.length&&cur!==shown){clearTimeout(tT);tT=setTimeout(()=>{if(shown!==null)toast(cur);shown=cur},shown===null?0:200)}
  lines(clamp((Math.abs(vs)-14)/50)*.9);
  if(Math.abs(vs)>.05||Math.abs(y-last)>0)requestAnimationFrame(frame);else{active=false;lines(0)}
 };
 const kick=()=>{if(!active){active=true;requestAnimationFrame(frame)}};
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{sz();kick()});kick();
}
