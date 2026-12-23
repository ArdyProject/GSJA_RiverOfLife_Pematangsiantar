const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const J=async n=>(await fetch(`data/${n}.json`,{cache:'no-store'})).json();
const IMG=(s,c='',a='')=>`<img src="${s}" alt="${a}" loading="lazy" class="sk ${c}" onload="this.classList.remove('sk')" onerror="this.onerror=null;this.src='images/placeholder.svg'">`;
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const fmt=d=>new Date(d+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const wrap='max-w-6xl mx-auto px-4 sm:px-6';
const head=(e,t,s,dark)=>`<div class="text-center mb-10 md:mb-14" data-aos="fade-up"><p class="text-xs font-semibold tracking-[.25em] uppercase ${dark?'text-accent-light':'text-accent'}">${e}</p><h2 class="font-head text-2xl sm:text-3xl md:text-4xl font-bold mt-2 ${dark?'text-white':'text-brand'}">${t}</h2><div class="w-12 h-0.5 ${dark?'bg-accent-light':'bg-accent'} mx-auto mt-4"></div><p class="mt-4 max-w-2xl mx-auto text-sm sm:text-base ${dark?'text-slate-300':'text-stone-500'}">${s||''}</p></div>`;
const btn='inline-flex items-center justify-center px-7 py-3 rounded-lg bg-brand text-white text-sm font-medium tracking-wide hover:bg-accent hover:text-white transition';

function lb(f,t,d){let o=$('#lb');if(!o){o=document.createElement('div');o.id='lb';o.className='fixed inset-0 z-[60] hidden items-center justify-center bg-brand-900/85 backdrop-blur-sm p-4';o.onclick=e=>{if(e.target===o||e.target.dataset.x)o.classList.replace('flex','hidden')};document.body.append(o)}
o.innerHTML=`<div class="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl overflow-hidden shadow-2xl">${IMG(f,'w-full max-h-[60vh] object-contain bg-brand-900')}<div class="p-5"><h3 class="font-head text-lg font-bold text-brand">${t||''}</h3><p class="text-sm text-slate-600 mt-1">${d||''}</p><div class="flex flex-wrap gap-2 mt-4"><a href="${f}" download class="inline-flex px-5 py-2 rounded-full bg-accent text-white text-sm font-semibold">Unduh gambar</a><button data-x="1" class="px-5 py-2 rounded-full bg-brand text-white text-sm">Tutup</button></div></div></div>`;o.classList.replace('hidden','flex')}

function layout(s){
 $('#nav').innerHTML=`<header id="hdr" class="fixed top-0 inset-x-0 z-50 transition-all duration-300"><div class="${wrap} h-16 flex items-center justify-between"><a href="index.html" class="flex items-center gap-3 text-white min-w-0">${IMG(s.logo,'h-9 w-9 shrink-0 rounded-full object-contain')}<span class="font-head font-bold tracking-wide text-sm sm:text-base truncate">${s.nama}</span></a><button id="burger" aria-label="Menu" class="relative z-50 shrink-0 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex flex-col items-center justify-center"><span class="bar"></span><span class="bar"></span><span class="bar"></span></button></div></header>
 <div id="menu" class="fixed inset-0 z-40 bg-brand/50 backdrop-blur-2xl"><nav class="h-full overflow-y-auto flex flex-col items-center justify-center gap-2.5 py-20">${s.menu.map(m=>`<a href="${m.href}" class="mi w-60 text-center py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium hover:bg-accent hover:text-white transition">${m.label}</a>`).join('')}</nav></div>`;
 const menu=$('#menu'),b=$('#burger');
 const tog=o=>{menu.classList.toggle('open',o);b.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';$$('.mi').forEach((a,i)=>a.style.transitionDelay=o?`${i*90+100}ms`:'0ms')};
 b.onclick=()=>tog(!menu.classList.contains('open'));
 $$('a',menu).forEach(a=>a.onclick=()=>tog(false));
 const h=$('#hdr');const sc=()=>h.classList.toggle('hs',scrollY>40);addEventListener('scroll',sc);sc();
 const f=s.footer;
 $('#footer').innerHTML=`<footer class="bg-brand-900 text-slate-400"><div class="${wrap} py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-10"><div><div class="flex items-center gap-3">${IMG(s.logo,'h-14 w-14 object-contain')}<div><p class="font-head text-lg font-bold text-white">${s.nama}</p><p class="text-xs tracking-widest uppercase text-accent-light">${s.kota}</p></div></div><p class="mt-4 text-sm leading-relaxed">${f.deskripsi}</p></div><div><h4 class="text-white text-sm font-semibold tracking-widest uppercase mb-4">Menu</h4><ul class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">${s.menu.map(m=>`<li><a class="hover:text-accent-light transition" href="${m.href}">${m.label}</a></li>`).join('')}</ul></div><div><h4 class="text-white text-sm font-semibold tracking-widest uppercase mb-4">Hubungi Kami</h4><p class="text-sm">${f.alamat}</p><p class="text-sm mt-2">${f.telepon}</p><p class="text-sm break-all">${f.email}</p><div class="flex gap-2 mt-4 flex-wrap">${f.sosial.map(x=>`<a target="_blank" rel="noopener" href="${x.url}" class="px-3 py-1 rounded-full border border-slate-600 text-xs hover:bg-accent hover:text-white hover:border-accent transition">${x.nama}</a>`).join('')}</div></div></div><div class="border-t border-white/10 py-5 px-4 text-center text-xs text-stone-500">&copy; ${new Date().getFullYear()} ${f.copyright}</div></footer>`;
}

const selesaiSp=e=>new Date(e.selesai||(new Date(e.mulai).getTime()+10800000));
const spesialAktif=(l,now=new Date())=>(l||[]).filter(e=>e.mulai&&selesaiSp(e)>now&&(!e.tampil_mulai||new Date(e.tampil_mulai)<=now)).sort((x,y)=>new Date(x.mulai)-new Date(y.mulai));
const jm=d=>d.toTimeString().slice(0,5);
const dtf=e=>{const a=new Date(e.mulai),b=selesaiSp(e),o={day:'numeric',month:'long'};return a.toDateString()===b.toDateString()?`${HARI[a.getDay()]}, ${a.toLocaleDateString('id-ID',{...o,year:'numeric'})} &bull; ${jm(a)} &ndash; ${jm(b)} WIB`:`${a.toLocaleDateString('id-ID',o)} ${jm(a)} &ndash; ${b.toLocaleDateString('id-ID',{...o,year:'numeric'})} ${jm(b)} WIB`};
const hMin=e=>{const n=new Date(),a=new Date(e.mulai);if(n>=a)return'Sedang berlangsung';const d=Math.ceil((new Date(a).setHours(0,0,0,0)-new Date(n).setHours(0,0,0,0))/864e5);return d<=0?'Hari ini':'H-'+d};

function nextService(list,now){let best=null;list.forEach(s=>{const[h,m]=s.jam.split(':');for(let w=0;w<2;w++){const d=new Date(now);d.setDate(d.getDate()+((s.hari-d.getDay()+7)%7)+w*7);d.setHours(+h,+m,0,0);const end=new Date(d.getTime()+s.durasi*60000);if(end>now&&(!best||d<best.start))best={s,start:d,end}}});return best}

function hero(h,j){
 const mq=[...spesialAktif(j.spesial).map(e=>`&#9733; Acara Spesial: ${e.nama} &mdash; ${new Date(e.mulai).toLocaleDateString('id-ID',{day:'numeric',month:'long'})}`),...h.marquee];
 $('#beranda').innerHTML=`<div class="absolute inset-0 overflow-hidden hero-grad">${h.background.map((b,i)=>`<div class="slide ${i?'':'on'}" style="background-image:url('${b}')"></div>`).join('')}</div><div class="absolute inset-0 bg-gradient-to-b from-[#061c20]/75 via-[#061c20]/55 to-[#061c20]/85"></div>
 <div class="relative z-10 pt-16"><div class="border-y border-white/10 bg-black/25 backdrop-blur-sm text-white/90 text-[11px] sm:text-xs tracking-[.15em] uppercase py-2 overflow-hidden"><div class="marquee">${[0,1].map(()=>mq.map(t=>`<span class="mx-8"><span class="text-accent-light">&#9670;</span>&nbsp; ${t}</span>`).join('')).join('')}</div></div></div>
 <div class="relative z-10 flex-1 flex flex-col items-center justify-center text-center text-white px-4 py-10 sm:py-14">${IMG(h.logo,'h-20 w-20 sm:h-24 sm:w-24 object-contain drop-shadow-xl','Logo')}
 <h1 class="font-head text-3xl sm:text-5xl lg:text-6xl font-bold mt-5 leading-tight" data-aos="fade-up">${h.judul}</h1><div class="w-14 h-0.5 bg-accent-light mt-4"></div><p class="mt-4 text-sm sm:text-lg text-slate-200 max-w-xl" data-aos="fade-up" data-aos-delay="150">${h.subjudul}</p>
 <div class="mt-7 inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 pl-1.5 pr-5 py-1.5 text-left" data-aos="fade-up" data-aos-delay="250">${IMG(h.pendeta.foto,'h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover ring-2 ring-accent-light')}<div><p class="text-sm sm:text-base font-semibold leading-tight">${h.pendeta.nama}</p><p class="text-xs text-accent-light">${h.pendeta.jabatan}</p></div></div>
 <div id="timer" class="mt-7 w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5" data-aos="fade-up" data-aos-delay="350"></div></div>`;
 const sl=$$('.slide');let i=0;if(sl.length>1)setInterval(()=>{sl[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on')},7000);
 const tick=()=>{const now=new Date(),t=$('#timer'),sp=spesialAktif(j.spesial,now);t.classList.toggle('tm-sp',!!sp.length);
  if(sp.length){const e=sp[0],st=new Date(e.mulai);
   const head=`<span class="sp-badge">&#9733; Acara Spesial</span><p class="font-head text-xl sm:text-2xl font-bold mt-3 text-amber-100">${e.nama}</p><p class="text-xs sm:text-sm text-amber-200 mt-1">${dtf(e)}</p>${e.lokasi?`<p class="text-xs text-slate-200 mt-0.5 mb-3">${e.lokasi}</p>`:'<div class="mb-3"></div>'}`;
   const more=sp.length>1?`<a href="#jadwal" class="block mt-3 text-[11px] text-amber-200/90 underline underline-offset-2">+${sp.length-1} acara spesial lainnya</a>`:'';
   if(now>=st){t.innerHTML=head+`<div class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-red-600 text-sm font-bold tracking-wide"><span class="h-2.5 w-2.5 rounded-full bg-white pulse-dot"></span>SEDANG BERLANGSUNG</div>`+more;return}
   let s=Math.floor((st-now)/1000);const d=Math.floor(s/86400);s%=86400;const hh=Math.floor(s/3600);s%=3600;const mm=Math.floor(s/60);s%=60;
   const bx=(v,l)=>`<div class="bg-black/30 border border-amber-300/30 rounded-lg py-2"><div class="text-xl sm:text-2xl font-bold tabular-nums text-amber-100">${String(v).padStart(2,'0')}</div><div class="text-[10px] uppercase tracking-wider text-amber-200/80">${l}</div></div>`;
   t.innerHTML=head+`<div class="grid grid-cols-4 gap-2">${bx(d,'Hari')}${bx(hh,'Jam')}${bx(mm,'Menit')}${bx(s,'Detik')}</div>`+more;return}
  const n=nextService(j.ibadah,now);if(!n){t.innerHTML='<p class="text-sm">Belum ada jadwal ibadah.</p>';return}
  const info=`<p class="text-[11px] uppercase tracking-[.25em] text-accent-light">Ibadah Berikutnya</p><p class="font-head text-lg sm:text-xl font-bold mt-1">${n.s.nama}</p><p class="text-xs sm:text-sm text-slate-200 mb-3">${HARI[n.start.getDay()]}, ${n.start.toLocaleDateString('id-ID',{day:'numeric',month:'long'})} &bull; ${n.s.jam} WIB</p>`;
  if(now>=n.start){t.innerHTML=info+`<div class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-red-600 text-sm font-bold tracking-wide"><span class="h-2.5 w-2.5 rounded-full bg-white pulse-dot"></span>SEDANG DIMULAI</div>`;return}
  let s=Math.floor((n.start-now)/1000);const d=Math.floor(s/86400);s%=86400;const hh=Math.floor(s/3600);s%=3600;const mm=Math.floor(s/60);s%=60;
  const box=(v,l)=>`<div class="bg-brand-900/60 rounded-lg py-2"><div class="text-xl sm:text-2xl font-bold tabular-nums">${String(v).padStart(2,'0')}</div><div class="text-[10px] uppercase tracking-wider text-slate-300">${l}</div></div>`;
  t.innerHTML=info+`<div class="grid grid-cols-4 gap-2">${box(d,'Hari')}${box(hh,'Jam')}${box(mm,'Menit')}${box(s,'Detik')}</div>`};
 tick();setInterval(tick,1000);
}

