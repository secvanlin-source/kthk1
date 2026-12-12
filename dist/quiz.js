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
function configure(){
 let s=current(),exam=route==='exam',ls=lessons.filter(l=>l.s===s),qs=questions.filter(q=>q.s===s),one=extra?.startsWith('one:')?Q(extra.slice(4)):null
 let field=(t,id,items)=>'<label>'+t+'<select id="'+id+'">'+opt(items)+'</select></label>'
 $('page').innerHTML=subjectNav(s)+title(nameOf(s),exam?'Tạo đề thi thử':'Luyện tập')+(db.session?link('run','Tiếp tục bài đang làm →','line'):'')+'<form class="panel" id="setup"><p>'+(exam?'Đề luyện tham khảo. Chỉ tính điểm tự động cho câu có đáp án xác định.':'Chọn phạm vi rồi làm từng câu. Mở gợi ý khi cần.')+'</p><div class="grid">'+
 field('Chương','chapter',['Tất cả',...uniq(ls.map(l=>l.chapter))])+'<label>Bài học<select id="unit"></select></label>'+
 field('Dạng bài','kind',['Tất cả',...uniq(qs.map(q=>q.type))])+field('Mức độ','diff',['Tất cả',...levels])+field('Nguồn câu','source',['Toàn bộ','Câu sai','Đã lưu','Bài còn yếu'])+
 field('Thứ tự','order',['Ngẫu nhiên','Đề mẫu cố định'])+'<label>Số câu<input type="number" id="qty" required min="1" max="200" value="'+(exam?20:10)+'"></label>'+
 (exam?'<label>Thời gian (phút)<input type="number" id="minutes" required min="1" max="240" value="'+(s==='math'?90:45)+'"></label>':'')+'</div>'+
 (exam?'<details><summary>Tỉ lệ độ khó tương đối</summary><p>Khi chọn tất cả mức độ, hệ thống phân bổ gần đúng theo trọng số. Đặt 0 để loại một mức.</p><div class="grid">'+levels.map((x,i)=>'<label>'+x+'<input type="number" min="0" max="100" required id="w'+i+'" value="'+[3,3,3,1][i]+'"></label>').join('')+'</div></details>':'')+
 '<div class="rule" id="available"></div><button class="primary" id="start">Bắt đầu</button></form>'
 function units(){$('unit').innerHTML='<option value="">Tất cả</option>'+ls.filter(l=>!$('chapter').selectedIndex||l.chapter===$('chapter').value).map(l=>'<option value="'+l.key+'">'+esc(l.title)+'</option>').join('')}
 units();$('chapter').onchange=units
 if(L(extra))$('unit').value=extra
 if(extra==='wrong')$('source').selectedIndex=1
 function get(random){
 let d=$('diff').selectedIndex,a=$('source').selectedIndex,w=levels.map((_,i)=>d?+(i===d-1):exam?+$('w'+i).value:1),weakLessons=weak(s).map(q=>q.lid)
 let pool=qs.filter(q=>(!$('chapter').selectedIndex||L(q.lid).chapter===$('chapter').value)&&(!$('unit').value||q.lid===$('unit').value)&&(!$('kind').selectedIndex||q.type===$('kind').value)&&[true,weak(s).includes(q),db.star[q.key],weakLessons.includes(q.lid)][a]&&w[q.level-1]>0)
 let result=selectQs(pool,+$('qty').value,w,random)
 $('available').textContent=pool.length+' câu phù hợp · Sẽ lấy '+result.length+' câu, không lặp.'
 $('start').disabled=!result.length;return result
 }
 $('setup').oninput=() =>get(false);$('setup').onchange=()=>get(false);get(false)
 function start(list){
 if(!list.length||db.session&&!confirm('Thay bài đang làm bằng bài mới?'))return
 let now=Date.now();db.session={s,exam,keys:list.map(q=>q.key),i:0,answers:{},flags:{},checked:{},start:now,end:exam?now+60000*+$('minutes').value:0};save();location.hash='run'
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
function solution(q){return '<div class="rule"><b>'+esc(manual(q)?'Tham khảo':q.options?.length?q.answer:String(q.answer).split('|').join(' / '))+'</b>\n'+esc(q.solution)+'</div>'}
function answer(v){let t=db.session;if(t.exam&&Date.now()>=t.end)return finish(true);t.answers[t.keys[t.i]]=v;save();$('num'+t.i).textContent=(t.i+1)+(v.trim()?' ✓':'')+(t.flags[t.keys[t.i]]?' ⚑':'')}
function jump(i){db.session.i=i;save();render()}
function duration(ms){return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')}
function play(){
 let t=db.session;if(!t)return home()
 let {keys,i,answers,flags,exam,checked}=t,k=keys[i],q=Q(k),v=answers[k]??'',done=checked[k],lock=done?'disabled':''
 $('page').innerHTML='<div class="row spread"><small>'+nameOf(t.s)+' / '+(exam?'Thi thử':'Luyện tập')+'</small><strong class="big" id="timer"></strong></div><div class="split"><div class="panel"><div class="row spread"><small>Câu '+(i+1)+' · '+esc(q.type)+' · '+levels[q.level-1]+'</small>'+btn(flags[k]?'⚑ Đã đánh dấu':'Đánh dấu','flag()')+'</div><h2 class="copy">'+esc(q.q)+'</h2>'+
 (q.options?.length?q.options.map((o,j)=>'<label class="answer"><input type="radio" name="choice" value="'+esc(o)+'" onchange="answer(this.value)" '+(v===o?'checked ':'')+lock+'> '+String.fromCharCode(65+j)+'. '+esc(o)+'</label>').join(''):'<textarea aria-label="Trả lời" placeholder="Nhập câu trả lời…" oninput="answer(this.value)" '+lock+'>'+esc(v)+'</textarea>')+
 (exam?'':done?'<h3>'+ (manual(q)?'Tự đối chiếu':grade(q,v)?'Chính xác':'Cần xem lại')+'</h3>'+solution(q)+link('lesson/'+q.lid,'Đọc lại bài'):('<details><summary>Gợi ý 1</summary>'+esc(q.hint||L(q.lid).title)+'<details><summary>Gợi ý 2 · Kiến thức liên quan</summary>'+esc(L(q.lid).formula)+'</details></details>'+btn('Kiểm tra & xem lời giải','checkOne()','primary'))) +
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
 $('page').innerHTML=title(nameOf(t.s)+' · '+duration(t.time),'Kết quả bài làm')+'<div class="panel"><small>Phần chấm tự động · '+n+' câu</small><div class="big">'+score(t)+'</div><p>'+right+' đúng · '+wrong+' sai · '+blank+' bỏ trống</p><p>Tự luận riêng · '+(t.keys.length-n)+' câu, '+t.keys.filter(k=>manual(Q(k))&&!t.answers[k]?.trim()).length+' bỏ trống</p>'+
 [k=>L(Q(k).lid).chapter,k=>levels[Q(k).level-1]].map((f,i)=>'<h3>'+(i?'Theo độ khó':'Theo chương')+'</h3>'+[...group(t.keys,f)].map(([g,a])=>{let b=summary(t,a);return '<div class="row spread"><span>'+esc(g)+'</span><b>'+b.right+' / '+b.n+' đúng</b></div>'+bar(b.right,b.n)}).join('')).join('')+'</div><h2>Ôn tiếp</h2>'+reviewList(t.s)+'<h2>Đáp án và lời giải</h2>'+t.keys.map((k,i)=>{let q=Q(k),m=manual(q),ok=grade(q,t.answers[k]);return '<details class="panel"><summary>'+(i+1)+' · '+(m?'Tự chấm':!t.answers[k]?.trim()?'Bỏ trống':ok?'Đúng':'Sai')+' · '+esc(q.q)+'</summary><p>Bài làm của bạn · '+esc(t.answers[k]||'—')+'</p>'+solution(q)+(m?'<p>Tự chấm '+(q.s==='english'?'0–4 theo tiêu chí trong lời giải.':'0–3, mỗi ý đạt 1 điểm. Nêu đúng nguyên lí, triển khai đúng lập luận, kết luận đủ yêu cầu.')+'</p><input aria-label="Điểm tự chấm" type="number" min="0" max="'+(q.s==='english'?4:3)+'" value="'+esc(t.self[k])+'" onchange="if(this.validity.valid){db.history.find(h=>h.id==arg).self[\''+k+'\']=this.value;save()}">':'')+link('lesson/'+q.lid,' Ôn lại kiến thức')+'</details>'}).join('')
}
function notebook(){
 let qs=questions.filter(q=>db.mist[q.key])
 $('page').innerHTML=title('Tự đánh giá','Sổ câu sai')+'<div class="row">'+['Môn','Chương','Dạng','Mức độ','Nguyên nhân'].map((x,i)=>'<select aria-label="'+x+'" id="f'+i+'">'+opt([x,...uniq(qs.map(q=>values(q)[i]))])+'</select>').join('')+'</div><div id="errors"></div>'
 function values(q){return [nameOf(q.s),L(q.lid).chapter,q.type,levels[q.level-1],db.mist[q.key].why||'Chưa ghi']}
 function refresh(){$('errors').innerHTML=qs.filter(q=>values(q).every((v,i)=>!$('f'+i).selectedIndex||$('f'+i).value===v)).map(q=>'<div class="panel"><small>'+nameOf(q.s)+' · '+(db.mist[q.key].fixed?'Đã sửa':'Cần ôn')+'</small><p>'+esc(q.q)+'</p><div class="row"><input aria-label="Nguyên nhân sai" placeholder="Vì sao mình sai?" value="'+esc(db.mist[q.key].why)+'" onchange="db.mist[\''+q.key+'\'].why=this.value;save();notebook()">'+link('practice/'+q.s+'/one:'+q.key,'Làm lại')+star(q.key)+'</div></div>').join('')||'<p>Không có câu sai phù hợp.</p>'}
 for(let i=0;i<5;i++)$('f'+i).onchange=refresh;refresh()
}
