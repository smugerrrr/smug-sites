// ФОТО И ОБЛОЖКИ: впишите сюда data:-URI (или URL на своём хостинге)
const IMG={g1:'',g2:'',g3:'',g4:'',g5:'',hero:'',standard:'',premium:'',vip:'',cs2:'',dota:'',beam:'',cp:'',gta:'',fh6:''};
const CHAIR='img/chair.jpg',KEYS='img/keys.jpg',HALL='img/hall.jpg';
Object.assign(IMG,{hero:HALL,standard:HALL,premium:CHAIR,vip:KEYS,g1:HALL,g3:CHAIR,g5:KEYS});
let L=1;try{L=+(localStorage.lang??1)}catch(e){}
const $=s=>document.querySelector(s),t=(r,u,e)=>[r,u,e][L];
const SC={g1:3,g2:6,g3:2,g4:4,g5:5,standard:5,premium:3,vip:2};
const fb=k=>'img/illustrations/'+k+'.svg';
const ph=(k,label,c='')=>SC[k]?`<div class="ph ${c}"><img src="${IMG[k]||fb(k)}" alt="${label}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=fb('${k}')">${IMG[k]?'':`<small>${t('Иллюстрация вместо фото','Ілюстрація замість фото','Illustration, not a photo')}</small>`}</div>`:`<div class="ph ${c}">${IMG[k]?`<img src="${IMG[k]}" alt="${label}">`:`<span>${label}<br><small>${t('место для фото','місце для фото','photo slot')}</small></span>`}</div>`;
const PAGES=['home','zones','games','specs','prices','booking','contacts'];
const names=()=>[t('Главная','Головна','Home'),t('Игровые зоны','Ігрові зони','Zones'),t('Игры','Ігри','Games'),t('Характеристики ПК','Характеристики ПК','PC specs'),t('Тарифы','Тарифи','Prices'),t('Бронирование','Бронювання','Booking'),t('Контакты','Контакти','Contacts')];
const Z={standard:['Standard',80,12],premium:['Premium',120,8],vip:['VIP',160,4]};
const zdesc=k=>({standard:t('Общий зал для игры с друзьями и ежедневных каток.','Загальна зала для гри з друзями та щоденних каток.','Main hall for daily matches with friends.'),premium:t('Больше пространства между местами, тише и удобнее для турнирной игры.','Більше простору між місцями, тихіше й зручніше для турнірної гри.','More space and less noise for competitive play.'),vip:t('Отдельная комната на 4 места для команды.','Окрема кімната на 4 місця для команди.','A private 4-seat room for your team.')}[k]);
const book=()=>`<a class="btn p" href="#booking">${t('Забронировать место','Забронювати місце','Book a seat')}</a>`;
const gear={standard:'RTX 4070 SUPER, 27" 165Hz',premium:'RTX 4080 SUPER, 27" 240Hz',vip:'RTX 4080 SUPER, 32" 240Hz'};
const zones=()=>`<div class="grid">${Object.entries(Z).map(([k,z])=>`<article class="card zone">${ph(k,z[0])}<h3>${z[0]}</h3>${k=='vip'?`<small class="tag">${t('Фото оснащения, не VIP-комнаты','Фото обладнання, не VIP-кімнати','Equipment photo, not the VIP room')}</small>`:''}<p>${zdesc(k)}</p><p>${gear[k]}<br><small>${t('демо-характеристики','демо-характеристики','demo specs')}, ${z[2]} ${t('мест','місць','seats')}</small></p><div class="num">${z[1]} ₴ <small>/ ${t('час','год','hour')}</small></div><button class="p" data-zone="${k}">${t('Забронировать','Забронювати','Book')}</button></article>`).join('')}</div>`;
const cap=()=>[t('Общий вид клуба','Загальний вигляд клубу','Club overview'),t('Ряды игровых компьютеров','Ряди ігрових комп’ютерів','Rows of gaming PCs'),t('Кресла и мониторы','Крісла та монітори','Chairs and monitors'),t('Атмосферное освещение','Атмосферне освітлення','Ambient lighting'),t('Места с RGB-подсветкой','Місця з RGB-підсвіткою','RGB-lit stations')];
const gallery=()=>`<h2>${t('Интерьер клуба','Інтер’єр клубу','Inside the arena')}</h2><div class="gal">${cap().map((c,i)=>!IMG['g'+(i+1)]?'':`<button data-shot="${i}" aria-label="${c}">${ph('g'+(i+1),c)}<span>${c}</span></button>`).join('')}</div>`;
let shot=0;
const show=(i,step=1)=>{shot=(i+5)%5;while(!IMG['g'+(shot+1)])shot=(shot+step+5)%5;const d=$('#lb');d.innerHTML=ph('g'+(shot+1),cap()[shot])+`<p>${cap()[shot]}</p><button data-go="-1" aria-label="${t('Назад','Назад','Previous')}">‹</button> <button data-go="1" aria-label="${t('Вперёд','Вперед','Next')}">›</button> <button data-go="0">${t('Закрыть','Закрити','Close')}</button>`;if(!d.open)d.showModal()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-shot],[data-go]');if(!b)return;if(b.dataset.shot)show(+b.dataset.shot);else if(+b.dataset.go)show(shot+ +b.dataset.go,+b.dataset.go);else $('#lb').close()});
document.addEventListener('keydown',e=>{if($('#lb').open&&e.key.startsWith('Arrow'))show(shot+(e.key=='ArrowLeft'?-1:1),e.key=='ArrowLeft'?-1:1)});
let genre='all';
const G=[['Counter-Strike 2','cs2','shooter',0],['Dota 2','dota','moba',0],['BeamNG.drive','beam','sim',0],['Cyberpunk 2077','cp','rpg',0],['GTA VI','gta','action',1],['Forza Horizon 6','fh6','racing',2]];
const GN={all:()=>t('Все','Усі','All'),shooter:()=>t('Шутер','Шутер','Shooter'),moba:()=>'MOBA',sim:()=>t('Симулятор','Симулятор','Simulator'),rpg:()=>'RPG',action:()=>t('Экшен','Екшен','Action'),racing:()=>t('Гонки','Перегони','Racing')};
const gd=k=>({cs2:t('Командный тактический шутер 5 на 5.','Командний тактичний шутер 5 на 5.','Tactical 5v5 team shooter.'),dota:t('Две команды, герои и битва за вражескую крепость.','Дві команди, герої та битва за ворожу фортецю.','Two teams of heroes fight for the enemy Ancient.'),beam:t('Реалистичная физика машин и аварий.','Реалістична фізика машин і аварій.','Realistic vehicle and crash physics.'),cp:t('Сюжетная RPG в открытом мире Найт-Сити.','Сюжетна RPG у відкритому світі Найт-Сіті.','Story RPG set in the open world of Night City.'),gta:t('Открытый мир Леониды. Вышла на консолях, версия для ПК официально не анонсирована.','Відкритий світ Леоніди. Вийшла на консолях, версію для ПК офіційно не анонсовано.','Open-world Leonida. Out on consoles; no official PC version announced.'),fh6:t('Гоночный фестиваль в открытой Японии. Игра вышла, наличие в клубе не подтверждено.','Гоночний фестиваль у відкритій Японії. Гра вийшла, наявність у клубі не підтверджена.','Racing festival in open-world Japan. Released; club availability not confirmed.')}[k]);