function wartaAktif(items,now=new Date()){const sun=new Date(now);sun.setDate(sun.getDate()+((7-sun.getDay())%7));sun.setHours(23,59,59,0);return items.filter(i=>new Date(i.tanggal+'T00:00:00')<=sun).sort((a,b)=>b.tanggal.localeCompare(a.tanggal))[0]||[...items].sort((a,b)=>a.tanggal.localeCompare(b.tanggal))[0]}
function warta(w){const a=wartaAktif(w.items);
 $('#warta').innerHTML=`<div class="${wrap}">${head('Informasi',w.judul,w.subjudul)}<div class="max-w-sm mx-auto text-center" data-aos="zoom-in-up"><button id="wf" class="block w-full rounded-xl overflow-hidden shadow-xl ring-1 ring-slate-200 grp"><div class="overflow-hidden aspect-[3/4]">${IMG(a.foto,'ph w-full h-full object-cover','Warta')}</div></button><p class="mt-5 text-xs font-semibold tracking-widest uppercase text-accent">${fmt(a.tanggal)}</p><p class="font-head text-lg font-bold text-brand mt-1">${a.judul}</p><a href="warta.html" class="${btn} mt-5">Riwayat Warta</a></div></div>`;
 $('#wf').onclick=()=>lb(a.foto,a.judul,fmt(a.tanggal))}
