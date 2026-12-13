function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function selectQs(pool,n,weights,random){
 let a=random?shuffle(pool):pool.slice(),out=[],counts=weights.map(()=>0)
 while(out.length<n&&a.length){
 let scores=weights.map((w,i)=>w>0&&a.some(q=>q.level===i+1)?w/(counts[i]+1):-1)
 let best=Math.max(...scores);if(best<0)break
 let i=scores.indexOf(best);counts[i]++;out.push(a.splice(a.findIndex(q=>q.level===i+1),1)[0])
 }
 return random?shuffle(out):out
}
const examModes=[
 {id:'mid1',label:'Giữa học kì I',sem:1,pick:true},
 {id:'end1',label:'Cuối học kì I',sem:1,pick:false},
 {id:'mid2',label:'Giữa học kì II',sem:2,pick:true},
 {id:'end2',label:'Cuối học kì II',sem:2,pick:false,mix:true},
 {id:'year',label:'Tổng hợp cả năm',sem:0,pick:false}
]
function configure(){
 let s=current(),exam=route==='exam',allLs=lessons.filter(l=>l.s===s),allQs=questions.filter(q=>q.s===s),one=extra?.startsWith('one:')?Q(extra.slice(4)):null
 let field=(t,id,items)=>'<label>'+t+'<select id="'+id+'">'+opt(items)+'</select></label>'
 const defMode=db.sem===1?'end1':db.sem===2?'end2':'year'
 $('page').innerHTML=subjectNav(s)+title(nameOf(s),exam?'Tạo đề thi thử':'Luyện tập')+(db.session?link('run','Tiếp tục bài đang làm →','line'):'')+'<form class="panel" id="setup"><p>'+(exam?'Cấu trúc đề chỉ mang tính tham khảo, không phải đề chính thức của nhà trường. Chỉ tính điểm tự động cho câu có đáp án xác định.':'Chọn phạm vi rồi làm từng câu. Mở gợi ý khi cần.')+'</p><div class="grid">'+
 (exam?'<label>Phạm vi đề thi<select id="scope">'+examModes.map(m=>'<option value="'+m.id+'" '+(m.id===defMode?'selected':'')+'>'+m.label+'</option>').join('')+'</select></label>':
 '<label>Học kì<select id="semf"><option value="0" '+(db.sem===0?'selected':'')+'>Cả năm</option><option value="1" '+(db.sem===1?'selected':'')+'>Học kì I</option><option value="2" '+(db.sem===2?'selected':'')+'>Học kì II</option></select></label>')+
 (!exam?field('Chương','chapter',['Tất cả'])+'<label>Bài học<select id="unit"></select></label>':'')+
 field('Dạng bài','kind',['Tất cả',...uniq(allQs.map(q=>q.type))])+field('Mức độ','diff',['Tất cả',...levels])+field('Nguồn câu','source',['Toàn bộ','Câu sai','Đã lưu','Bài còn yếu'])+
 field('Thứ tự','order',['Ngẫu nhiên','Đề mẫu cố định'])+'<label>Số câu<input type="number" id="qty" required min="1" max="200" value="'+(exam?20:10)+'"></label>'+
 (exam?'<label>Thời gian (phút)<input type="number" id="minutes" required min="1" max="240" value="'+(s==='math'?90:45)+'"></label>':'')+'</div>'+
 (exam?'<div id="scope-extra" style="margin-top:12px"></div><details><summary>Tỉ lệ độ khó tương đối</summary><p>Khi chọn tất cả mức độ, hệ thống phân bổ gần đúng theo trọng số. Đặt 0 để loại một mức.</p><div class="grid">'+levels.map((x,i)=>'<label>'+x+'<input type="number" min="0" max="100" required id="w'+i+'" value="'+[3,3,3,1][i]+'"></label>').join('')+'</div></details>':'')+
 '<div class="rule" id="available"></div><button class="primary" id="start">Bắt đầu</button></form>'

 function syncPracticeLists(){
  if(exam)return
  const sf=+$('semf').value
  const ls=allLs.filter(l=>inSem(l,sf))
  const chs=['Tất cả',...uniq(ls.map(l=>l.chapter))]
  const prevCh=$('chapter').value
  $('chapter').innerHTML=opt(chs,chs.includes(prevCh)?prevCh:'Tất cả')
  units()
 }
 function units(){
  if(exam)return
  const sf=+$('semf').value
  const ls=allLs.filter(l=>inSem(l,sf)&&(!$('chapter').selectedIndex||l.chapter===$('chapter').value))
  $('unit').innerHTML='<option value="">Tất cả</option>'+ls.map(l=>'<option value="'+l.key+'">'+esc(l.title)+'</option>').join('')
 }
 function syncExamExtra(){
  if(!exam)return
  const mode=examModes.find(m=>m.id===$('scope').value)||examModes[0]
  const box=$('scope-extra')
  if(mode.pick){
   const chs=uniq(allLs.filter(l=>l.sem===mode.sem).map(l=>l.chapter))
   box.innerHTML='<small>Chọn chương ôn tập ('+mode.label+' · tùy tiến độ từng trường)</small><div class="chap-picks">'+chs.map((c,i)=>'<label><input type="checkbox" class="chap-pick" value="'+esc(c)+'" '+(i<Math.ceil(chs.length/2)||chs.length<=2?'checked':'')+'> '+esc(c)+'</label>').join('')+'</div>'
  }else if(mode.mix){
   box.innerHTML='<label>Tỉ lệ câu ôn tích lũy từ Học kì I trong đề Cuối HK2: <b id="mix-val">0%</b><input type="range" id="hk1mix" min="0" max="40" step="5" value="0"></label>'
  }else{
   box.innerHTML='<p class="muted">Phạm vi: '+(mode.sem?semLabels[mode.sem]:'Phân bổ cân bằng giữa Học kì I và Học kì II')+'.</p>'
  }
 }
 if(!exam){
  if(L(extra)&&L(extra).sem){$('semf').value=String(L(extra).sem)}
  syncPracticeLists()
  $('semf').onchange=()=>{syncPracticeLists();get(false)}
  $('chapter').onchange=()=>{units();get(false)}
  if(L(extra))$('unit').value=extra
  if(extra==='wrong')$('source').selectedIndex=1
 }else{
  syncExamExtra()
  $('scope').onchange=()=>{syncExamExtra();get(false)}
 }
 function get(random){
  let d=$('diff').selectedIndex,a=$('source').selectedIndex,w=levels.map((_,i)=>d?+(i===d-1):exam?+$('w'+i).value:1),weakLessons=weak(s).map(q=>q.lid)
  const baseFilter=q=>(!$('kind').selectedIndex||q.type===$('kind').value)&&[true,weak(s).includes(q),db.star[q.key],weakLessons.includes(q.lid)][a]&&w[q.level-1]>0
  let pool=[],result=[]
  const qty=+$('qty').value
  if(!exam){
   const sf=+$('semf').value
   pool=allQs.filter(q=>inSem(q,sf)&&(!$('chapter').selectedIndex||L(q.lid).chapter===$('chapter').value)&&(!$('unit').value||q.lid===$('unit').value)&&baseFilter(q))
   result=selectQs(pool,qty,w,random)
  }else{
   const mode=examModes.find(m=>m.id===$('scope').value)||examModes[0]
   if(mode.pick){
    const chosen=[...document.querySelectorAll('.chap-pick:checked')].map(el=>el.value)
    pool=allQs.filter(q=>q.sem===mode.sem&&chosen.includes(L(q.lid).chapter)&&baseFilter(q))
    result=selectQs(pool,qty,w,random)
   }else if(mode.mix){
    const ratio=+($('hk1mix')?.value||0)
    if($('mix-val'))$('mix-val').textContent=ratio+'%'
    const p2=allQs.filter(q=>q.sem===2&&baseFilter(q)),p1=allQs.filter(q=>q.sem===1&&baseFilter(q))
    const n1=Math.round(qty*ratio/100),n2=qty-n1
    const r2=selectQs(p2,n2,w,random),r1=n1?selectQs(p1,n1,w,random):[]
    pool=ratio?p2.concat(p1):p2
    result=random?shuffle([...r2,...r1]):[...r2,...r1]
   }else if(mode.id==='year'){
    const p1=allQs.filter(q=>q.sem===1&&baseFilter(q)),p2=allQs.filter(q=>q.sem===2&&baseFilter(q))
    const n1=Math.floor(qty/2),n2=qty-n1
    let r1=selectQs(p1,n1,w,random),r2=selectQs(p2,n2,w,random)
    if(r1.length<n1)r2=selectQs(p2,qty-r1.length,w,random)
    else if(r2.length<n2)r1=selectQs(p1,qty-r2.length,w,random)
    pool=p1.concat(p2)
    result=random?shuffle([...r1,...r2]):[...r1,...r2]
   }else{
    pool=allQs.filter(q=>q.sem===mode.sem&&baseFilter(q))
    result=selectQs(pool,qty,w,random)
   }
  }
  $('available').textContent=pool.length+' câu phù hợp · Sẽ lấy '+result.length+' câu, không lặp.'
  $('start').disabled=!result.length;return result
 }
 $('setup').oninput=()=>get(false);$('setup').onchange=()=>get(false);get(false)
 function start(list){
  if(!list.length||db.session&&!confirm('Thay bài đang làm bằng bài mới?'))return
  const scopeLabel=exam?(examModes.find(m=>m.id===$('scope').value)?.label||''):''
  let now=Date.now();db.session={s,exam,scopeLabel,keys:list.map(q=>q.key),i:0,answers:{},flags:{},checked:{},start:now,end:exam?now+60000*+$('minutes').value:0};save();location.hash='run'
 }
 $('setup').onsubmit=e=>{e.preventDefault();start(get(!$('order').selectedIndex))}
 if(one&&one.s===s&&!exam)start([one])
}
function manual(q){return q.type==='Tự luận'}
function grade(q,v){
 if(manual(q))return null
 const clean=x=>{let y=String(x??'').toLowerCase().trim().replace(/\s+/g,' ').replace(/−/g,'-')
 if(q.s==='english')y=y.replace(/[.?!]+$/,'').replaceAll('’',"'")
 if(/^[+-]?\d+([.,]\d+)?$/.test(y))y=String(Number(y.replace(',','.')))
 return y}
 return !!String(v??'').trim()&&(q.options?.length?[q.answer]:String(q.answer).split('|')).some(a=>clean(v)===clean(a))
}
function solution(q){return '<div class="rule"><b>'+fmt(manual(q)?'Tham khảo':q.options?.length?q.answer:String(q.answer).split('|').join('  ·  '))+'</b>\n'+fmt(q.solution)+'</div>'}
function answer(v){let t=db.session;if(t.exam&&Date.now()>=t.end)return finish(true);t.answers[t.keys[t.i]]=v;save();$('num'+t.i).textContent=(t.i+1)+(v.trim()?' ✓':'')+(t.flags[t.keys[t.i]]?' ⚑':'')}
function jump(i){db.session.i=i;save();render()}
function duration(ms){return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')}
function play(){
 let t=db.session;if(!t)return home()
 let {keys,i,answers,flags,exam,checked}=t,k=keys[i],q=Q(k),v=answers[k]??'',done=checked[k],lock=done?'disabled':''
 $('page').innerHTML='<div class="row spread"><small>'+nameOf(t.s)+' / '+(exam?'Thi thử'+(t.scopeLabel?' · '+t.scopeLabel:''):'Luyện tập')+'</small><strong class="big" id="timer"></strong></div><div class="split"><div class="panel"><div class="row spread"><small>'+semTag(q.sem)+' · Câu '+(i+1)+' · '+esc(q.type)+' · '+levels[q.level-1]+'</small>'+btn(flags[k]?'⚑ Đã đánh dấu':'Đánh dấu','flag()')+'</div><h2 class="copy">'+fmt(q.q)+'</h2>'+
 (q.options?.length?q.options.map((o,j)=>'<label class="answer"><input type="radio" name="choice" value="'+esc(o)+'" onchange="answer(this.value)" '+(v===o?'checked ':'')+lock+'> '+String.fromCharCode(65+j)+'. '+fmt(o)+'</label>').join(''):'<textarea aria-label="Trả lời" placeholder="Nhập câu trả lời…" oninput="answer(this.value)" '+lock+'>'+esc(v)+'</textarea>')+
 (exam?'':done?'<h3>'+ (manual(q)?'Tự đối chiếu':grade(q,v)?'Chính xác':'Cần xem lại')+'</h3>'+solution(q)+link('lesson/'+q.lid,'Đọc lại bài'):('<details><summary>Gợi ý 1</summary>'+fmt(q.hint||L(q.lid).title)+'<details><summary>Gợi ý 2 · Kiến thức liên quan</summary>'+fmt(L(q.lid).formula)+'</details></details>'+btn('Kiểm tra & xem lời giải','checkOne()','primary'))) +
 '<div class="row spread" style="margin-top:22px">'+(i?btn('← Trước','jump('+(i-1)+')'):'<span></span>')+(i<keys.length-1?btn('Tiếp →','jump('+(i+1)+')','primary'):btn('Nộp bài','finish(false)','primary'))+'</div></div><div class="panel"><h3>Danh sách câu</h3><div class="row nums">'+keys.map((x,j)=>'<button id="num'+j+'" class="'+(i===j?'primary':'')+'" onclick="jump('+j+')">'+(j+1)+(answers[x]?.trim()?' ✓':'')+(flags[x]?' ⚑':'')+'</button>').join('')+'</div><p class="muted">✓ Đã trả lời · ⚑ Xem lại</p>'+btn('Nộp bài','finish(false)')+'</div></div>'
 function tick(){let ms=exam?t.end-Date.now():Date.now()-t.start;if(ms<=0&&exam)return finish(true);$('timer').textContent=duration(Math.max(0,ms))}
 clock=setInterval(tick,500);tick()
}
function flag(){let t=db.session,k=t.keys[t.i];t.flags[k]=!t.flags[k];db.star[k]=t.flags[k];save();render(false)}
function checkOne(){let t=db.session,k=t.keys[t.i];if(!t.checked[k]&&!manual(Q(k)))record(k,grade(Q(k),t.answers[k]));t.checked[k]=true;save();render(false)}
function finish(auto){
 let t=db.session;if(!t)return
 let blank=t.keys.filter(k=>!t.answers[k]?.trim()).length
 if(!auto&&!confirm('Còn '+blank+' câu trống. Nộp bài ngay?'))return
 clearInterval(clock);t.id=Date.now();t.time=Math.min(t.end||t.id,t.id)-t.start;t.self={}
 t.keys.forEach(k=>{let q=Q(k);if(!manual(q)&&!t.checked[k]&&t.answers[k]?.trim())record(k,grade(q,t.answers[k]))})
 db.history.unshift(t);db.session=null;save();location.replace('#result/'+t.id)
}
function summary(t,ks=t.keys){
 let a=ks.filter(k=>!manual(Q(k))),right=a.filter(k=>grade(Q(k),t.answers[k])).length,blank=a.filter(k=>!t.answers[k]?.trim()).length
 return {n:a.length,right,blank,wrong:a.length-right-blank}
}
function score(t){let {n,right}=summary(t);return n?(10*right/n).toFixed(2)+'/10':'Tự chấm'}
function result(){
 let t=db.history.find(x=>x.id==arg);if(!t)return progress()
 let {n,right,blank,wrong}=summary(t)
 $('page').innerHTML=title(nameOf(t.s)+(t.scopeLabel?' · '+t.scopeLabel:'')+' · '+duration(t.time),'Kết quả bài làm')+'<div class="panel"><small>Phần chấm tự động · '+n+' câu</small><div class="big">'+score(t)+'</div><p>'+right+' đúng · '+wrong+' sai · '+blank+' bỏ trống</p><p>Tự luận riêng · '+(t.keys.length-n)+' câu, '+t.keys.filter(k=>manual(Q(k))&&!t.answers[k]?.trim()).length+' bỏ trống</p>'+
 [k=>L(Q(k).lid).chapter,k=>levels[Q(k).level-1]].map((f,i)=>'<h3>'+(i?'Theo độ khó':'Theo chương')+'</h3>'+[...group(t.keys,f)].map(([g,a])=>{let b=summary(t,a);return '<div class="row spread"><span>'+esc(g)+'</span><b>'+b.right+' / '+b.n+' đúng</b></div>'+bar(b.right,b.n)}).join('')).join('')+'</div><h2>Ôn tiếp</h2>'+reviewList(t.s)+'<h2>Đáp án và lời giải</h2>'+t.keys.map((k,i)=>{let q=Q(k),m=manual(q),ok=grade(q,t.answers[k]);return '<details class="panel"><summary>'+(i+1)+' · '+semTag(q.sem)+' · '+(m?'Tự chấm':!t.answers[k]?.trim()?'Bỏ trống':ok?'Đúng':'Sai')+' · '+fmt(q.q)+'</summary><p>Bài làm của bạn · '+esc(t.answers[k]||'—')+'</p>'+solution(q)+(m?'<p>Tự chấm '+(q.s==='english'?'0–4 theo tiêu chí trong lời giải.':'0–3, mỗi ý đạt 1 điểm. Nêu đúng nguyên lí, triển khai đúng lập luận, kết luận đủ yêu cầu.')+'</p><input aria-label="Điểm tự chấm" type="number" min="0" max="'+(q.s==='english'?4:3)+'" value="'+esc(t.self[k])+'" onchange="if(this.validity.valid){db.history.find(h=>h.id==arg).self[\''+k+'\']=this.value;save()}">':'')+link('lesson/'+q.lid,' Ôn lại kiến thức')+'</details>'}).join('')
}
function notebook(){
 let qs=questions.filter(q=>db.mist[q.key])
 $('page').innerHTML=title('Tự đánh giá','Sổ câu sai')+'<div class="row">'+['Học kì','Môn','Chương','Dạng','Mức độ','Nguyên nhân'].map((x,i)=>'<select aria-label="'+x+'" id="f'+i+'">'+opt([x,...uniq(qs.map(q=>values(q)[i]))])+'</select>').join('')+'</div><div id="errors"></div>'
 function values(q){return [semTag(q.sem),nameOf(q.s),L(q.lid).chapter,q.type,levels[q.level-1],db.mist[q.key].why||'Chưa ghi']}
 function refresh(){$('errors').innerHTML=qs.filter(q=>values(q).every((v,i)=>!$('f'+i).selectedIndex||$('f'+i).value===v)).map(q=>'<div class="panel"><small>'+semTag(q.sem)+' · '+nameOf(q.s)+' · '+(db.mist[q.key].fixed?'Đã sửa':'Cần ôn')+'</small><p>'+fmt(q.q)+'</p><div class="row"><input aria-label="Nguyên nhân sai" placeholder="Vì sao mình sai?" value="'+esc(db.mist[q.key].why)+'" onchange="db.mist[\''+q.key+'\'].why=this.value;save();notebook()">'+link('practice/'+q.s+'/one:'+q.key,'Làm lại')+star(q.key)+'</div></div>').join('')||'<p>Không có câu sai phù hợp.</p>'}
 for(let i=0;i<6;i++)$('f'+i).onchange=refresh;refresh()
}