const specs=[['CPU','AMD Ryzen 7 7800X3D',t('8 ядер, 16 потоков','8 ядер, 16 потоків','8 cores, 16 threads'),90],['GPU','NVIDIA GeForce RTX 4080 SUPER','16 GB GDDR6X',92],['RAM','32 GB DDR5','',75],['SSD','2 TB NVMe','',80],['Monitor','27" 240Hz',t('кадр каждые 4,2 мс','кадр кожні 4,2 мс','a frame every 4.2 ms'),100],['Keyboard','Mechanical Gaming Keyboard',''],['Mouse','Logitech G Pro',''],['Headset','HyperX Cloud III','']];

const B={zone:'standard',seat:0,date:'',time:18,dur:2,night:false,name:'',phone:'',msg:''};
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
B.date=iso(new Date(Date.now()+864e5));
let mine=[];try{mine=JSON.parse(localStorage.bk)||[]}catch(e){}
const span=()=>{const s=Date.parse(B.date+'T00:00')+(B.night?22:B.time)*36e5;return[s,s+(B.night?10:B.dur)*36e5]};
const busy=n=>{const[s,e]=span();let h=0;for(const c of B.date+B.zone+n+(B.night?22:B.time))h=(h*31+c.charCodeAt(0))%997;return h%10<3||mine.some(b=>b.z==B.zone&&b.n==n&&b.s<e&&s<b.e)};
const price=()=>B.night?450:Z[B.zone][1]*B.dur;
const opt=(a,v,f)=>a.map(x=>`<option value="${x}" ${x==v?'selected':''}>${f(x)}</option>`).join('');
function booking(){
if(B.night&&B.zone=='vip')B.zone='standard';
if(B.seat&&busy(B.seat))B.seat=0;
const z=Z[B.zone];
return `<h2>${names()[5]}</h2><p>${t('Демо-режим: занятость мест условная, заявка сохраняется только в этом браузере и не отправляется в клуб.','Демо-режим: зайнятість місць умовна, заявка зберігається лише в цьому браузері й не надсилається до клубу.','Demo mode: seat availability is simulated; bookings stay in this browser and are not sent to the club.')}</p>
<div class="row">${Object.keys(Z).map(k=>`<button data-zone="${k}" class="${B.zone==k?'on':''}" ${B.night&&k=='vip'?'disabled':''}>${Z[k][0]}</button>`).join('')}</div>
<div class="book"><div class="map"><div class="screen">${t('Вход и администратор','Вхід та адміністратор','Entrance and front desk')}</div><div class="seats">${Array.from({length:z[2]},(_,i)=>i+1).map(n=>`<button data-seat="${n}" class="${B.seat==n?'on':''}" ${busy(n)?'disabled':''} aria-label="PC ${n}${busy(n)?t(', занято',', зайнято',', taken'):''}">PC ${n}</button>`).join('')}</div><p>${t('Салатовый: ваш выбор. Пунктир: занято. Остальные свободны.','Салатовий: ваш вибір. Пунктир: зайнято. Решта вільні.','Green: your pick. Dashed: taken. Others are free.')}</p></div>
<div><label><span>${t('Тариф','Тариф','Rate')}</span><select id="night">${opt([0,1],+B.night,x=>x?'Night Session 22:00–08:00':t('Почасовой','Погодинний','Hourly'))}</select></label>
<label>${t('Дата','Дата','Date')}<input id="date" type="date" min="${iso(new Date())}" value="${B.date}"></label>
${B.night?'':`<label>${t('Время начала','Час початку','Start time')}<select id="time">${opt([...Array(24).keys()],B.time,x=>x+':00')}</select></label><label>${t('Продолжительность','Тривалість','Duration')}<select id="dur">${opt([1,2,3,4,5,6],B.dur,x=>x+' '+t('ч','год','h'))}</select></label>`}
<label>${t('Имя','Ім’я','Name')}<input id="name" autocomplete="name"></label><label>${t('Телефон','Телефон','Phone')}<input id="phone" type="tel" autocomplete="tel" placeholder="+380"></label>
<p>${z[0]}, ${B.seat?'PC '+B.seat:t('место не выбрано','місце не обрано','no seat selected')}</p><div class="num">${price()} ₴</div><button class="p" id="ok">${t('Подтвердить бронирование','Підтвердити бронювання','Confirm booking')}</button><p id="msg" role="status" class="tag">${B.msg?B.msg():''}</p></div></div>`}