function wartaPage(w){const l=[...w.items].sort((a,b)=>b.tanggal.localeCompare(a.tanggal));
 $('#list').innerHTML=l.map((x,i)=>`<article class="rounded-lg overflow-hidden bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition" data-aos="fade-up" data-aos-delay="${(i%4)*80}"><button data-i="${i}" class="grp block w-full text-left"><div class="overflow-hidden aspect-[3/4]">${IMG(x.foto,'ph w-full h-full object-cover')}</div><div class="p-2 sm:p-3"><p class="text-[10px] sm:text-xs text-accent font-semibold">${fmt(x.tanggal)}</p><p class="text-[11px] sm:text-sm font-semibold text-brand leading-snug">${x.judul}</p></div></button><a href="${x.foto}" download class="block text-center border-t border-slate-100 py-2 text-xs font-semibold text-accent hover:bg-slate-50">Unduh gambar</a></article>`).join('');
 $$('#list button').forEach(b=>b.onclick=()=>{const x=l[b.dataset.i];lb(x.foto,x.judul,fmt(x.tanggal))})}

function pendeta(p){
 const stats=p.statistik.map((x,i)=>`<article class="stat-card aspect-[8/3] rounded-xl bg-white border border-slate-200 shadow-sm px-3 py-3 sm:px-5 sm:py-4 flex items-center gap-3 sm:gap-4" data-aos="fade-up" data-aos-delay="${i*65}">
 <img src="images/placeholder.svg" alt="Ilustrasi ${x.label}" class="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0">
 <div class="min-w-0"><p class="text-2xl sm:text-3xl font-bold text-brand count" data-to="${x.jumlah}">0</p><p class="text-[10px] sm:text-xs text-slate-600 font-semibold uppercase tracking-wide mt-1 leading-snug">${x.label}</p></div></article>`).join('');
 $('#pendeta').innerHTML=`<div class="${wrap}">${head('Gembala',p.judul,p.subjudul)}<div class="grid md:grid-cols-5 gap-8 md:gap-12 items-center max-w-4xl mx-auto"><div class="md:col-span-2" data-aos="fade-right">${IMG(p.foto,'w-full max-w-[260px] md:max-w-none mx-auto rounded-2xl shadow-xl aspect-[4/5] object-cover')}</div><div class="md:col-span-3 text-center md:text-left"><h3 class="font-head text-2xl sm:text-3xl font-bold text-brand">${p.nama}</h3><p class="text-accent font-medium text-sm tracking-wide mb-4">${p.jabatan}</p><p class="text-slate-700 leading-relaxed md:border-l-2 md:border-accent md:pl-5">${p.sambutan}</p></div></div>
 <div class="mt-16 md:mt-20"><div class="text-center mb-8" data-aos="fade-up"><p class="text-xs font-bold tracking-[.2em] uppercase text-accent">Bertumbuh bersama</p><h3 class="font-head text-xl sm:text-2xl font-bold text-brand mt-2">Pelayanan & Jemaat</h3><p class="text-sm text-slate-600 mt-2">Komunitas yang bertumbuh dan melayani bersama.</p></div>
 <div class="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">${stats}</div></div></div>`;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,to=+el.dataset.to;let c=0;const st=Math.max(1,Math.ceil(to/60));const t=setInterval(()=>{c=Math.min(to,c+st);el.textContent=c;if(c>=to)clearInterval(t)},25)}),{threshold:.6});
 $$('.count').forEach(c=>io.observe(c))
}

