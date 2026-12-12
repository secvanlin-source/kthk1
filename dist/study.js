function current(){return subjects[arg]?arg:'math'}
function study(){
 let s=current(),ls=lessons.filter(l=>l.s===s)
 $('page').innerHTML=subjectNav(s)+title('Chương trình ôn tập',nameOf(s))+'<div class="row">'+link('lab/'+s,'Phòng thực hành','primary')+link('quick/'+s,'Ôn nhanh','action')+link('practice/'+s,'Luyện theo bài','action')+'</div>'+[...group(ls,l=>l.chapter)].map(([ch,items])=>'<div class="panel"><h2>'+esc(ch)+'</h2>'+items.map(l=>link('lesson/'+l.key,(db.done[l.key]?'✓ ':'')+l.title+'  →','line')).join('')+'</div>').join('')
}
function lesson(){
 let l=L(arg);if(!l)return study()
 db.last=l.key;save()
 let s=l.s,ls=lessons.filter(x=>x.s===s),q=questions.find(x=>x.lid===l.key),a=l.s+'-'+l.lab
 $('page').innerHTML=link('study/'+s,nameOf(s))+'  /  '+esc(l.chapter)+'<div class="split"><article><h1>'+esc(l.title)+'</h1><div class="row">'+['Tất cả','Cơ bản','Vững vàng','Nâng cao'].map((x,i)=>btn(x,'db.tier='+i+';save();render(false)',db.tier===i?'active':'')).join('')+'</div><h2>Hiểu trong 30 giây</h2><p class="copy">'+esc(l.intro)+'</p>'+
 (!db.tier||db.tier===1?'<h2>Bản chất</h2><div class="copy">'+esc(l.core)+'</div>':'')+
 '<div class="rule">'+esc(l.formula)+'</div>'+displayMath(l)+link('lab/'+(labs.some(x=>x.key===a)?a:s),'Thực hành tương tác →','primary')+
 (!db.tier||db.tier===2?'<h2>Phương pháp</h2><p class="copy">'+esc(l.method)+'</p><h2>Ví dụ có lời giải</h2><div class="copy">'+esc(l.example)+'</div><div class="tip"><b>Bẫy thường gặp</b>\n'+esc(l.trap)+'</div>':'')+
 (!db.tier||db.tier===3?'<h2>Mở rộng · Nâng cao</h2><div class="copy">'+esc(l.advanced)+'</div>':'')+(l.html||'')+
 (q?'<h2>Kiểm tra nhanh</h2><p class="copy">'+esc(q.q)+'</p>'+esc(q.options?.join('   /   '))+'<details><summary>Đối chiếu lời giải</summary>'+solution(q)+'</details>':'')+
 '<h2>Chốt lại</h2><p class="copy">'+esc(l.formula)+'</p><div class="row">'+btn(db.done[arg]?'✓ Đã học xong':'Đánh dấu đã học','remember(arg)','primary')+star(arg)+link('practice/'+s+'/'+arg,'Luyện bài này')+'</div></article><div class="panel sticky"><small>Trong môn này</small>'+ls.map(x=>link('lesson/'+x.key,x.title,'line '+(x===l?'sel':''))).join('')+'</div></div>'
}
function labView(){
 let m=labs.find(x=>x.key===arg),s=m?.s||current(),list=labs.filter(x=>x.s===s);m||=list[0]
 $('page').innerHTML=subjectNav(s)+title('Phòng thực hành',nameOf(s))+'<div class="tabs">'+list.map(x=>link('lab/'+x.key,x.title,x===m?'sel':'')).join('')+'</div><div id="labbox" class="panel"><div class="row spread"><h2>'+esc(m?.title)+'</h2>'+btn('Toàn màn hình','document.fullscreenElement?document.exitFullscreen():$("labbox").requestFullscreen()')+'</div><div id="mount"></div></div>'+lessons.filter(x=>x.s===s&&x.lab===m?.id).map(l=>link('lesson/'+l.key,l.title,'line')).join('')
 const fn=m?.run($('mount'));if(typeof fn==='function')cleanup=fn
}
function handbook(){
 let s=current(),quick=route==='quick'
 $('page').innerHTML=subjectNav(s)+title(nameOf(s),quick?'Ôn nhanh':'Sổ tay kiến thức')+'<div class="row noPrint"><input type="search" id="filter" placeholder="Lọc nội dung" aria-label="Lọc sổ tay"><label><input type="checkbox" id="saved"> Đã lưu</label>'+btn('In','print()')+'</div><div id="entries"></div>'
 let f=()=>{$('entries').innerHTML=lessons.filter(l=>l.s===s&&(!$('saved').checked||db.star[l.key])&&norm(Object.values(l).join(' ')).includes(norm($('filter').value))).map(l=>'<div class="panel"><div class="row spread">'+link('lesson/'+l.key,l.title)+btn(db.star[l.key]?'★ Đã lưu':'☆ Lưu','db.star["'+l.key+'"]=!db.star["'+l.key+'"];save();$("filter").oninput()')+'</div><div class="rule">'+esc(l.formula)+'</div>'+displayMath(l)+'<p class="copy">'+esc(quick?l.method:l.core)+'</p><p class="copy">'+esc(quick?'Dễ nhầm · '+l.trap:l.example)+'</p></div>').join('')||'Không tìm thấy mục phù hợp.'}
 $('saved').onchange=$('filter').oninput=f;f()
}
function knowledge(){
 let s=current()
 $('page').innerHTML=subjectNav(s)+title('Bản đồ kiến thức',nameOf(s))+[...group(lessons.filter(l=>l.s===s),l=>l.chapter)].map(([ch,ls])=>'<h2>'+esc(ch)+'</h2><div style="border-left:2px solid var(--accent);padding-left:20px">'+ls.map(l=>'<details><summary>'+esc(l.title)+'</summary><div class="rule">'+esc(l.formula)+'</div><div class="row">'+link('lesson/'+l.key,'Đọc bài')+link('practice/'+s+'/'+l.key,'Luyện tập')+link('lab/'+s+'-'+l.lab,'Thực hành')+'</div></details>').join('')+'</div>').join('')
}
function findAll(v){
 let n=norm(v).replaceAll(' ','')
 let list=[...lessons.map(l=>['lesson/'+l.key,l.title,l.s,Object.values(l).concat(equations[l.key]||[])]),...labs.map(l=>['lab/'+l.key,l.title,l.s,[]]),...questions.map(q=>['practice/'+q.s+'/one:'+q.key,q.q,q.s,[q.type]])].filter(([u,t,s,a])=>norm([t,nameOf(s),...a].join(' ')).replaceAll(' ','').includes(n))
 $('page').innerHTML=title('Tìm trong sáu môn',list.length+' kết quả')+list.slice(0,80).map(([u,t,s])=>link(u,nameOf(s)+'   /   '+t,'line')).join('')+(list.length>80?'Hãy nhập thêm từ khóa để thu hẹp kết quả.':'')
}
function progress(){
 $('page').innerHTML=title('Theo dõi học tập','Tiến độ')+'<div class="panel scroll"><table><tr><th>Môn</th><th>Đã học</th><th>Đúng / lượt chấm</th><th>Cần ôn</th></tr>'+ids.map(s=>{let [n,v]=stats(s),a=lessons.filter(l=>l.s===s);return '<tr><td>'+link('study/'+s,nameOf(s))+'</td><td>'+a.filter(l=>db.done[l.key]).length+' / '+a.length+'</td><td>'+v+' / '+n+(n?' · '+pct(v,n)+'%':'')+'</td><td>'+weak(s).length+'</td></tr>'}).join('')+'</table></div><div class="split"><div><h2>Lịch sử làm bài</h2>'+db.history.map(h=>link('result/'+h.id,new Date(h.id).toLocaleString('vi-VN')+' · '+nameOf(h.s)+(h.exam?' · Thi':' · Luyện')+' · '+score(h),'line')).join('')+'</div><div><h2>Cần ôn lại</h2>'+reviewList()+'</div></div>'
}