const V={
home:()=>`<div class="hero"><div><p class="logo">LEVEL <b>UP</b> ARENA</p><h1>YOUR GAME.<br>YOUR RULES.</h1><p>${t('Премиальный компьютерный клуб: мощные ПК, мониторы 240 Гц и место, где команда играет на полную.','Преміальний комп’ютерний клуб: потужні ПК, монітори 240 Гц і місце, де команда грає на повну.','A premium gaming club with powerful PCs, 240Hz monitors and room for your team to go all out.')}</p><div class="row">${book()}<a class="btn" href="#specs">${t('Наше оборудование','Наше обладнання','Our hardware')}</a></div></div><div id="pad"></div></div>${ph('hero',t('Игровая зона клуба','Ігрова зона клубу','Club gaming floor'))}${gallery()}<h2>${names()[1]}</h2>${zones()}`,
zones:()=>`<h2>${names()[1]}</h2>${zones()}${gallery()}`,
games:()=>`<h2>${names()[2]}</h2><div class="row">${Object.keys(GN).map(k=>`<button data-genre="${k}" class="${genre==k?'on':''}">${GN[k]()}</button>`).join('')}</div><div class="grid">${G.filter(g=>genre=='all'||g[2]==genre).map(g=>`<article class="card">${ph(g[1],g[0],'cover')}<h3>${g[0]}</h3><p class="tag">${GN[g[2]]()}${g[3]?' | '+t('Ожидается в клубе','Очікується в клубі','Expected at the club'):''}</p><p>${gd(g[1])}</p></article>`).join('')}</div>`,
specs:()=>`<h2>${names()[3]}</h2><p>${t('Демонстрационные данные: замените на реальную конфигурацию клуба. Шкалы иллюстративные, это не замеры.','Демонстраційні дані: замініть на реальну конфігурацію клубу. Шкали ілюстративні, це не заміри.','Demo data: replace with the club’s real hardware. Bars are illustrative, not benchmarks.')}</p><div class="grid">${specs.map(s=>`<article class="card"><span class="tag">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p>${s[3]?`<div class="bar"><i style="width:${s[3]}%"></i></div>`:''}</article>`).join('')}</div>`,
prices:()=>`<h2>${names()[4]}</h2><div class="grid">${[['Standard',80,0,'Standard',t('круглосуточно','цілодобово','24/7')],['Premium',120,0,'Premium',t('круглосуточно','цілодобово','24/7')],['VIP',160,0,'VIP',t('круглосуточно','цілодобово','24/7')],['Night Session',450,1,'Standard, Premium','22:00–08:00']].map(p=>`<article class="card"><h3>${p[0]}</h3><div class="num">${p[1]} ₴</div><p>${p[2]?t('за ночь, 1 место','за ніч, 1 місце','per night, 1 seat'):t('за час, 1 место','за годину, 1 місце','per hour, 1 seat')}</p><p>${t('Зоны','Зони','Zones')}: ${p[3]}<br>${t('Время','Час','Time')}: ${p[4]}</p></article>`).join('')}</div><div class="row">${book()}</div>`,
booking,
contacts:()=>`<h2>${names()[6]}</h2><div class="card"><p>${t('Демонстрационные контакты, замените на настоящие.','Демонстраційні контакти, замініть на справжні.','Placeholder contacts, replace with real ones.')}</p><p>${t('Адрес: ул. Примерная, 1, Киев','Адреса: вул. Прикладна, 1, Київ','Address: 1 Example St, Kyiv')}<br>${t('Телефон','Телефон','Phone')}: +380 00 000 00 00<br>Email: hello@example.com<br>${t('Открыто круглосуточно','Відчинено цілодобово','Open 24/7')}</p>${book()}</div>`};