function jadwal(j){const sp=spesialAktif(j.spesial);$('#jadwal').innerHTML=`<div class="${wrap}">${head('Ibadah',j.judul,j.subjudul,true)}${sp.length?`<div class="max-w-4xl mx-auto grid gap-5 mb-12">${sp.map((e,i)=>`<div class="sp-card relative overflow-hidden rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center" data-aos="zoom-in">${e.foto?`<button data-sp="${i}" class="grp shrink-0 w-40 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden ring-1 ring-amber-300/50">${IMG(e.foto,'ph w-full h-full object-cover',e.nama)}</button>`:''}<div class="min-w-0 flex-1 text-white text-center sm:text-left"><div class="flex flex-wrap gap-2 justify-center sm:justify-start items-center"><span class="sp-badge">&#9733; Acara Spesial</span><span class="sp-when">${hMin(e)}</span></div><h3 class="font-head text-xl sm:text-2xl font-bold mt-3 text-amber-100">${e.nama}</h3><p class="text-sm text-amber-200 mt-1">${dtf(e)}</p>${e.lokasi?`<p class="text-sm text-slate-200">${e.lokasi}</p>`:''}${e.keterangan?`<p class="text-xs sm:text-sm text-slate-300 mt-2">${e.keterangan}</p>`:''}</div></div>`).join('')}</div><p class="text-center text-xs font-semibold tracking-[.25em] uppercase text-accent-light mb-6">Jadwal Rutin</p>`:''}<div class="grid sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">${j.ibadah.map((x,i)=>`<div class="rounded-xl bg-white/5 border border-white/10 p-5 flex gap-4 items-center hover:bg-white/10 hover:border-accent/60 transition" data-aos="${['fade-up-right','fade-up-left'][i%2]}" data-aos-delay="${i*70}"><div class="shrink-0 w-20 text-center rounded-lg bg-accent text-white py-2.5"><div class="text-[10px] font-bold uppercase tracking-wider">${HARI[x.hari]}</div><div class="text-xl font-bold leading-tight">${x.jam}</div></div><div class="min-w-0 text-white"><h3 class="font-head text-lg font-bold">${x.nama}</h3><p class="text-sm text-accent-light">${x.lokasi}</p><p class="text-xs text-slate-400 mt-0.5">${x.keterangan||''}</p></div></div>`).join('')}</div></div>`;$$('[data-sp]').forEach(b=>b.onclick=()=>{const e=sp[b.dataset.sp];lb(e.foto,e.nama,dtf(e).replace(/&bull;/g,'•').replace(/&ndash;/g,'–'))})}

