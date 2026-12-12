const subjects={math:['Toán học','#5346bd','∑'],physics:['Vật lí','#007397','λ'],chemistry:['Hóa học','#08794d','H₂'],english:['Tiếng Anh','#a65408','Aa'],biology:['Sinh học','#08746b','Ψ'],informatics:['Tin học','#803caa','</>']},ids=Object.keys(subjects),lessons=[],questions=[],labs=[],levels=['Nhận biết','Thông hiểu','Vận dụng','Vận dụng cao']
function register(s,L,Q){
 for(let l of L) lessons.push({...l,s,key:s+'-'+l.id})
 for(let q of Q) questions.push({...q,s,key:s+'-'+q.id,lid:s+'-'+q.lesson})
}
function lab(s,id,title,run){labs.push({s,id,title,run,key:s+'-'+id})}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const norm=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
const L=k=>lessons.find(l=>l.key===k),Q=k=>questions.find(q=>q.key===k),$=id=>document.getElementById(id),uniq=a=>[...new Set(a)],pct=(a,b)=>b?Math.round(100*a/b):0
let db={done:{},star:{},mist:{},history:[],stats:{},tier:0},storageOK=true,cleanup,clock
try{Object.assign(db,JSON.parse(localStorage.study11||'{}'))}catch{storageOK=false}
function save(){try{localStorage.study11=JSON.stringify(db)}catch{storageOK=false}}
const btn=(t,fn,c='')=>'<button class="'+c+'" onclick="'+esc(fn)+'">'+esc(t)+'</button>',link=(url,t,c='')=>'<a class="'+c+'" href="#'+esc(url)+'">'+esc(t)+'</a>',opt=(a,v)=>a.map(k=>'<option '+(String(v)===String(k)?'selected':'')+'>'+esc(k)+'</option>').join('')
const nameOf=s=>subjects[s]?.[0]||'Tất cả môn',title=(k,h)=>'<small>'+esc(k)+'</small><h1>'+esc(h)+'</h1>',bar=(a,b)=>'<meter min="0" max="'+(b||1)+'" value="'+a+'"></meter>'
function toggleStar(k){db.star[k]=!db.star[k];save();render(false)}
function star(k){return btn(db.star[k]?'★ Đã lưu':'☆ Lưu','toggleStar('+JSON.stringify(k)+')')}
function subjectNav(s){return '<div class="row tabs">'+ids.map(i=>link(route+'/'+i,nameOf(i),i===s?'sel':'')).join('')+'</div>'}
function remember(k){db.done[k]=!db.done[k];save();render(false)}
function group(list,f){return Map.groupBy(list,f)}
function stats(s){let a=Object.entries(db.stats).filter(([k])=>!s||Q(k)?.s===s);return a.reduce(([n,v],[k,t])=>[n+t.n,v+t.v],[0,0])}
function record(k,ok){let t=db.stats[k]??={n:0,v:0};t.n++;if(ok)t.v++;if(!ok||db.mist[k])db.mist[k]={...db.mist[k],fixed:ok,when:Date.now()};save()}