let stop=()=>{};
function gamepad(){
const el=$('#pad');if(!el)return;
const flat=()=>el.innerHTML='<svg viewBox="0 0 300 200" role="img" aria-label="Gamepad"><path d="M70 45h160c40 0 65 100 45 125-18 20-40-25-65-35H90c-25 10-47 55-65 35C5 145 30 45 70 45z" fill="#eee" stroke="#B7FF35" stroke-width="3"/><g fill="#111"><circle cx="100" cy="95" r="17"/><circle cx="180" cy="115" r="17"/><path d="M119 75h12v-12h10v12h12v10h-12v12h-10V85h-12z"/><circle cx="220" cy="70" r="7"/><circle cx="220" cy="104" r="7"/><circle cx="203" cy="87" r="7"/><circle cx="237" cy="87" r="7"/></g></svg>';
if(!window.THREE||(navigator.hardwareConcurrency||4)<4||matchMedia('(prefers-reduced-motion:reduce)').matches)return flat();
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return flat()}
const T=THREE,sc=new T.Scene,cam=new T.PerspectiveCamera(32,el.clientWidth/el.clientHeight,.1,100),p=new T.Group,spin=new T.Group;
R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(el.clientWidth,el.clientHeight);R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;el.append(R.domElement);cam.position.z=14;sc.add(spin);spin.add(p);
const mat=(c,r=.55,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const white=mat(0xd9dadd,.5),black=mat(0x08080a,.4,.15),rubber=mat(0x050505,.85),gloss=mat(0xbfc3c8,.12,.25),green=new T.MeshStandardMaterial({color:0xB7FF35,emissive:0xB7FF35,emissiveIntensity:.8});
const add=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
// контур: начальная точка и кривые Безье; mir отражает по X
const shape=(a,c,mir=1)=>{const s=new T.Shape;s.moveTo(a[0]*mir,a[1]);for(const q of c)s.bezierCurveTo(q[0]*mir,q[1],q[2]*mir,q[3],q[4]*mir,q[5]);return s};
const slab=(s,depth,bev,m,z,x=0,y=0)=>add(new T.ExtrudeGeometry(s,{depth,bevelSize:bev,bevelThickness:bev,bevelSegments:8,curveSegments:40}),m,x,y,z);
// гладкий корпус: сетка по контуру, края скруглены, перед и зад сшиты в одну поверхность
const O=shape([0,1.45],[[.9,1.45,1.5,1.55,2.15,1.6],[2.9,1.65,3.25,1.2,3.45,.45],[3.75,-.6,4.05,-1.9,3.85,-2.55],[3.65,-3.15,2.95,-3.1,2.65,-2.55],[2.25,-1.8,2,-1.15,1.4,-1.05],[.7,-.95,-.7,-.95,-1.4,-1.05],[-2,-1.15,-2.25,-1.8,-2.65,-2.55],[-2.95,-3.1,-3.65,-3.15,-3.85,-2.55],[-4.05,-1.9,-3.75,-.6,-3.45,.45],[-3.25,1.2,-2.9,1.65,-2.15,1.6],[-1.5,1.55,-.9,1.45,0,1.45]]).getPoints(32);
const B2=shape([0,.05],[[.9,.05,1.5,.05,1.9,-.05],[2.5,-.2,2.45,-1.1,1.85,-1.25],[1,-.85,-1,-.85,-1.85,-1.25],[-2.45,-1.1,-2.5,-.2,-1.9,-.05],[-1.5,.05,-.9,.05,0,.05]]).getPoints(32);
const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a.y>y!=b.y>y&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c}return c};
const near=(x,y)=>{let d=1e9,px=x,py=y;for(let i=1;i<O.length;i++){const a=O[i-1],b=O[i],dx=b.x-a.x,dy=b.y-a.y,u=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1))),qx=a.x+u*dx,qy=a.y+u*dy,q=Math.hypot(x-qx,y-qy);if(q<d){d=q;px=qx;py=qy}}return[d,px,py]};
const st=.045,NX=Math.ceil(8.4/st),NY=Math.ceil(5/st),P=[],C=[],I=[],N=[],cw=new T.Color(0xd9dadd),cb=new T.Color(0x0b0b0e);
const vert=(x,y,z,c)=>{P.push(x,y,z);C.push(c.r,c.g,c.b);return P.length/3-1};
for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){let x=-4.2+i*st,y=-3.2+j*st;const inn=inside(O,x,y);let[d,px,py]=near(x,y);
if(!inn&&d>st*1.5){N.push(null);continue}if(!inn||d<st*.4){x=px;y=py;d=0}
const u=Math.max(0,Math.min(1,(Math.abs(x)-1.4)/.9)),g=u*u*(3-2*u)*Math.max(0,-y),e=Math.min(d/.55,1),h=.58*Math.sqrt(1-(1-e)*(1-e))*(1+g*.2),o=-g*.2;
const a=vert(x,y,o+h,inside(B2,x,y)?cb:cw);N.push([a,d?vert(x,y,o-h,cw):a,x,y])}
for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*(NX+1)+i;for(const tri of[[k,k+1,k+NX+2],[k,k+NX+2,k+NX+1]]){const[a,b,c]=tri.map(n=>N[n]);if(!a||!b||!c||!inside(O,(a[2]+b[2]+c[2])/3,(a[3]+b[3]+c[3])/3))continue;I.push(a[0],b[0],c[0],a[1],c[1],b[1])}}
const G3=new T.BufferGeometry;G3.setAttribute('position',new T.Float32BufferAttribute(P,3));G3.setAttribute('color',new T.Float32BufferAttribute(C,3));G3.setIndex(I);G3.computeVertexNormals();
const shell=mat(0xffffff,.42);shell.vertexColors=true;add(G3,shell);
// окружение для мягких бликов
const env=new T.Scene;env.background=new T.Color(0x333333);
for(const[x,y,z,c]of[[0,8,4,0xffffff],[-8,1,3,0xaaaaaa],[8,0,-3,0xB7FF35]]){const q=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshBasicMaterial({color:c}));q.position.set(x,y,z);q.lookAt(0,0,0);env.add(q)}
const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(env,.04).texture;pm.dispose();
// тачпад и световые полосы
slab(shape([0,1.5],[[.6,1.5,1.1,1.55,1.35,1.45],[1.35,.9,1.2,.35,.95,.25],[.5,.15,-.5,.15,-.95,.25],[-1.2,.35,-1.35,.9,-1.35,1.45],[-1.1,1.55,-.6,1.5,0,1.5]]),.08,.08,white,.48,0,-.2);
for(const m of[1,-1])add(new T.TubeGeometry(new T.CatmullRomCurve3([[1.5,1.43],[1.45,.85],[1.28,.35],[1.03,.16]].map(a=>new T.Vector3(a[0]*m,a[1]-.2,.63))),24,.035,8),green);
const cyl=(r,r2,h,m,x,y,z)=>{const o=add(new T.CylinderGeometry(r,r2,h,48),m,x,y,z);o.rotation.x=Math.PI/2;return o};
for(const x of[-1.25,1.25]){cyl(.62,.68,.12,black,x,-.48,.68);cyl(.3,.34,.4,rubber,x,-.48,.9);cyl(.5,.44,.16,rubber,x,-.48,1.14);add(new T.TorusGeometry(.4,.075,16,48),rubber,x,-.48,1.22)}
// крестовина: четыре отдельных клавиши
for(let i=0;i<4;i++){const s=new T.Shape;s.moveTo(-.16,.52);s.lineTo(.16,.52);s.lineTo(.16,.27);s.lineTo(0,.1);s.lineTo(-.16,.27);slab(s,.08,.045,gloss,.56,-2.35,.55).rotation.z=i*Math.PI/2}
for(const[x,y]of[[0,.44],[0,-.44],[.44,0],[-.44,0]]){cyl(.235,.25,.16,gloss,2.35+x,.55+y,.62);add(new T.TorusGeometry(.2,.018,8,40),black,2.35+x,.55+y,.71)}
for(const x of[-1.65,1.65])add(new T.SphereGeometry(.09,24,16),gloss,x,1.15,.55).scale.set(1,2,.6);
cyl(.13,.13,.08,black,0,-.3,.69);add(new T.BoxGeometry(.28,.07,.06),rubber,0,-.65,.69);
for(let i=-2;i<=2;i++)cyl(.022,.022,.03,rubber,i*.09,.03,.7);
for(const x of[-2.35,2.35]){slab(shape([-.55,0],[[-.4,.25,.4,.25,.55,0],[.5,-.12,.4,-.15,0,-.15],[-.4,-.15,-.5,-.12,-.55,0]]),.3,.07,black,-.1,x,1.78);const tr=add(new T.SphereGeometry(.55,32,24),black,x,1.6,-.55);tr.scale.set(1,.75,.6)}
p.position.y=.4;
const floor=add(new T.PlaneGeometry(20,20),new T.ShadowMaterial({opacity:.5}),0,-3.3,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false;sc.add(floor);
sc.add(new T.HemisphereLight(0xffffff,0x222222,.3));
const key=new T.DirectionalLight(0xffffff,.5);key.position.set(-3,7,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=4;Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6});key.shadow.bias=-.001;sc.add(key);
const rim=[-1,1].map(x=>{const l=new T.DirectionalLight(0xB7FF35,.9);l.position.set(x*6,1,-4);sc.add(l);return l});
let mx=0,my=0,h=0,id;
const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},size=()=>{cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix();R.setSize(el.clientWidth,el.clientHeight);cam.position.z=Math.max(14,15/cam.aspect)};
size();addEventListener('pointermove',move);addEventListener('resize',size);el.onpointerenter=()=>h=1;el.onpointerleave=()=>h=0;
const cv=R.domElement;let rx=0,ry=0,vx=0,vy=0,drag=null,last=-9999;
cv.style.cssText+=';cursor:grab;touch-action:pan-y';cv.title=t('Потяните, чтобы повернуть. Двойной клик: сброс','Потягніть, щоб повернути. Подвійний клік: скидання','Drag to rotate. Double-click to reset');
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];vx=vy=0;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};
cv.onpointermove=e=>{if(!drag)return;vy=(e.clientX-drag[0])*.01;vx=(e.clientY-drag[1])*.01;ry+=vy;rx+=vx;drag=[e.clientX,e.clientY];last=performance.now()};
cv.onpointerup=cv.onpointercancel=()=>{drag=null;cv.style.cursor='grab';last=performance.now()};
cv.ondblclick=()=>{rx=ry=vx=vy=0};
let t0,prev;(function loop(n){id=requestAnimationFrame(loop);n=n||performance.now();t0=t0||n;const a=(n-t0)/1000;
const dt=Math.min((n-(prev||n))/1000,.05);prev=n;if(!drag){ry+=vy;rx+=vx;vy*=.93;vx*=.93;if(n-last>3000)ry+=dt*.35}rx=Math.max(-1.3,Math.min(1.3,rx));spin.rotation.set(rx,ry,0);p.rotation.x+=(-.3+my*.4-p.rotation.x)*.06;p.rotation.z+=(mx*-.25-p.rotation.z)*.06;spin.position.y=Math.sin(a*1.2)*.18;
spin.scale.setScalar(spin.scale.x+((h?1.07:1)-spin.scale.x)*.08);rim.forEach(l=>l.intensity=h?1.4:.9);R.render(sc,cam)})();
stop=()=>{cancelAnimationFrame(id);removeEventListener('pointermove',move);removeEventListener('resize',size);R.dispose();R.forceContextLoss();stop=()=>{}}}