const gridG=items=>`<div class="grid grid-cols-3 gap-1.5 sm:gap-4">${items.map((g,i)=>`<button data-g="${i}" class="grp relative overflow-hidden rounded-md sm:rounded-xl aspect-[4/5] sm:aspect-[4/3] bg-slate-200 text-left" data-aos="${['fade-up','zoom-in','fade-up'][i%3]}" data-aos-delay="${(i%3)*100}">${IMG(g.foto,'ph absolute inset-0 w-full h-full object-cover')}<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/90 to-transparent p-1.5 sm:p-4 pt-8"><p class="text-white text-[10px] sm:text-sm font-semibold leading-tight">${g.judul}</p></div></button>`).join('')}</div>`;
const bindG=items=>$$('[data-g]').forEach(b=>b.onclick=()=>{const g=items[b.dataset.g];lb(g.foto,g.judul,g.deskripsi)});
function galeri(g){const it=g.items.slice(0,6);$('#galeri').innerHTML=`<div class="${wrap}">${head('Galeri',g.judul,g.subjudul)}${gridG(it)}<div class="text-center mt-10"><a href="galeri.html" class="${btn}">Lihat Semua</a></div></div>`;bindG(it)}

function dok(d){
 const today=new Date().toLocaleDateString('en-CA');
 const al=(d.album||[]).filter(a=>a.items&&a.items.length).sort((x,y)=>y.tanggal.localeCompare(x.tanggal));
 const box=$('#dokumentasi');
 if(!al.length){box.innerHTML=`<div class="${wrap}">${head('Dokumentasi',d.judul,d.subjudul)}<p class="text-center text-sm text-slate-500">Belum ada dokumentasi.</p></div>`;return}
 let cur=Math.max(0,al.findIndex(a=>a.tanggal<=today)),all=false;const MAX=12;
 const draw=()=>{const a=al[cur],its=all?a.items:a.items.slice(0,MAX);
  box.innerHTML=`<div class="${wrap}">${head('Dokumentasi',d.judul,d.subjudul)}<div class="max-w-4xl mx-auto">
  ${al.length>1?`<div class="flex gap-2 overflow-x-auto pb-3 mb-6 md:justify-center" id="dchips">${al.map((x,i)=>`<button data-c="${i}" class="shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition ${i===cur?'bg-brand text-white border-brand':'bg-white text-brand border-slate-300 hover:border-accent'}">${fmt(x.tanggal)}</button>`).join('')}</div>`:''}
  <div class="flex items-end justify-between mb-4"><h3 class="font-head text-xl sm:text-2xl font-bold text-brand">${fmt(a.tanggal)}</h3><p class="text-xs sm:text-sm text-slate-500">${a.items.length} foto</p></div>
  ${a.judul?`<p class="text-sm text-slate-600 -mt-2 mb-4">${a.judul}</p>`:''}
  <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-3 fadein" id="dgrid">${its.map((it,i)=>`<button data-i="${i}" class="grp aspect-square overflow-hidden rounded-md sm:rounded-lg bg-slate-200">${IMG(it.foto,'ph w-full h-full object-cover',a.judul||fmt(a.tanggal))}</button>`).join('')}</div>
  <div class="flex flex-wrap justify-center gap-3 mt-8">${!all&&a.items.length>MAX?`<button id="dmore" class="${btn}">Lihat semua ${a.items.length} foto</button>`:''}<a href="dokumentasi.html" class="${btn}">Lihat Semua Album</a></div></div></div>`;
  $$('#dchips button').forEach(b=>b.onclick=()=>{cur=+b.dataset.c;all=false;draw()});
  const m=$('#dmore');if(m)m.onclick=()=>{all=true;draw()};
  $$('#dgrid button').forEach(b=>b.onclick=()=>{const it=a.items[b.dataset.i];lb(it.foto,it.judul||a.judul||('Dokumentasi '+fmt(a.tanggal)),it.deskripsi||fmt(a.tanggal))})};
 draw()}

