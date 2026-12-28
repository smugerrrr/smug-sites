(function () {
  'use strict';
  const D = window.DRIVE_DATA;
  const root = document.getElementById('app');
  const paths = {
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    up:'<path d="M7 17 17 7M7 7h10v10"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v1"/>',
    gear:'<path d="M4 7h10m4 0h2M4 17h2m4 0h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    fuel:'<path d="M3 21h12M5 21V4h9v17M7 7h5v5H7zm7 7h3v3a2 2 0 0 0 4 0V9l-4-4"/>',
    gauge:'<path d="M4 18a9 9 0 1 1 16 0H4Zm8-5 5-5"/><circle cx="12" cy="13" r="1"/>',
    left:'<path d="m15 18-6-6 6-6"/>',
    right:'<path d="m9 18 6-6-6-6"/>',
    check:'<path d="m4 12 5 5L20 6"/>'
  };
  function icon(name, size) {
    return '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }
  const mark = '<svg viewBox="0 0 44 38" aria-hidden="true" class="brand-mark"><path d="M2 34 12 4h17c9 0 13 5 10 14L36 26c-2 6-7 8-14 8H2Zm12-8h9c3 0 5-1 6-5l2-6c1-3 0-4-3-4h-9l-5 15Z" fill="currentColor"/><path d="M1 25 8 4h4L5 25H1Z" fill="currentColor"/></svg>';
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let lang = 'ru', route = [], query = new URLSearchParams(), routeKey = '', booking = null, gallery = 0, filters = {}, menuOpen = false;
  function t(key) { return D.words[key] ? D.words[key][D.languages.indexOf(lang)] : key; }
  function url(path, params) {
    const qs = params ? new URLSearchParams(params).toString() : '';
    return '#/' + lang + (path ? '/' + path : '') + (qs ? '?' + qs : '');
  }
  function link(path, label, cls, symbol, params) {
    return '<a class="' + (cls || '') + '" href="' + esc(url(path, params)) + '">' + esc(label) + (symbol ? ' ' + icon(symbol) : '') + '</a>';
  }
  function brand() {
    return '<a class="brand" href="' + url('') + '" aria-label="DRIVE PRAGUE">' + mark + '<span>DRIVE<span>PRAGUE</span></span></a>';
  }
  const nav = [['catalog','navCatalog'],['terms','terms'],['about','about'],['contacts','contacts']];
  function header() {
    const links = nav.map(([p,k]) => link(p,t(k),route[0] === p ? 'active' : '')).join('');
    return '<header class="header"><div class="header-inner wrap flex items-center justify-between">' + brand() +
      '<nav class="desktop-nav" aria-label="' + esc(t('menu')) + '">' + links + '</nav>' +
      '<div class="header-actions flex items-center"><label class="language-select">' + icon('globe',17) +
      '<select id="language" aria-label="' + esc(t('language')) + '">' + D.languages.map(l => '<option value="' + l + '"' + (l === lang ? ' selected' : '') + '>' + l.toUpperCase() + ' · ' + esc(D.languageNames[l]) + '</option>').join('') +
      '</select>' + icon('right',12) + '</label>' + link('booking',t('book'),'button dark header-book','up') +
      '<button class="menu-toggle" data-action="menu" aria-label="' + esc(t('menu')) + '" aria-expanded="' + menuOpen + '">' + icon(menuOpen?'close':'menu',22) + '</button></div></div>' +
      '<nav class="mobile-nav" ' + (menuOpen?'':'hidden') + '>' + links + link('booking',t('book'),'','arrow') + '</nav></header>';
  }
  function footer() {
    return '<footer class="footer"><div class="wrap footer-main"><div>' + brand() + '<p>' + esc(t('footer')) + '</p></div><div class="footer-links">' +
      nav.concat([['credits','credits']]).map(([p,k])=>link(p,t(k))).join('') +
      '</div></div><div class="wrap footer-bottom"><span>© DRIVE PRAGUE</span><span>' + esc(t('cityLabel')) + '</span></div></footer>';
  }
  function heading(title, eyebrow, description, extra) {
    return '<div class="section-heading"><div>' + (eyebrow ? '<div class="eyebrow"><span></span>' + esc(eyebrow) + '</div>' : '') +
      '<h1>' + esc(title) + '</h1>' + (description ? '<p>' + esc(description) + '</p>' : '') + '</div>' + (extra || '') + '</div>';
  }
  function today() {
    const p = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const get = k => p.find(x=>x.type===k).value;
    return get('year')+'-'+get('month')+'-'+get('day');
  }
  function nextDay(s) {
    const d = new Date(s+'T12:00:00Z');
    if (!Number.isFinite(d.getTime())) return '';
    d.setUTCDate(d.getUTCDate()+1); return d.toISOString().slice(0,10);
  }
  function days(a,b) {
    const n = (Date.parse(b)-Date.parse(a))/86400000;
    return Number.isFinite(n) && n>0 ? Math.ceil(n) : 0;
  }
  function dateValid(a,b) { return /^\d{4}-\d{2}-\d{2}$/.test(a) && a>=today() && days(a,b)>=1 && days(a,b)<=365; }
  function option(value,label,selected) {
    return '<option value="' + esc(value) + '"' + (value===selected?' selected':'') + '>' + esc(label) + '</option>';
  }
  function selectField(label, name, values, selected, filter) {
    return '<label>' + esc(t(label)) + '<select name="' + esc(name) + '"' + (filter?' data-filter="'+esc(name)+'"':'') + '>' +
      values.map(([v,l])=>option(v,l,selected)).join('') + '</select></label>';
  }
  function dateField(label,name,value,min) {
    return '<label>' + esc(t(label)) + '<input type="date" name="' + name + '" required min="' + esc(min) + '" value="' + esc(value) + '"></label>';
  }
  function card(c) {
    const params = {car:c.slug};
    const dates = {};
    if(query.get('start'))params.start=query.get('start');
    if(query.get('end'))params.end=query.get('end');
    if(params.start)dates.start=params.start;
    if(params.end)dates.end=params.end;
    return '<article class="car-card min-w-0"><a class="card-image" href="' + esc(url('cars/'+c.slug,dates)) + '" aria-label="' + esc(c.name) + '">' +
      '<img class="fill-img" src="img/' + c.image + '-front.webp" alt="' + esc(c.name) + '" loading="lazy"><span class="class-tag">' + esc(t(c.category)) + '</span></a>' +
      '<div class="card-content"><div class="card-title"><h3>' + link('cars/'+c.slug,c.name,'','',dates) + '</h3><div class="card-price"><strong>€' + c.price + '</strong><small>' + esc(t('perDay')) + '</small></div></div>' +
      '<div class="card-specs"><span>' + icon('users',15) + c.seats + ' ' + esc(t('seats')) + '</span><span>' + icon('gear',15) + esc(t(c.gearbox)) + '</span><span>' + icon('fuel',15) + esc(t(c.fuel)) + '</span></div>' +
      '<div class="card-specs secondary-specs"><span>' + esc(t(c.drive)) + '</span><span>' + icon('gauge',15) + esc(c.engine) + '</span></div>' +
      '<div class="card-more">' + link('cars/'+c.slug,t('details'),'','up',dates) + link('booking',t('book'),'card-book','arrow',params) + '</div></div></article>';
  }
  function classCards() {
    return '<div class="class-grid">' + D.categories.map((c,i) => '<a class="class-card" href="' + url('class/'+c) + '"><span class="class-number">0' + (i+1) + '</span><h3>' + esc(t(c)) + '</h3><p>' + esc(t(c+'Desc')) + '</p>' + icon('up',20) + '</a>').join('') + '</div>';
  }
  function home() {
    return '<main><section class="hero"><div class="hero-image"><img class="fill-img hero-photo" src="img/hero.webp" alt="' + esc(t('heroPhoto')) + '"></div><div class="hero-shade"></div>' +
      '<div class="wrap hero-content"><div><div class="hero-kicker"><span></span>' + esc(t('heroLabel')) + '</div><h1><span>DRIVE YOUR</span><span>OWN WAY</span></h1><p>' + esc(t('subtitle')) + '</p>' +
      '<div class="hero-buttons">' + link('catalog',t('choose'),'button light','arrow') + link('booking',t('book'),'button outline-light','up') + '</div></div></div>' +
      '<div class="hero-location">' + icon('pin',14) + esc(t('cityLabel')) + '</div></section>' +
      '<section class="search-band"><form id="quick-form" class="wrap quick-form"><div class="quick-title">' + icon('calendar',22) + '<strong>' + esc(t('quick')) + '</strong></div>' +
      dateField('pickup','start','',today()) + dateField('returnDate','end','',nextDay(today())) +
      '<button class="button dark">' + esc(t('search')) + ' ' + icon('arrow') + '</button><p class="form-error" id="quick-error" hidden></p></form></section>' +
      '<section class="wrap home-fleet">' + heading(t('fleetTitle'),t('fleetLabel'),t('fleetIntro'),link('catalog',t('all'),'inline-link','up')) +
      '<div class="car-grid">' + [D.cars[1],D.cars[3],D.cars[7]].map(card).join('') + '</div></section>' +
      '<section class="class-section"><div class="wrap">' + heading(t('classes'),t('fleetLabel')) + classCards() + '</div></section></main>';
  }
  function catalog() {
    const category = route[0] === 'class' && D.categories.includes(route[1]) ? route[1] : '';
    const tabs = '<div class="category-tabs">' + link('catalog',t('all'),category?'':'selected') +
      D.categories.map(c=>link('class/'+c,t(c),category===c?'selected':'')).join('') + '</div>';
    const any = [['',t('any')]];
    return '<main class="wrap page-space">' + heading(category?t(category):t('navCatalog'),t('fleetLabel'),category?t(category+'Desc'):t('fleetIntro')) + tabs +
      '<div class="filters"><div class="filter-head"><strong>' + esc(t('filters')) + '</strong><button class="text-button" data-action="reset">' + esc(t('reset')) + '</button></div>' +
      '<div class="filter-fields">' +
      selectField('category','category',any.concat(D.categories.map(c=>[c,t(c)])),category,true) +
      '<label>' + esc(t('maxPrice')) + '<input type="number" min="0" name="max" data-filter="max" placeholder="€"></label>' +
      selectField('gearbox','gear',any.concat(['automatic','manual'].map(c=>[c,t(c)])),'',true) +
      selectField('body','body',any.concat(['sedan','wagon','coupe','suv','convertible'].map(c=>[c,t(c)])),'',true) +
      '</div></div><p class="result-count" id="result-count" aria-live="polite"></p><div class="car-grid" id="results"></div></main>';
  }
  function updateResults() {
    const results = document.getElementById('results');
    if(!results) return;
    const list = D.cars.filter(c=>(!filters.category||c.category===filters.category) &&
      (!filters.max||c.price<=Number(filters.max)) && (!filters.gear||c.gearbox===filters.gear) && (!filters.body||c.body===filters.body));
    document.getElementById('result-count').textContent = t('results')+' · '+list.length;
    results.innerHTML = list.length ? list.map(card).join('') : '<div class="empty-state">' + esc(t('empty')) + ' <button class="text-button" data-action="reset">' + esc(t('reset')) + '</button></div>';
  }
  function specRows(rows) {
    return '<dl class="spec-list">' + rows.map(([k,v])=>'<div><dt>' + esc(t(k)) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>';
  }
  function detail(c) {
    return '<main class="wrap page-space"><a class="back-link" href="' + url('catalog') + '">' + icon('left') + esc(t('navCatalog')) + '</a>' +
      heading(c.name,t(c.category)) + '<div class="detail-grid"><div><div class="gallery-main" aria-label="' + esc(t('gallery')) + '">' +
      '<img class="fill-img" id="gallery-image" src="img/' + c.image + '-' + (gallery?'rear':'front') + '.webp" alt="' + esc(c.name) + '">' +
      '<button class="gallery-prev" data-action="gallery" data-index="' + (1-gallery) + '" aria-label="' + esc(t('previous')) + '">' + icon('left',22) + '</button>' +
      '<button class="gallery-next" data-action="gallery" data-index="' + (1-gallery) + '" aria-label="' + esc(t('next')) + '">' + icon('right',22) + '</button></div>' +
      '<div class="thumbs">' + ['front','rear'].map((v,i)=>'<button class="' + (gallery===i?'selected':'') + '" data-action="gallery" data-index="' + i + '" aria-label="' + esc(t('gallery')) + ' ' + (i+1) + '"><img class="fill-img" src="img/' + c.image + '-' + v + '.webp" alt=""></button>').join('') + '</div>' +
      '<h2 class="subheading">' + esc(t('specs')) + '</h2>' + specRows([['category',t(c.category)],['body',t(c.body)],['gearbox',t(c.gearbox)],['fuel',t(c.fuel)],['drive',t(c.drive)],['engine',c.engine],['seats',c.seats]]) +
      '</div><aside class="detail-panel"><div class="detail-price"><strong>€' + c.price + '</strong><span>' + esc(t('perDay')) + '</span></div>' +
      link('booking',t('book'),'button dark full','arrow',Object.assign({car:c.slug},query.get('start')?{start:query.get('start')}:{},query.get('end')?{end:query.get('end')} : {})) +
      '<div class="spec-list compact"><div><dt>' + esc(t('deposit')) + '</dt><dd>€' + c.deposit + '</dd></div><div><dt>' + esc(t('age')) + '</dt><dd>' + c.age + ' ' + esc(t('years')) + '</dd></div></div>' +
      '<h3>' + esc(t('licence')) + '</h3><p>' + esc(t('licenceText')) + '</p>' + link('terms',t('terms'),'inline-link','arrow') + '</aside></div></main>';
  }
  function contactFields(value) {
    return '<div class="contact-fields">' + ['name','email','phone'].map(k=>
      '<label>' + esc(t(k)) + '<input name="' + k + '" type="' + (k==='email'?'email':k==='phone'?'tel':'text') +
      '" required maxlength="' + (k==='name'?100:k==='email'?254:25) + '" value="' + esc(value[k]) + '"></label>').join('') +
      '<label class="check-label"><input type="checkbox" name="consent" ' + (value.consent?'checked':'') + ' required>' + esc(t('consent')) + '</label></div>';
  }
  function contactValid(v) {
    return v.name.trim().length>=2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) &&
      /^[+\d][\d ()-]{6,24}$/.test(v.phone.trim()) && v.consent;
  }
  function readContact(form) {
    const f=new FormData(form);
    return {name:String(f.get('name')||'').trim(),email:String(f.get('email')||'').trim(),phone:String(f.get('phone')||'').trim(),consent:f.has('consent')};
  }
  function save(kind, record) {
    const key='drive-prague-'+kind;
    const stored=JSON.parse(localStorage.getItem(key)||'[]');
    if(!Array.isArray(stored))throw Error('Storage unavailable');
    const id=window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
    stored.push(Object.assign({},record,{id,status:'pending',createdAt:new Date().toISOString()}));
    localStorage.setItem(key,JSON.stringify(stored));
    return id;
  }
  function makeBooking() {
    return {
      car:D.cars.some(c=>c.slug===query.get('car'))?query.get('car'):D.cars[0].slug,
      start:query.get('start')||'',end:query.get('end')||'',pickup:'station',dropoff:'station',
      extras:[],contact:{name:'',email:'',phone:'',consent:false},step:0,error:'',id:''
    };
  }
  function getQuote() {
    const b=booking,c=D.cars.find(x=>x.slug===b.car),n=days(b.start,b.end);
    const base=n*c.price, services=n*b.extras.reduce((s,k)=>s+(D.extraPrices[k]||0),0);
    const delivery=(b.pickup==='airport'?25:0)+(b.dropoff==='airport'?25:0);
    return {days:n,base,services,delivery,total:base+services+delivery};
  }
  function quotePanel() {
    const b=booking,q=getQuote(),c=D.cars.find(x=>x.slug===b.car);
    return '<h2>' + esc(t('summary')) + '</h2><p class="quote-car">' + esc(c.name) + '</p>' +
      specRows([['days',q.days||'—'],['rental','€'+q.base],['extras','€'+q.services],['delivery','€'+q.delivery]]) +
      '<div class="quote-total"><strong>' + esc(t('total')) + '</strong><strong>€' + (q.days?q.total:0) + '</strong></div>' +
      '<p class="notice">' + esc(t('demoNotice').replace(
        ['на сервере приложения','на сервері застосунку','on the application server','na serveru aplikace'][D.languages.indexOf(lang)],
        ['в этом браузере','у цьому браузері','in this browser','v tomto prohlížeči'][D.languages.indexOf(lang)])) + '</p>';
  }
  function localNotice() {
    return t('demoNotice').replace(
      ['на сервере приложения','на сервері застосунку','on the application server','na serveru aplikace'][D.languages.indexOf(lang)],
      ['в этом браузере','у цьому браузері','in this browser','v tomto prohlížeči'][D.languages.indexOf(lang)]);
  }
  function bookingPage() {
    const b=booking;
    if(b.id)return '<main class="wrap page-space"><div class="success-panel" role="status">' + icon('check',36) +
      '<h1>' + esc(t('success')) + '</h1><p>' + esc(
        ['Статус — ожидает рассмотрения в этом браузере. Реальная бронь не подтверждена.',
         'Статус — очікує розгляду в цьому браузері. Реальне бронювання не підтверджено.',
         'Status — pending in this browser. A real reservation has not been confirmed.',
         'Stav — čeká na zpracování v tomto prohlížeči. Skutečná rezervace nebyla potvrzena.'][D.languages.indexOf(lang)]) +
      '</p><p>' + esc(t('reference')) + ' · <strong>' + esc(b.id) + '</strong></p>' +
      link('catalog',t('navCatalog'),'button dark','arrow') + '</div></main>';
    let content='';
    if(b.step===0) {
      content='<div class="form-stack">' +
        selectField('vehicle','car',D.cars.map(c=>[c.slug,c.name+' · €'+c.price]),b.car) +
        '<h3>' + esc(t('dates')) + '</h3><div class="field-pair">' +
        dateField('pickup','start',b.start,today()) + dateField('returnDate','end',b.end,b.start?nextDay(b.start):nextDay(today())) + '</div>' +
        '<div class="field-pair">' + selectField('pickupPlace','pickup',D.locations.map(k=>[k,t(k)]),b.pickup) +
        selectField('dropoffPlace','dropoff',D.locations.map(k=>[k,t(k)]),b.dropoff) + '</div>' +
        '<h3>' + esc(t('extras')) + '</h3>' + D.extras.map(k=>'<label class="check-label extra"><input type="checkbox" name="extras" value="' + k +
          '" ' + (b.extras.includes(k)?'checked':'') + '><span>' + esc(t(k)) + '</span><small>€' + D.extraPrices[k] + ' / ' + esc(t('perDay')) + '</small></label>').join('') + '</div>';
    } else if(b.step===1) content=contactFields(b.contact);
    else content='<div class="review"><h3>' + esc(t('contactData')) + '</h3><p>' + esc(b.contact.name) + '</p><p>' +
      esc(b.contact.email) + '</p><p>' + esc(b.contact.phone) + '</p><h3>' + esc(t('dates')) + '</h3><p>' +
      esc(b.start) + ' — ' + esc(b.end) + '</p><p>' + esc(t('pickupPlace')) + ' · ' + esc(t(b.pickup)) + '</p><p>' +
      esc(t('dropoffPlace')) + ' · ' + esc(t(b.dropoff)) + '</p></div>';
    return '<main class="wrap page-space">' + heading(t('bookingTitle'),'DRIVE PRAGUE',t('bookingIntro')) +
      '<div class="booking-grid"><form class="form-panel" id="booking-form" novalidate><div class="steps">' +
      ['vehicle','contactData','summary'].map((k,i)=>'<span class="' + (i<=b.step?'current':'') + '"><b>' + (i+1) + '</b>' + esc(t(k)) + '</span>').join('') +
      '</div>' + content + '<p id="booking-error" class="form-error" role="alert" ' + (b.error?'':'hidden') + '>' + esc(b.error) + '</p>' +
      '<div class="form-actions flex justify-end gap-2.5">' + (b.step>0?'<button type="button" class="button secondary" data-action="back">' + esc(t('back')) + '</button>':'') +
      '<button class="button dark" type="submit">' + esc(t(b.step<2?'next':'submit')) + ' ' + icon('arrow') + '</button></div></form>' +
      '<aside class="detail-panel quote-panel" id="quote-panel">' + quotePanel() + '</aside></div></main>';
  }
  function contactPage() {
    return '<main class="wrap page-space">' + heading(t('contacts'),'DRIVE PRAGUE',t('contactIntro')) +
      '<div class="booking-grid"><form id="contact-form" class="form-panel form-stack" novalidate>' +
      contactFields({name:'',email:'',phone:'',consent:false}) +
      '<label>' + esc(t('message')) + '<textarea name="message" required minlength="10" maxlength="3000" rows="5"></textarea></label>' +
      '<p class="notice">' + esc(localNotice()) + '</p><p id="contact-status" role="status" hidden></p>' +
      '<button class="button dark">' + esc(t('sendMessage')) + ' ' + icon('arrow') + '</button></form>' +
      '<aside class="detail-panel"><h2>' + esc(t('locations')) + '</h2>' + D.locations.map(k=>
        '<p class="benefit">' + icon('pin') + esc(t(k)) + '</p>').join('') + link('terms',t('terms'),'inline-link','arrow') + '</aside></div></main>';
  }
  function termsPage() {
    return '<main class="wrap page-space narrow-page">' + heading(t('terms'),'DRIVE PRAGUE',t('termsIntro')) +
      '<div class="article-list">' + [1,2,3,4].map(i=>'<section><span class="article-index">0' + i + '</span><div><h2>' +
        esc(t('term'+i)) + '</h2><p>' + esc(t('term'+i+'Text')) + '</p></div></section>').join('') + '</div>' +
      link('booking',t('book'),'button dark','arrow') + '</main>';
  }
  function aboutPage() {
    return '<main class="wrap page-space">' + heading(t('companyTitle'),t('companyLabel'),t('companyText')) +
      '<div class="about-grid"><div class="about-photo"><img class="fill-img" src="img/prague.webp" alt="' + esc(t('cityLabel')) + '"></div>' +
      '<div class="about-content"><h2>' + esc(t('benefits')) + '</h2>' + ['benefit1','benefit2','benefit3'].map(k=>
        '<p class="benefit">' + icon('check') + esc(t(k)) + '</p>').join('') + link('catalog',t('choose'),'button dark','arrow') + '</div></div>' +
      '<div class="class-section-inner">' + heading(t('classes')) + classCards() + '</div></main>';
  }
  function creditsPage() {
    return '<main class="wrap page-space narrow-page">' + heading(t('credits'),'DRIVE PRAGUE',t('photoNote')) +
      '<div class="credit-list">' + Object.entries(D.credits).map(([key,item])=>{
        const car=D.cars.find(c=>c.image===Number(key.split('-')[0]));
        return '<div><strong>' + esc(key==='hero'?'Porsche Panamera':car?car.name:'') + (key==='hero'?'':' · '+(key.endsWith('front')?'01':'02')) +
          '</strong><a href="' + esc(item.link) + '" target="_blank" rel="noreferrer">' + esc(item.user) + ' · Unsplash</a></div>';
      }).join('') + '<div><strong>Prague · 01</strong><a href="https://commons.wikimedia.org/wiki/File:Porsche_911_SC_Targa_Praha_5_Rok_2025_A.jpg" target="_blank" rel="noreferrer">Mojmir Churavy · CC0</a></div></div>' +
      '<p class="notice"><a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0</a></p></main>';
  }
  function render() {
    document.documentElement.lang=lang==='ua'?'uk':lang==='cz'?'cs':lang;
    let page;
    if(!route[0])page=home();
    else if(route[0]==='catalog'||route[0]==='class')page=catalog();
    else if(route[0]==='cars' && D.cars.some(c=>c.slug===route[1]))page=detail(D.cars.find(c=>c.slug===route[1]));
    else if(route[0]==='booking')page=bookingPage();
    else if(route[0]==='contacts')page=contactPage();
    else if(route[0]==='terms')page=termsPage();
    else if(route[0]==='about')page=aboutPage();
    else if(route[0]==='credits')page=creditsPage();
    else page='<main class="wrap page-space"><p>' + esc(t('pageError')) + '</p>' + link('',t('home'),'button dark','arrow') + '</main>';
    root.innerHTML=header()+page+footer();
    if(route[0]==='catalog'||route[0]==='class')updateResults();
  }
  function readRoute() {
    const raw=location.hash.replace(/^#\/?/,'');
    const parts=raw.split('?');
    const segments=parts[0].split('/').filter(Boolean);
    const newLang=D.languages.includes(segments[0])?segments.shift():'ru';
    const newQuery=new URLSearchParams(parts.slice(1).join('?'));
    const key=segments.join('/')+'?'+newQuery.toString();
    const changed=key!==routeKey;
    lang=newLang;route=segments;query=newQuery;menuOpen=false;
    if(changed||!routeKey) {
      gallery=0;filters={category:route[0]==='class'&&D.categories.includes(route[1])?route[1]:''};
      booking=route[0]==='booking'?makeBooking():null;
      routeKey=key;
      window.scrollTo(0,0);
    }
    if(route[0]==='booking'&&!booking)booking=makeBooking();
    render();
  }
  function syncBooking(form) {
    if(!booking)return;
    const f=new FormData(form);
    if(booking.step===0) {
      ['car','start','end','pickup','dropoff'].forEach(k=>{booking[k]=String(f.get(k)||'');});
      booking.extras=f.getAll('extras').map(String).filter(k=>D.extras.includes(k));
    } else if(booking.step===1) booking.contact=readContact(form);
  }
  function showError(id,key) {
    const el=document.getElementById(id);
    if(el){el.textContent=t(key);el.hidden=false;el.className='form-error';}
  }
  root.addEventListener('click',function(e) {
    const action=e.target.closest('[data-action]');
    if(action) {
      const type=action.dataset.action;
      if(type==='menu') {
        menuOpen=!menuOpen;
        const nav=root.querySelector('.mobile-nav');
        nav.hidden=!menuOpen;
        action.setAttribute('aria-expanded',String(menuOpen));
        action.innerHTML=icon(menuOpen?'close':'menu',22);
      } else if(type==='reset') {
        filters={category:route[0]==='class'&&D.categories.includes(route[1])?route[1]:''};
        const category=root.querySelector('[data-filter="category"]');
        if(category)category.value=filters.category;
        root.querySelectorAll('[data-filter]').forEach(el=>{if(el.dataset.filter!=='category')el.value='';});
        updateResults();
      } else if(type==='gallery') {
        gallery=Number(action.dataset.index);
        const car=D.cars.find(c=>c.slug===route[1]);
        const image=document.getElementById('gallery-image');
        if(car&&image) {
          image.src='img/'+car.image+'-'+(gallery?'rear':'front')+'.webp';
          root.querySelectorAll('.gallery-prev,.gallery-next').forEach(el=>el.dataset.index=String(1-gallery));
          root.querySelectorAll('.thumbs button').forEach((el,i)=>el.classList.toggle('selected',i===gallery));
        }
      } else if(type==='back'&&booking) {
        booking.step=Math.max(0,booking.step-1);booking.error='';render();
      }
    }
    if(e.target.closest('.mobile-nav a'))menuOpen=false;
  });
  root.addEventListener('change',function(e) {
    const el=e.target;
    if(el.id==='language') {
      const current=location.hash.replace(/^#\/?/,'').split('/');
      if(D.languages.includes(current[0]))current[0]=el.value;
      else current.unshift(el.value);
      location.hash='/'+current.join('/');
      return;
    }
    if(el.dataset.filter) {
      if(el.dataset.filter==='category'&&route[0]==='class'&&el.value!==route[1]) {
        location.hash=url(el.value?'class/'+el.value:'catalog');return;
      }
      filters[el.dataset.filter]=el.value;updateResults();
    }
  });
  root.addEventListener('input',function(e) {
    const el=e.target;
    if(el.dataset.filter==='max') {filters.max=el.value;updateResults();}
    const form=el.closest('form');
    if(form&&(form.id==='quick-form'||form.id==='booking-form')) {
      const start=form.elements.namedItem('start'),end=form.elements.namedItem('end');
      if(start&&end&&el===start) {
        end.min=start.value?nextDay(start.value):nextDay(today());
        if(end.value&&end.value<=start.value)end.value='';
      }
    }
    if(form&&form.id==='booking-form') {
      syncBooking(form);
      const panel=document.getElementById('quote-panel');
      if(panel)panel.innerHTML=quotePanel();
    }
  });
  root.addEventListener('submit',function(e) {
    const form=e.target;
    e.preventDefault();
    if(form.id==='quick-form') {
      const f=new FormData(form),start=String(f.get('start')||''),end=String(f.get('end')||'');
      if(!dateValid(start,end)){showError('quick-error','dateError');return;}
      location.hash=url('catalog',{start,end});return;
    }
    if(form.id==='booking-form'&&booking) {
      syncBooking(form);const b=booking;
      if(b.step===0&&!dateValid(b.start,b.end)){showError('booking-error','dateError');return;}
      if(b.step===1&&!contactValid(b.contact)){showError('booking-error','fieldError');return;}
      b.error='';
      if(b.step<2) {b.step++;render();return;}
      if(!dateValid(b.start,b.end)||!contactValid(b.contact)){showError('booking-error','fieldError');return;}
      try {
        b.id=save('bookings',{car:b.car,start:b.start,end:b.end,pickup:b.pickup,dropoff:b.dropoff,
          extras:b.extras,contact:b.contact,price:getQuote(),currency:'EUR'});
        render();window.scrollTo(0,0);
      } catch(err) {showError('booking-error','serverError');}
      return;
    }
    if(form.id==='contact-form') {
      const contact=readContact(form),message=String(new FormData(form).get('message')||'').trim();
      if(!contactValid(contact)||message.length<10){showError('contact-status','fieldError');return;}
      try {
        save('messages',{contact,message});
        form.reset();
        const status=document.getElementById('contact-status');
        status.hidden=false;status.className='form-success';status.textContent=t('messageSaved');
      } catch(err){showError('contact-status','serverError');}
    }
  });
  let ticking=false;
  window.addEventListener('scroll',function() {
    if(ticking||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    ticking=true;
    requestAnimationFrame(function(){
      const hero=document.querySelector('.hero-image');
      if(hero&&window.scrollY<700)hero.style.transform='translateY('+Math.min(window.scrollY*.18,100)+'px)';
      ticking=false;
    });
  },{passive:true});
  window.addEventListener('hashchange',readRoute);
  readRoute();
})();