const page=()=>PAGES.includes(location.hash.slice(1))?location.hash.slice(1):'home';
function render(){
stop();const c=page();document.documentElement.lang=['ru','uk','en'][L];
$('#nav').innerHTML=PAGES.map((p,i)=>`<a href="#${p}" class="${p==c?'on':''}">${names()[i]}</a>`).join('');
$('#lang').innerHTML=['RU','UA','EN'].map((x,i)=>`<button data-lang="${i}" class="${i==L?'on':''}">${x}</button>`).join('');
$('#f').textContent='LEVEL UP ARENA, '+t('демо-версия сайта','демоверсія сайту','website demo');
$('#m').innerHTML=V[c]();
if(c=='booking')for(const k of['name','phone'])$('#'+k).value=B[k];
gamepad()}
// перерисовка без анимации и прыжка страницы
const soft=()=>{const y=scrollY,m=$('#m');m.style.animation='none';render();scrollTo(0,y)};
addEventListener('hashchange',()=>{B.msg='';$('#m').style.animation='';render();scrollTo(0,0)});
document.addEventListener('input',e=>{if(e.target.id=='name'||e.target.id=='phone')B[e.target.id]=e.target.value});
document.addEventListener('change',e=>{const{id,value}=e.target;if(!['night','date','time','dur'].includes(id))return;
if(id=='night')B.night=value=='1';else if(id=='date')B.date=value||B.date;else B[id]=+value;B.msg='';soft()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.lang){L=+d.lang;try{localStorage.lang=L}catch(x){}}
else if(d.genre)genre=d.genre;
else if(d.zone){B.zone=d.zone;B.seat=0;B.msg='';if(d.zone=='vip')B.night=false;if(page()!='booking'){location.hash='booking';return}}
else if(d.seat){B.seat=+d.seat;B.msg=''}
else if(b.id=='ok'){
const[s,end]=span();
if(!B.seat)B.msg=()=>t('Выберите свободный компьютер на схеме.','Оберіть вільний комп’ютер на схемі.','Pick a free PC on the map.');
else if(!(s>Date.now()))B.msg=()=>t('Выберите время в будущем.','Оберіть час у майбутньому.','Choose a time in the future.');
else if(B.name.trim().length<2||B.phone.replace(/\D/g,'').length<10)B.msg=()=>t('Укажите имя и телефон (не менее 10 цифр).','Вкажіть ім’я та телефон (щонайменше 10 цифр).','Enter your name and a phone number (10+ digits).');
else{mine.push({z:B.zone,n:B.seat,s,e:end});try{localStorage.bk=JSON.stringify(mine)}catch(x){}
const info=`${Z[B.zone][0]}, PC ${B.seat}, ${B.date} ${B.night?22:B.time}:00, ${price()} ₴`;
B.msg=()=>t('Демо-бронь сохранена: ','Демо-бронь збережено: ','Demo booking saved: ')+info;B.seat=0}}
else return;soft()});
render();