function dokPage(d){
 const al=(d.album||[]).filter(a=>a.items&&a.items.length).sort((x,y)=>y.tanggal.localeCompare(x.tanggal));
 const t=new URLSearchParams(location.search).get('tgl'),a=al.find(x=>x.tanggal===t),L=$('#list');
 if(a){$('#ptitle').textContent=fmt(a.tanggal);$('#pback').href='dokumentasi.html';$('#pback').innerHTML='&larr; Semua Album';document.title=fmt(a.tanggal)+' | Dokumentasi GSJA River of Life';
  L.innerHTML=`<p class="text-sm text-slate-500 mb-5">${a.items.length} foto${a.judul?' &bull; '+a.judul:''}</p><div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-3">${a.items.map((it,i)=>`<button data-i="${i}" class="grp aspect-square overflow-hidden rounded-md sm:rounded-lg bg-slate-200" data-aos="zoom-in" data-aos-delay="${(i%4)*80}">${IMG(it.foto,'ph w-full h-full object-cover',a.judul||'')}</button>`).join('')}</div>`;
  $$('#list button').forEach(b=>b.onclick=()=>{const it=a.items[b.dataset.i];lb(it.foto,it.judul||a.judul||('Dokumentasi '+fmt(a.tanggal)),it.deskripsi||fmt(a.tanggal))});return}
 $('#ptitle').textContent='Riwayat '+d.judul;
 if(!al.length){L.innerHTML='<p class="text-center text-sm text-slate-500">Belum ada dokumentasi.</p>';return}
 L.innerHTML=`<div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">${al.map((x,i)=>`<a href="dokumentasi.html?tgl=${x.tanggal}" class="grp block rounded-xl overflow-hidden bg-white ring-1 ring-slate-200 shadow-sm hover:shadow-xl transition" data-aos="${['fade-up-right','fade-up','fade-up-left'][i%3]}" data-aos-delay="${(i%3)*90}"><div class="relative aspect-[4/3] overflow-hidden">${IMG(x.items[0].foto,'ph absolute inset-0 w-full h-full object-cover',x.judul||'')}<span class="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-brand-900/80 backdrop-blur text-white text-[10px] sm:text-xs font-semibold">${x.items.length} foto</span></div><div class="p-3 sm:p-4"><p class="font-head text-sm sm:text-base font-bold text-brand">${fmt(x.tanggal)}</p>${x.judul?`<p class="text-xs sm:text-sm text-slate-500 mt-0.5">${x.judul}</p>`:''}</div></a>`).join('')}</div>`;
}

