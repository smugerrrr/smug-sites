const memoryStore=new Map();
const offlineStorage={
 get(key){try{return localStorage.getItem(key)??memoryStore.get(key)??null;}catch{return memoryStore.get(key)??null;}},
 set(key,value){try{localStorage.setItem(key,value);return true;}catch{memoryStore.set(key,value);return false;}}
};
function currentPath(){return (location.hash.slice(1).split('?')[0]||'/').replace(/\/$/,'')||'/';}
function routeSearch(){const q=location.hash.indexOf('?');return q<0?'':location.hash.slice(q);}
function readOfflineBookings(){try{return JSON.parse(offlineStorage.get('ba-offline-bookings')||'[]');}catch{return [];}}
function offlineSlots(date,id){
 const service=services.find(s=>s.id===id);
 if(!service||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<today()||date>maxDate()) return [];
 const now=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kyiv',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
 const minute=Number(now.hour)*60+Number(now.minute);
 const busy=readOfflineBookings().filter(b=>b.date===date),result=[];
 for(let m=540;m+service.duration<=1140;m+=30){
  if(date===today()&&m<=minute)continue;
  if(busy.some(b=>m<b.start+b.duration&&m+service.duration>b.start))continue;
  result.push(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));
 }
 return result;
}
