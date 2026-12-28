
const app=document.querySelector('#app');
const paths=['/','/services','/pricing','/gallery','/about','/contacts'];
let lang=offlineStorage.get('ba-language')||'ua';
if(!words[lang]) lang='ua';
let menuOpen=false, filter=0, bookingState={}, requestVersion=0;
const t=()=>words[lang];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6"/></svg>';
const diagonal='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" stroke="currentColor" stroke-width="1.6"/></svg>';
const mark='<svg class="brand-mark" viewBox="0 0 44 36" aria-hidden="true"><path fill="currentColor" d="M1 33 17 3h11L12 33zm17 0L34 3h10L29 33z"/></svg>';
const img=id=>'img/'+id+'.jpg';
const money=n=>new Intl.NumberFormat(lang==='ua'?'uk-UA':lang==='ru'?'ru-RU':'en-GB').format(n)+' ₴';
const num=n=>String(n).padStart(2,'0');
const link=(url,label,cls='text-link',icon=arrow)=>'<a class="'+cls+'" href="'+url+'" data-route>'+label+icon+'</a>';
const brand=()=>'<a class="brand" href="/" data-route aria-label="BRUTAL AUTO">'+mark+'<span>BRUTAL<span class="brand-space"> </span>AUTO</span></a>';
function activePath(p) {return p==='/'?currentPath()==='/':currentPath()===p||currentPath().startsWith(p+'/')||(p==='/contacts'&&currentPath()==='/booking');}
function header() {
 const w=t();
 return '<header class="site-header"><div class="header-inner">'+brand()+
 '<nav class="main-nav '+(menuOpen?'open':'')+'" aria-label="'+w.menu+'">'+paths.map((p,i)=>'<a href="'+p+'" data-route class="'+(activePath(p)?'active':'')+'" '+(activePath(p)?'aria-current="page"':'')+'>'+w.nav[i]+'</a>').join('')+'</nav>'+
 '<div class="header-tools"><div class="languages" aria-label="'+w.language+'">'+['ua','ru','en'].map(l=>'<button data-lang="'+l+'" class="'+(l===lang?'selected':'')+'" aria-pressed="'+(l===lang)+'">'+l.toUpperCase()+'</button>').join('')+'</div>'+
 link('/booking',w.book,'button button-light header-book',arrow)+'<button class="menu-toggle" aria-label="'+(menuOpen?w.close:w.menu)+'" aria-expanded="'+menuOpen+'"><span></span><span></span></button></div></div></header>';
}
function eyebrow(n,label) {return '<div class="eyebrow"><span class="index">'+n+'</span><span class="eyeline"></span><span>'+label+'</span></div>';}
function hero() {
 const w=t();
 return '<section class="hero"><div class="hero-image" aria-hidden="true"></div><div class="hero-shade"></div><div class="hero-grid" aria-hidden="true"></div>'+
 '<div class="hero-content wrap"><div class="hero-kicker"><span class="crosshair">+</span><span>BRUTAL AUTO</span><i></i><span>'+w.studio+'</span></div>'+
 '<h1>'+w.hero.map((s,i)=>'<span class="hero-line line-'+i+'">'+s+'</span>').join('')+'</h1>'+
 '<p class="hero-sub">'+w.sub+'</p><div class="hero-actions">'+link('/booking',w.book,'button button-light',arrow)+link('/services',w.our,'button button-outline',arrow)+'</div></div>'+
 '<div class="hud-right" aria-hidden="true"><div class="hud-bracket"></div><span>BA / 001</span><span>'+w.unit+'</span><div class="hud-ticks"></div></div>'+
 '<div class="hero-bottom wrap"><span class="scroll-label"><b>↓</b> '+w.scroll+'</span><span class="bottom-center">50°27′ N &nbsp; / &nbsp; 30°31′ E</span><span class="status"><i></i>'+w.system+'</span></div></section>';
}
function sectionHead(n,label,title,intro,action='') {
 return '<div class="section-head"><div>'+eyebrow(n,label)+'<h2>'+title+'</h2>'+(intro?'<p class="section-intro">'+intro+'</p>':'')+'</div>'+action+'</div>';
}
function serviceCard(s,i) {
 const w=t();
 return '<article class="service-card reveal"><a href="/services/'+s.id+'" data-route class="card-photo"><img loading="lazy" src="'+img(s.image)+'" alt="'+esc(w.serviceNames[i])+'"><span class="photo-index">/ '+num(i+1)+'</span><span class="photo-arrow">'+diagonal+'</span></a>'+
 '<div class="card-body"><div class="card-meta"><span>'+w.from+' '+money(s.prices[0])+'</span><span>'+Math.floor(s.duration/60)+' '+w.hours+(s.duration%60?' 30 '+w.minutes:'')+'</span></div>'+
 '<h3><a href="/services/'+s.id+'" data-route>'+w.serviceNames[i]+'</a></h3><p>'+w.descriptions[i]+'</p>'+
 link('/services/'+s.id,w.details)+'</div></article>';
}
function servicesSection(home=false) {
 const w=t();
 return '<section class="section wrap '+(home?'home-services':'')+'">'+sectionHead('01',w.expertise,w.services,w.serviceIntro,home?link('/services',w.allServices,'button button-outline'):'')+
 '<div class="service-grid">'+services.slice(0,home?3:7).map(serviceCard).join('')+'</div>'+
 (home?'<div class="mobile-more">'+link('/services',w.allServices,'button button-outline')+'</div>':'')+'</section>';
}
const galleryItems=[
 {image:'complete-wash',group:1},{image:'two-phase-wash',group:1},{image:'interior',group:2},
 {image:'polishing',group:2},{image:'ceramic',group:3},{image:'hero-car',group:3}
];
function gallerySection(home=false) {
 const w=t();
 return '<section class="section wrap '+(home?'gallery-preview':'page-section')+'">'+sectionHead('03', 'BRUTAL AUTO / '+w.visual,w.gallery,w.galleryIntro,home?link('/gallery',w.galleryAll,'button button-outline'):'')+
 (!home?'<div class="filter-row">'+w.filter.map((f,i)=>'<button data-filter="'+i+'" class="'+(filter===i?'selected':'')+'" aria-pressed="'+(filter===i)+'">'+f+'</button>').join('')+'</div>':'')+
 '<div class="gallery-grid">'+galleryItems.map((g,i)=>({g,i})).filter(({g,i})=>(!home||i<3)&&(home||filter===0||g.group===filter)).map(({g,i})=>
 '<button class="gallery-tile reveal" data-gallery="'+i+'"><img loading="lazy" src="'+img(g.image)+'" alt="'+esc(w.galleryTitles[i])+'"><span><small>/ '+num(i+1)+'</small>'+w.galleryTitles[i]+diagonal+'</span></button>').join('')+'</div>'+(!home?'<p class="note">'+w.galleryNote+'</p>':'')+'</section>';
}
function cta() {
 const w=t();
 return '<section class="cta wrap"><div>'+eyebrow('06','BRUTAL AUTO')+'<h2>'+w.booking+'</h2><p>'+w.bookingIntro+'</p></div>'+link('/booking',w.book,'button button-light')+'</section>';
}
function footer() {
 const w=t();
 return '<footer class="footer"><div class="wrap footer-inner"><div>'+brand()+'<p>'+w.footer+'</p></div><div class="footer-nav">'+paths.slice(1).map((p,i)=>'<a href="'+p+'" data-route>'+w.nav[i+1]+'</a>').join('')+'</div><div class="footer-code">BRUTAL AUTO<br>UA / '+w.studioCode+' 01</div></div></footer>';
}
function pageTop(n,label,title,intro) {
 return '<div class="page-top">'+eyebrow(n,label)+'<h1>'+title+'</h1><p>'+intro+'</p></div>';
}
function serviceDetail(id) {
 const i=services.findIndex(s=>s.id===id),w=t();
 if(i<0) return notFound();
 const s=services[i];
 return '<section class="wrap section page-section">'+link('/services',w.allServices,'back-link','')+
 pageTop(num(i+1),w.expertise,w.serviceNames[i],w.descriptions[i])+
 '<div class="detail-grid"><img class="detail-image" src="'+img(s.image)+'" alt="'+esc(w.serviceNames[i])+'"><div class="detail-panel"><h2>'+w.price+'</h2>'+
 w.categories.map((c,j)=>'<div class="price-line"><span>'+c+'</span><strong>'+money(s.prices[j])+'</strong></div>').join('')+
 '<p>'+w.note+'</p>'+link('/booking?service='+s.id,w.book,'button button-light')+'</div></div></section>';
}
function pricing() {
 const w=t();
 return '<section class="wrap section page-section">'+pageTop('02','BRUTAL AUTO / '+w.priceCode,w.price,w.priceIntro)+
 '<div class="price-table-wrap"><table class="price-table"><thead><tr><th>'+w.service+'</th>'+w.categories.map(c=>'<th>'+c+'</th>').join('')+'<th><span class="sr-only">'+w.book+'</span></th></tr></thead><tbody>'+
 services.map((s,i)=>'<tr><th scope="row"><small>'+num(i+1)+'</small>'+w.serviceNames[i]+'</th>'+s.prices.map(p=>'<td>'+money(p)+'</td>').join('')+
 '<td>'+link('/booking?service='+s.id,w.book,'table-book',diagonal)+'</td></tr>').join('')+'</tbody></table></div><p class="note">'+w.note+'</p></section>';
}
function about() {
 const w=t();
 return '<section class="wrap section page-section">'+pageTop('04','BRUTAL AUTO / '+w.studioCode,w.about,w.aboutIntro)+
 '<div class="about-image"><img src="'+img('hero-car')+'" alt="BRUTAL AUTO"></div><div class="principles">'+w.principles.map((p,i)=>'<article class="reveal"><span class="index">'+num(i+1)+'</span><h3>'+p+'</h3><p>'+w.principleText[i]+'</p></article>').join('')+'</div></section>'+cta();
}
function notFound() {return '<section class="wrap section page-section"><h1>404</h1>'+link('/',t().nav[0])+'</section>';}
function today() {
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kyiv',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return p.year+'-'+p.month+'-'+p.day;
}
function maxDate() {const d=new Date(today()+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+90);return d.toISOString().slice(0,10);}
function initBooking() {
 const id=new URLSearchParams(routeSearch()).get('service');
 bookingState={service:services.some(s=>s.id===id)?id:'',category:0,date:today(),time:'',name:'',phone:'',slots:[],loading:false,error:'',success:''};
}
function bookingForm() {
 const w=t(),b=bookingState;
 if(b.success) return '<div class="confirmation" role="status"><div class="confirm-mark">✓</div>'+eyebrow('OK','BRUTAL AUTO')+'<h2>'+w.success+'</h2><p>'+w.offlineSuccess+'</p><div class="reference">'+w.reference+' <strong>'+esc(b.success)+'</strong></div><button class="button button-light" data-again>'+w.again+arrow+'</button></div>';
 return '<p class="note offline-note">'+w.offlineNotice+'</p><form class="booking-form" id="booking-form"><div class="form-grid">'+
 '<label>'+w.service+'<select name="service" required><option value="">'+w.choose+'</option>'+services.map((s,i)=>'<option value="'+s.id+'" '+(b.service===s.id?'selected':'')+'>'+w.serviceNames[i]+'</option>').join('')+'</select></label>'+
 '<label>'+w.category+'<select name="category">'+w.categories.map((c,i)=>'<option value="'+i+'" '+(b.category===i?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'+
 '<label>'+w.date+'<input type="date" name="date" min="'+today()+'" max="'+maxDate()+'" value="'+esc(b.date)+'" required></label>'+
 '<div class="time-field"><span class="field-label">'+w.available+'</span><div id="time-options" class="time-options">'+timeOptions()+'</div></div>'+
 '<label>'+w.name+'<input name="name" autocomplete="name" minlength="2" maxlength="100" value="'+esc(b.name)+'" required></label>'+
 '<label>'+w.phone+'<input name="phone" type="tel" autocomplete="tel" placeholder="+380" value="'+esc(b.phone)+'" required></label></div>'+
 '<div class="form-end"><p class="form-error" role="alert">'+esc(b.error)+'</p><button class="button button-light" type="submit" '+(!b.time?'disabled':'')+'>'+w.submit+arrow+'</button></div></form>';
}
function timeOptions() {
 const w=t(),b=bookingState;
 if(!b.service) return '<span class="muted">'+w.choose+' — '+w.service+'</span>';
 if(b.loading) return '<span class="muted">'+w.loading+'</span>';
 if(!b.slots.length) return '<span class="muted">'+w.noSlots+'</span>';
 return b.slots.map(s=>'<button type="button" data-time="'+s+'" class="'+(b.time===s?'selected':'')+'" aria-pressed="'+(b.time===s)+'">'+s+'</button>').join('');
}
async function loadSlots() {
 const b=bookingState;
 b.time='';b.error='';b.loading=false;
 b.slots=offlineSlots(b.date,b.service);
 updateTimes();
}
function updateTimes() {
 const el=document.querySelector('#time-options');
 if(el) el.innerHTML=timeOptions();
 const submit=document.querySelector('#booking-form button[type=submit]');
 if(submit) submit.disabled=!bookingState.time;
 const err=document.querySelector('.form-error');
 if(err) err.textContent=bookingState.error;
}
function bookingPage() {
 const w=t();
 return '<section class="wrap section page-section">'+pageTop('06','BRUTAL AUTO / '+w.appointmentCode,w.booking,w.bookingIntro)+'<div class="booking-panel">'+bookingForm()+'</div></section>';
}
function contacts() {
 const w=t();
 return '<section class="wrap section page-section">'+pageTop('05','BRUTAL AUTO / '+w.contactCode,w.contacts,w.contactIntro)+
 '<div class="contact-grid"><div class="contact-info">'+
 [[w.location,w.city],[w.schedule,w.daily]].map(([a,b],i)=>'<div class="contact-line"><span class="index">'+num(i+1)+'</span><div><small>'+a+'</small><h3>'+b+'</h3></div></div>').join('')+
 '<div class="contact-line"><span class="index">03</span><div><small>'+w.phoneLabel+'</small><p>'+(studio.demo?esc(studio.phone):'<a href="tel:'+esc(studio.phone)+'">'+esc(studio.phone)+'</a>')+'</p></div></div>'+
 '<div class="contact-line"><span class="index">04</span><div><small>'+w.emailLabel+'</small><p>'+(studio.demo?esc(studio.email):'<a href="mailto:'+esc(studio.email)+'">'+esc(studio.email)+'</a>')+'</p></div></div>'+(studio.demo?'<p class="note">'+w.demoNote+'</p>':'')+'</div>'+
 '<div class="booking-panel"><h2>'+w.booking+'</h2>'+bookingForm()+'</div></div></section>';
}
function render() {
 const p=currentPath().replace(/\/$/,'')||'/';
 document.documentElement.lang=lang==='ua'?'uk':lang;
 let content;
 if(p==='/') content=hero()+servicesSection(true)+gallerySection(true)+cta();
 else if(p==='/services') content='<section class="wrap section page-section">'+pageTop('01',t().expertise,t().services,t().serviceIntro)+'<div class="service-grid">'+services.map(serviceCard).join('')+'</div></section>'+cta();
 else if(p.startsWith('/services/')) content=serviceDetail(p.slice(10));
 else if(p==='/pricing') content=pricing()+cta();
 else if(p==='/gallery') content=gallerySection().replace('<h2>','<h1 class="gallery-heading">').replace('</h2>','</h1>')+cta();
 else if(p==='/about') content=about();
 else if(p==='/contacts') content=contacts();
 else if(p==='/booking') content=bookingPage();
 else content=notFound();
 app.innerHTML=header()+'<main id="main">'+content+'</main>'+footer();
 document.querySelectorAll('a[data-route]').forEach(a=>a.setAttribute('href','#'+a.getAttribute('href')));
 document.title='BRUTAL AUTO — '+(p==='/'?t().footer:p==='/booking'?t().booking:p.startsWith('/services/')?t().services:(t().nav[paths.indexOf(p)]||t().footer));
 observe();
 if(p==='/booking'||p==='/contacts') {
  if(bookingState.service && !bookingState.success && !bookingState.slots.length) loadSlots();
 }
}
let observer;
function observe() {
 if(observer) observer.disconnect();
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:0.08});
 document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('will-reveal');observer.observe(el);});
}
function navigate(url) {
 if(location.hash!==url) location.hash=url;
}
function openGallery(i) {
 const w=t(),g=galleryItems[i];
 const dialog=document.createElement('dialog');
 dialog.className='lightbox';
 dialog.innerHTML='<div class="lightbox-inner"><button class="lightbox-close" aria-label="'+w.close+'">×</button><img src="'+img(g.image)+'" alt="'+esc(w.galleryTitles[i])+'"><div class="lightbox-caption"><span>/ '+num(i+1)+' — '+w.galleryTitles[i]+'</span><div><button data-prev aria-label="'+w.back+'">←</button><button data-next aria-label="'+w.details+'">→</button></div></div></div>';
 document.body.append(dialog);
 dialog.addEventListener('close',()=>dialog.remove());
 dialog.addEventListener('click',e=>{
  if(e.target===dialog||e.target.closest('.lightbox-close')) dialog.close();
  else if(e.target.closest('[data-prev]')||e.target.closest('[data-next]')) {
   const next=(i+(e.target.closest('[data-prev]')?-1:1)+galleryItems.length)%galleryItems.length;
   dialog.close();openGallery(next);
  }
 });
 dialog.showModal();
}
document.addEventListener('click',e=>{
 const route=e.target.closest('a[data-route]');
 if(route && e.button===0 && !e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey) {
  e.preventDefault();navigate(route.getAttribute('href'));return;
 }
 const l=e.target.closest('[data-lang]');
 if(l){lang=l.dataset.lang;offlineStorage.set('ba-language',lang);render();return;}
 if(e.target.closest('.menu-toggle')) {menuOpen=!menuOpen;render();return;}
 const f=e.target.closest('[data-filter]');
 if(f){filter=Number(f.dataset.filter);render();return;}
 const gallery=e.target.closest('[data-gallery]');
 if(gallery){openGallery(Number(gallery.dataset.gallery));return;}
 const time=e.target.closest('[data-time]');
 if(time){bookingState.time=time.dataset.time;bookingState.error='';updateTimes();return;}
 if(e.target.closest('[data-again]')) {initBooking();render();}
});
document.addEventListener('input',e=>{
 if(!e.target.closest('#booking-form')) return;
 const {name,value}=e.target;
 if(name==='name'||name==='phone') bookingState[name]=value;
});
document.addEventListener('change',e=>{
 if(!e.target.closest('#booking-form')) return;
 const {name,value}=e.target;
 if(name==='category') bookingState.category=Number(value);
 if(name==='service'||name==='date'){bookingState[name]=value;loadSlots();}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='booking-form') return;
 e.preventDefault();
 const b=bookingState,service=services.find(s=>s.id===b.service);
 const phone=b.phone.trim();
 if(!service || !b.time) return;
 if(b.name.trim().length<2 || !/^\+?[\d\s()\-]{9,22}$/.test(phone) || phone.replace(/\D/g,'').length<9) {
  b.error=t().error;updateTimes();return;
 }
 if(!offlineSlots(b.date,b.service).includes(b.time)) {loadSlots();b.error=t().conflict;updateTimes();return;}
 const id='BA-'+Date.now().toString().slice(-8);
 const [h,m]=b.time.split(':').map(Number);
 const records=readOfflineBookings();
 records.push({id,service:b.service,category:b.category,date:b.date,time:b.time,start:h*60+m,duration:service.duration,name:b.name.trim(),phone});
 if(!offlineStorage.set('ba-offline-bookings',JSON.stringify(records))) {b.error=t().error;updateTimes();return;}
 b.success=id;render();
});
window.addEventListener('hashchange',()=>{menuOpen=false;filter=0;initBooking();render();window.scrollTo(0,0);});
let ticking=false;
window.addEventListener('scroll',()=>{
 if(ticking||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 ticking=true;requestAnimationFrame(()=>{
  const hero=document.querySelector('.hero-image');
  if(hero && scrollY<900) hero.style.transform='translateY('+Math.min(scrollY*0.22,140)+'px) scale(1.04)';
  ticking=false;
 });
},{passive:true});
initBooking();render();