function kontak(k){$('#kontak').innerHTML=`<div class="${wrap} max-w-xl">${head('Kontak',k.judul,k.subjudul)}<div class="rounded-2xl bg-white ring-1 ring-slate-200 shadow-lg p-5 sm:p-8" data-aos="fade-up"><label class="text-sm font-medium text-brand">Nama</label><input id="kn" class="w-full mt-1.5 mb-4 rounded-lg border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Nama lengkap"><label class="text-sm font-medium text-brand">Pesan</label><textarea id="kp" rows="4" class="w-full mt-1.5 mb-5 rounded-lg border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Tulis pesan Anda..."></textarea><div class="grid sm:grid-cols-2 gap-3">${k.kontak.map((c,i)=>`<button data-i="${i}" class="wa rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-3 px-4 transition">${c.label}</button>`).join('')}</div></div></div>`;
 $$('.wa').forEach(b=>b.onclick=()=>{const n=$('#kn').value.trim(),p=$('#kp').value.trim();if(!n||!p){alert('Mohon isi nama dan pesan.');return}const c=k.kontak[b.dataset.i];open(`https://wa.me/${c.nomor}?text=${encodeURIComponent(`Shalom, saya ${n}.\n\n${p}`)}`,'_blank')})}

async function dailyVerse(){
 const el=$('#daily-verse');if(!el)return;
 const key='gsja_daily_verse_'+new Date().toLocaleDateString('en-CA');
 $('#daily-date').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 try{
  let v=null;try{v=JSON.parse(localStorage.getItem(key)||'null')}catch{}
  if(!v){
   const r=await fetch('https://bible-api.com/?random=verse',{cache:'no-store'});
   if(!r.ok)throw new Error('API tidak tersedia');
   const j=await r.json();
   v={text:(j.text||'').trim(),reference:j.reference||''};
   if(!v.text)throw new Error('Respons ayat kosong');
   localStorage.setItem(key,JSON.stringify(v));
  }
  el.textContent='“'+v.text+'”';$('#daily-reference').textContent=v.reference||'Alkitab';$('#daily-note').textContent='Ayat harian dari Bible API · disimpan untuk hari ini.';
 }catch(e){
  el.textContent='Firman Tuhan adalah pelita bagi kakiku dan terang bagi jalanku.';$('#daily-reference').textContent='Mazmur 119:105';$('#daily-note').textContent='API ayat sedang tidak tersedia. Menampilkan ayat cadangan.';
 }
}
(async()=>{const s=await J('site');layout(s);const p=document.body.dataset.page;
 if(p==='home'){const[h,j,w,pd,g,d,k]=await Promise.all(['hero','jadwal','warta','pendeta','galeri','dokumentasi','kontak'].map(J));hero(h,j);dailyVerse();warta(w);pendeta(pd);jadwal(j);galeri(g);dok(d);kontak(k)}
 if(p==='galeri'){const g=await J('galeri');$('#list').innerHTML=gridG(g.items);bindG(g.items);$('#ptitle').textContent=g.judul}
 if(p==='warta'){wartaPage(await J('warta'))}
 if(p==='dokumentasi'){dokPage(await J('dokumentasi'))}
 if(window.initScroll)initScroll();else AOS.init({duration:700,once:true,offset:60});
 const statIO=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-current',e.isIntersecting)),{threshold:.65});
 $$('.stat-card').forEach(x=>statIO.observe(x));
})();
