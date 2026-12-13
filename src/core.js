const subjects={math:['Toán học','#5346bd','∑'],physics:['Vật lí','#007397','λ'],chemistry:['Hóa học','#08794d','H₂'],english:['Tiếng Anh','#a65408','Aa'],biology:['Sinh học','#08746b','Ψ'],informatics:['Tin học','#803caa','</>']},ids=Object.keys(subjects),lessons=[],questions=[],labs=[],levels=['Nhận biết','Thông hiểu','Vận dụng','Vận dụng cao'],semLabels={0:'Cả năm',1:'Học kì I',2:'Học kì II'}
function register(s,L,Q,defaultSem=1){
 for(let l of L){
  const isAlgo=s==='informatics'&&l.lab==='graph'
  const sem=l.sem??(isAlgo?0:defaultSem)
  lessons.push({...l,s,sem,extra:!!l.extra||isAlgo,key:s+'-'+l.id})
 }
 for(let q of Q){
  const parent=lessons.find(l=>l.key===s+'-'+q.lesson)
  const sem=q.sem??parent?.sem??defaultSem
  questions.push({...q,s,sem,key:s+'-'+q.id,lid:s+'-'+q.lesson})
 }
}
function lab(s,id,title,run,sem=0){
 const existing=labs.findIndex(x=>x.key===s+'-'+id)
 const entry={s,id,title,run,sem,key:s+'-'+id}
 if(existing>=0)labs[existing]=entry;else labs.push(entry)
}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const _unitPair=/^(?:c?m|km|rad|V|kV|N|J|W|mol|g|Mb|s|ms|pixel|N·m²|H₂|Br₂|HNO₃|KOH|NaOH|HA|AgNO₃|Cu\(OH\)₂|C|Hg²⁺|o-|m-|p-|C3|C4|V2|V3|HK1|HK2)\/(?:s|s²|h|m|m²|C|C²|L|A|mol|phút|ô|inch|frame|giây|Ni|FeBr₃|H₂SO₄|C₂H₅OH|H₂O|A⁻|NH₃|OH⁻|N|H⁺|ed|ing|was|has|does)$/i
const _tokCh=/[\dA-Za-zÀ-ỹℰΔα-ωΑ-Ωπλθφℓ′²³⁴ⁿˣᵃ-ᶻ₀-₉.,√\uE000-\uE001]/
function _fracify(s){
 if(!s.includes('/'))return s
 // Mask each COMPLETE <sup>...</sup> and <sub>...</sub> as one atomic placeholder (recursively fracifying its inner content first!)
 const tags=[]
 let t=s.replace(/<(sup|sub)>([\s\S]*?)<\/\1>/g,(_,tag,inner)=>{
  tags.push('<'+tag+'>'+_fracify(inner)+'</'+tag+'>')
  return '\uE000'+(tags.length-1)+'\uE001'
 })
 const unm=x=>x.replace(/\uE000(\d+)\uE001/g,(_,k)=>tags[+k].replace(/<[^>]+>/g,''))
 const isMathSide=x=>{
  const p=unm(x).trim()
  if(!p||p.length>42)return false
  if(/^https?:$/i.test(p))return false
  if(/^[A-Za-zÀ-ỹ]{3,}$/.test(p)&&!/^(?:sin|cos|tan|cot|log|lim|max|min|det|exp)$/i.test(p))return false
  return true
 }
 let out='',cur=0,i=0
 while((i=t.indexOf('/',i))!==-1){
  if(t[i-1]==='/'||t[i+1]==='/'||t[i-1]==='\\'){i++;continue}
  const spL=t[i-1]===' ',spR=t[i+1]===' '
  if(spL!==spR){i++;continue}
  const spaced=spL
  // Scan LEFT operand
  let lEnd=spaced?i-1:i,lStart=lEnd
  if(lStart>cur&&/[′²³⁴ⁿ]/.test(t[lStart-1]))lStart--
  while(lStart>cur&&t[lStart-1]==='\uE001'){let k=t.lastIndexOf('\uE000',lStart-1);if(k>=cur)lStart=k;else break}
  if(lStart>cur&&(t[lStart-1]===')'||t[lStart-1]===']')){
   const close=t[lStart-1],open=close===')'?'(':'['
   let d=0,k=lStart-1
   for(;k>=cur&&lStart-k<48;k--){if(t[k]===close)d++;else if(t[k]===open){d--;if(!d)break}}
   if(!d&&k>=cur){
    lStart=k
    while(lStart>cur&&/[√∛∜A-Za-z₀-₉′\uE000-\uE001]/.test(t[lStart-1]))lStart--
   }else{i++;continue}
  }else if(lStart>cur&&t[lStart-1]==='|'){
   let k=t.lastIndexOf('|',lStart-2)
   if(k>=cur&&lStart-k<24)lStart=k;else{i++;continue}
  }else{
   while(lStart>cur&&_tokCh.test(t[lStart-1]))lStart--
   const pre=t.slice(Math.max(cur,lStart-6),lStart)
   const mFn=pre.match(/(?:sin|cos|tan|cot|ln|log)\s*$/)
   if(mFn)lStart-=mFn[0].length
  }
  while(lStart<lEnd&&(t[lStart]==='.'||t[lStart]===','))lStart++
  // Scan RIGHT operand
  let rStart=spaced?i+2:i+1,rEnd=rStart
  if(rEnd<t.length&&(t[rEnd]==='√'||t[rEnd]==='∛'))rEnd++
  if(rEnd<t.length&&(t[rEnd]==='('||t[rEnd]==='[')){
   const open=t[rEnd],close=open==='('?')':']'
   let d=0,k=rEnd
   for(;k<t.length&&k-rEnd<48;k++){if(t[k]===open)d++;else if(t[k]===close){d--;if(!d){k++;break}}}
   if(!d){
    rEnd=k
    if(rEnd<t.length&&/[′²³⁴ⁿ]/.test(t[rEnd]))rEnd++
    while(rEnd<t.length&&t[rEnd]==='\uE000'){let k2=t.indexOf('\uE001',rEnd);if(k2!==-1)rEnd=k2+1;else break}
   }else{i++;continue}
  }else if(rEnd<t.length&&t[rEnd]==='|'){
   let k=t.indexOf('|',rEnd+1)
   if(k!==-1&&k-rEnd<24)rEnd=k+1;else{i++;continue}
  }else{
   while(rEnd<t.length&&_tokCh.test(t[rEnd]))rEnd++
   if(rEnd<t.length&&t[rEnd]==='('){
    let d=0,k=rEnd
    for(;k<t.length&&k-rEnd<32;k++){if(t[k]==='(')d++;else if(t[k]===')'){d--;if(!d){k++;break}}}
    if(!d)rEnd=k
   }else if(/^(?:sin|cos|tan|cot|ln|log)(?:[²³]|\uE000\d+\uE001)*$/.test(t.slice(rStart,rEnd))&&t[rEnd]===' '){
    let k=rEnd+1;while(k<t.length&&/[A-Za-z0-9α-ωΑ-Ωθφ₀-₉]/.test(t[k]))k++
    if(k>rEnd+1)rEnd=k
   }
  }
  while(rEnd>rStart&&(t[rEnd-1]==='.'||t[rEnd-1]===','))rEnd--
  const L=t.slice(lStart,lEnd),R=t.slice(rStart,rEnd)
  const pL=unm(L).trim(),pR=unm(R).trim(),prefix=t.slice(Math.max(0,lStart-14),lStart)
  const bad=!isMathSide(L)||!isMathSide(R)||_unitPair.test(pL+'/'+pR)||/(?:Bước|Thẻ|Trang|câu|bài|đúng|lượt)\s*$/i.test(prefix)||t[rEnd]==='/'
  const needCue=spaced&&!(/[\d()=+\-−×·²³√πℰΔα-ωΑ-Ω]/.test(pL+pR)||/\uE000/.test(L+R)||(/[=≈⇔⇒]\s*$/.test(prefix)&&/^[A-Za-z]$/.test(pL)&&/^[A-Za-z]$/.test(pR)))
  if(bad||needCue||!L||!R){i++;continue}
  const stripP=x=>(x.startsWith('(')&&x.endsWith(')')&&x.slice(1,-1).indexOf('(')===-1&&x.slice(1,-1).indexOf(')')===-1)?x.slice(1,-1):x
  out+=t.slice(cur,lStart)+'<span class="frac"><span class="num">'+stripP(L)+'</span><span class="den">'+stripP(R)+'</span></span>'
  cur=rEnd;i=rEnd
 }
 out+=t.slice(cur)
 return out.replace(/\uE000(\d+)\uE001/g,(_,idx)=>tags[+idx])
}
function fmt(x){
 let s=esc(x)
 // Superscripts: base^(expr) with up to 1 level of nested parens, then base^token
 s=s.replace(/\^\(((?:[^()]+|\([^()]*\))+)\)/g,'<sup>$1</sup>')
 s=s.replace(/\^([+\-−]?[A-Za-z0-9α-ωΑ-Ω]+)/g,'<sup>$1</sup>')
 // Subscripts: log_(...), log_x, and single-letter math/physics variables (avoiding snake_case code like AUTO_INCREMENT or ten_csdl)
 s=s.replace(/\blog_\(([^)]+)\)/g,'log<sub>$1</sub>')
 s=s.replace(/\blog_([A-Za-z0-9]+)/g,'log<sub>$1</sub>')
 s=s.replace(/([A-Z])_\(([^)]+)\)/g,'$1<sub>$2</sub>')
 s=s.replace(/(?<![A-Z_])([A-Z])_([A-Za-z0-9đĐà-ỹÀ-Ỹ]+)(?!_)/g,'$1<sub>$2</sub>')
 s=s.replace(/(?<![A-Za-z0-9_])([a-z])_([A-Za-z0-9đĐà-ỹÀ-Ỹ]+)(?!_)/g,'$1<sub>$2</sub>')
 // Horizontal fractions
 s=_fracify(s)
 return s
}
const norm=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
const L=k=>lessons.find(l=>l.key===k),Q=k=>questions.find(q=>q.key===k),$=id=>document.getElementById(id),uniq=a=>[...new Set(a)],pct=(a,b)=>b?Math.round(100*a/b):0
function migrateDB(raw){
 const base={ver:2,sem:0,done:{},star:{},mist:{},history:[],stats:{},tier:0}
 if(raw&&typeof raw==='object')Object.assign(base,raw)
 if(!base.ver||base.ver<2){base.ver=2;if(base.sem===undefined)base.sem=0}
 if(![0,1,2].includes(+base.sem))base.sem=0;else base.sem=+base.sem
 base.done||={};base.star||={};base.mist||={};base.history||=[];base.stats||={}
 return base
}
let db={ver:2,sem:0,done:{},star:{},mist:{},history:[],stats:{},tier:0},storageOK=true,cleanup,clock
try{db=migrateDB(JSON.parse(localStorage.study11||'{}'))}catch{storageOK=false}
function save(){try{localStorage.study11=JSON.stringify(db)}catch{storageOK=false}}
const inSem=(item,sem=db.sem)=>!sem||!item.sem||item.sem===sem
const semTag=sem=>sem===1?'HK1':sem===2?'HK2':'Bổ sung'
const semBadge=sem=>'<span class="badge">'+semTag(sem)+'</span>'
const setSem=v=>{db.sem=+v;save();if(typeof render==='function')render(false)}
const btn=(t,fn,c='')=>'<button class="'+c+'" onclick="'+esc(fn)+'">'+esc(t)+'</button>',link=(url,t,c='')=>'<a class="'+c+'" href="#'+esc(url)+'">'+esc(t)+'</a>',opt=(a,v)=>a.map(k=>'<option '+(String(v)===String(k)?'selected':'')+'>'+esc(k)+'</option>').join('')
const nameOf=s=>subjects[s]?.[0]||'Tất cả môn',title=(k,h)=>'<small>'+esc(k)+'</small><h1>'+esc(h)+'</h1>',bar=(a,b)=>'<meter min="0" max="'+(b||1)+'" value="'+a+'"></meter>'
function toggleStar(k){db.star[k]=!db.star[k];save();render(false)}
function star(k){return btn(db.star[k]?'★ Đã lưu':'☆ Lưu','toggleStar('+JSON.stringify(k)+')')}
function subjectNav(s){return '<div class="row tabs">'+ids.map(i=>link(route+'/'+i,nameOf(i),i===s?'sel':'')).join('')+'</div>'}
function remember(k){db.done[k]=!db.done[k];save();render(false)}
function group(list,f){return Map.groupBy(list,f)}
function stats(s,sem=0){let a=Object.entries(db.stats).filter(([k])=>{const q=Q(k);return q&&(!s||q.s===s)&&(!sem||inSem(q,sem))});return a.reduce(([n,v],[k,t])=>[n+t.n,v+t.v],[0,0])}
function record(k,ok){let t=db.stats[k]??={n:0,v:0};t.n++;if(ok)t.v++;if(!ok||db.mist[k])db.mist[k]={...db.mist[k],fixed:ok,when:Date.now()};save()}
const crossLinks=[
 {from:'math-b16',to:'math-d1',why:'Giới hạn hàm số (HK1) là nền tảng trực tiếp của định nghĩa đạo hàm (HK2).'},
 {from:'math-b12',to:'math-g2',why:'Quan hệ song song (HK1) kết hợp chặt chẽ với quan hệ vuông góc trong không gian (HK2).'},
 {from:'math-b13',to:'math-g5',why:'Hai mặt phẳng song song (HK1) và hai mặt phẳng vuông góc (HK2) cùng dùng quan hệ đường–mặt.'},
 {from:'math-m2',to:'chemistry-ph',why:'Khái niệm lôgarit cơ số 10 (Toán HK2) giải thích trực tiếp thang pH = −log₁₀[H⁺] (Hóa HK1).'},
 {from:'math-d4',to:'physics-p3',why:'Đạo hàm cấp một và cấp hai (Toán HK2) cho chính xác v = x′ và a = v′ = x″ trong dao động điều hòa (Vật lí HK1).'},
 {from:'chemistry-org',to:'chemistry-hc1',why:'Đại cương hóa hữu cơ (HK1) mở đường sang đồng phân, danh pháp và phản ứng của Hydrocarbon (HK2).'},
 {from:'chemistry-ph',to:'chemistry-ca2',why:'Cân bằng acid–base và pH (HK1) giải thích tính acid yếu của phenol và carboxylic acid (HK2).'},
 {from:'chemistry-hc2',to:'chemistry-ap2',why:'Phản ứng cộng nước vào alkene tạo alcohol — mắt xích quan trọng trong sơ đồ chuyển hóa hữu cơ.'},
 {from:'chemistry-ap2',to:'chemistry-ca1',why:'Oxi hóa alcohol bậc I tạo aldehyde, bậc II tạo ketone, và tiếp tục oxi hóa aldehyde thu carboxylic acid.'},
 {from:'biology-b1',to:'biology-b19',why:'Trao đổi chất và chuyển hóa năng lượng (HK1) cung cấp vật chất và ATP cho sinh trưởng, phát triển (HK2).'},
 {from:'biology-b15',to:'biology-b20',why:'Cảm ứng ở thực vật nhờ auxin (HK1) liên hệ trực tiếp với vai trò hormone thực vật (HK2).'},
 {from:'biology-b19',to:'biology-b24',why:'Sinh trưởng và phát triển tạo cơ sở trưởng thành sinh dục cho quá trình sinh sản ở sinh vật.'},
 {from:'informatics-b14',to:'informatics-b17',why:'Lí thuyết ngôn ngữ SQL cơ bản (HK1) được triển khai thực hành tạo lập, liên kết và quản trị CSDL (HK2).'},
 {from:'english-u5',to:'english-u7',why:'Mệnh đề phân từ hiện tại/quá khứ (Unit 5, HK1) mở rộng lên phân từ hoàn thành Having + V3 (Unit 7, HK2).'},
 {from:'english-u6',to:'english-u10',why:'Chủ đề bảo tồn di sản (Unit 6, HK1) kết nối tự nhiên với bảo tồn hệ sinh thái và đa dạng sinh học (Unit 10, HK2).'}
]
function relatedOf(key){
 const out=[],seen=new Set()
 const add=(k,why)=>{if(!k||k===key||seen.has(k)||!L(k))return;seen.add(k);out.push({lesson:L(k),why})}
 const cur=L(key)
 if(cur?.links)for(const item of cur.links){if(typeof item==='string')add(item,'Kiến thức liên quan');else add(item.to,item.why)}
 for(const c of crossLinks){
  if(c.from===key)add(c.to,c.why)
  else if(c.to===key)add(c.from,c.why)
 }
 return out
}
