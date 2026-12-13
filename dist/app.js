const nav=[
['home','Tổng quan','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
['study','Bài học','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14'],
['lab','Phòng thực hành','M8 3h8M10 3v7l-7 11h18l-7-11V3M8 14h8'],
['practice','Luyện tập','M4 4h12v16H4zM9 13l2 2 10-11'],
['exam','Thi thử','M9 2h6M12 2v3M12 8v5l4 2M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0'],
['algo','Thuật toán bổ sung','M5 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 6h6M8 8l3 8M16 8l-3 8'],
['quick','Ôn nhanh','M14 2L4 14h7l-1 8 10-13h-7z'],
['book','Sổ tay','M5 3h14v18l-7-5-7 5z'],
['map','Bản đồ kiến thức','M9 3h6v5H9zM12 8v5M5 16v-3h14v3M2 16h6v5H2zM16 16h6v5h-6z'],
['errors','Sổ câu sai','M4 4h16v16H4zM9 9l6 6M15 9l-6 6'],
['progress','Tiến độ','M4 3v17h17M9 16v-5M14 16V5M19 16V8']]
let route,arg,extra
function render(top=true){
 if(cleanup)cleanup();cleanup=null;clearInterval(clock)
 ;[route,arg,extra]=location.hash.slice(1).split('/');route||='home'
 if(db.session?.exam&&route!=='run'){history.replaceState(null,'','#run');route='run';arg=extra=undefined}
 let s=subjects[arg]?arg:L(arg)?.s||labs.find(x=>x.key===arg)?.s||db.session?.s
 document.body.classList.toggle('dark',!!db.dark)
 document.body.style.setProperty('--accent',color(s))
 const keepSub=new Set(['study','lab','practice','exam','quick','book','map'])
 document.querySelector('aside').classList.remove('open');document.querySelector('aside').innerHTML='<a class="brand" href="#home">STUDYLAB <b>11</b></a><button id="menu" aria-expanded="false">Danh mục ☰</button>'+nav.map(([id,t,d],i)=>(i===6?'<small>Công cụ</small>':'')+'<a class="'+(route===id?'on':'')+'" href="#'+id+(s&&keepSub.has(id)?'/'+s:'')+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+d+'"/></svg>'+t+'</a>').join('')
 const semBar='<div class="sem-bar" role="group" aria-label="Chọn học kì">'+[[1,'Học kì I'],[2,'Học kì II'],[0,'Cả năm']].map(([v,lbl])=>'<button type="button" data-sem="'+v+'" class="'+(db.sem===v?'active':'')+'" onclick="setSem('+v+')"'+(db.session?.exam?' disabled':'')+'>'+lbl+'</button>').join('')+'</div>'
 document.querySelector('header').innerHTML='<input type="search" id="search" aria-label="Tìm kiếm" placeholder="Tìm bài, công thức, thuật toán…   /">'+semBar+link('exam','Tạo đề','action')+btn(db.dark?'Nền sáng':'Nền tối','db.dark=!db.dark;save();render(false)')
 $('menu').onclick=e=>{e.target.setAttribute('aria-expanded',document.querySelector('aside').classList.toggle('open'))};$('search').disabled=!!db.session?.exam
 $('search').oninput=e=>{if(db.session?.exam)return;if(route!=='find'){if(cleanup)cleanup();clearInterval(clock);cleanup=null;history.pushState(null,'','#find');route='find'}findAll(e.target.value)}
 const views={home,study,lesson,lab:labView,algo:algoHub,quick:handbook,book:handbook,map:knowledge,practice:configure,exam:configure,run:play,result,errors:notebook,progress,find:()=>findAll('')}
 $('page').innerHTML=''
 ;(Object.hasOwn(views,route)?views[route]:home)()
 if(!storageOK)$('page').insertAdjacentHTML('afterbegin','<p>Trình duyệt đang chặn lưu dữ liệu. Tiến độ có thể mất khi tải lại.</p>')
 if(top)scrollTo(0,0)
}
function color(s){let c=subjects[s]?.[1]||'#17536a';return db.dark?'color-mix(in srgb,'+c+' 44%,white)':c}
function weak(s,sem=0){return questions.filter(q=>(!s||q.s===s)&&(!sem||inSem(q,sem))&&db.mist[q.key]&&!db.mist[q.key].fixed)}
function reviewList(s){
 let a=[...group(weak(s),q=>q.lid)].sort((a,b)=>b[1].length-a[1].length)
 return a.length?a.slice(0,6).map(([k,v])=>link('lesson/'+k,L(k).title+' · '+v.length+' câu','line')).join('')+link('practice/'+(s||a[0][1][0].s)+'/wrong','Luyện lại câu sai →','line'):'<p class="muted">Chưa có câu sai cần ôn lại.</p>'
}
function algoHub(){
 const algoLessons=lessons.filter(l=>l.extra)
 const algoQs=questions.filter(q=>algoLessons.some(l=>l.key===q.lid))
 $('page').innerHTML=title('Học phần bổ sung · Truy cập từ mọi học kì','Thuật toán đồ thị')+
 '<div class="panel"><p>Tám thuật toán đồ thị cốt lõi (BFS, DFS, Dijkstra, Bellman–Ford, Floyd–Warshall, Prim, Kruskal, DSU) được tổ chức riêng để học sinh có thể ôn luyện xuyên suốt cả năm học mà không làm xáo trộn tiến độ chương trình SGK.</p>'+
 '<div class="row">'+link('lab/informatics-graph','Mở phòng thực hành Đồ thị →','primary')+link('practice/informatics','Luyện tập Tin học','action')+link('book/informatics','Sổ tay Tin học','action')+'</div></div>'+
 '<div class="panel"><h2>Danh sách 8 thuật toán · '+algoLessons.length+' bài · '+algoQs.length+' câu</h2>'+
 algoLessons.map(l=>link('lesson/'+l.key,(db.done[l.key]?'✓ ':'')+l.title+' →','line')).join('')+'</div>'
}
function home(){
 let [n,v]=stats(null,db.sem),last=L(db.last)
 const ls1=lessons.filter(l=>l.sem===1),ls2=lessons.filter(l=>l.sem===2)
 const d1=ls1.filter(l=>db.done[l.key]).length,d2=ls2.filter(l=>db.done[l.key]).length
 let art=Array.from({length:10},(_,i)=>'<polyline stroke="'+(i===4?'#d6fa77':'#75cfc3')+'" opacity="'+(i===4?1:.48)+'" fill="none" stroke-width="'+(i===4?2.3:1)+'" points="'+Array.from({length:241},(_,x)=>x+','+(62+Math.sin(x/26+i*.24)*42*Math.sin(Math.PI*x/240)+i*2-9)).join(' ')+'"/>').join('')
 $('page').innerHTML='<div class="row spread"><div>'+title('Lớp 11   /   '+semLabels[db.sem],'Góc ôn tập')+'</div>'+link('practice','Luyện tập ngay →','primary')+'</div>'+
 (db.session?link('run','Tiếp tục bài luyện đang làm →','line'):'')+
 '<div class="split"><div><div class="panel"><div class="row spread"><small>Sáu môn học · '+semLabels[db.sem]+'</small><small>Tiến độ</small></div>'+ids.map(s=>{
 let ls=lessons.filter(l=>l.s===s&&inSem(l)),qs=questions.filter(q=>q.s===s&&inSem(q)),a=ls.filter(l=>db.done[l.key]).length
 return '<a class="line subject" style="--accent:'+color(s)+'" href="#study/'+s+'"><b>'+esc(subjects[s][2])+'</b><span><strong>'+nameOf(s)+'</strong><span class="sub">'+ls.length+' bài · '+qs.length+' câu</span></span><span class="sub">'+a+' / '+ls.length+' bài'+bar(a,ls.length)+'</span></a>'}).join('')+
 '<div class="sem-summary"><div class="sem-card"><small>Học kì I</small><div><strong>'+pct(d1,ls1.length)+'%</strong> <span class="muted">('+d1+'/'+ls1.length+' bài)</span></div>'+bar(d1,ls1.length)+'</div><div class="sem-card"><small>Học kì II</small><div><strong>'+pct(d2,ls2.length)+'%</strong> <span class="muted">('+d2+'/'+ls2.length+' bài)</span></div>'+bar(d2,ls2.length)+'</div></div></div>'+
 '<div class="row">'+link('book','Tra sổ tay','action')+link('quick','Ôn nhanh','action')+link('map','Bản đồ kiến thức','action')+link('algo','Thuật toán bổ sung','action')+'</div></div>'+
 '<div><div class="hero" style="margin-top:14px"><small>'+(last?'Học tiếp':'Thực hành · Phòng thí nghiệm ảo')+'</small><h2>'+esc(last?.title||'Khám phá trực quan cả năm')+'</h2><svg viewBox="0 0 240 122" aria-label="Các đường sóng lệch pha">'+art+'</svg>'+link(last?'lesson/'+last.key:'lab/'+(db.sem===2?'physics-circuit':'physics'),last?'Mở lại bài →':'Vào phòng thực hành →','primary')+'</div><div class="panel"><small>Kết quả luyện và thi · '+semLabels[db.sem]+'</small><div class="big">'+(n?pct(v,n)+'%':'—')+'</div><p class="muted">'+v+' đúng / '+n+' lượt đã chấm</p>'+link('progress','Xem tiến độ chi tiết →')+'<h3>Cần ôn lại</h3>'+reviewList()+'</div></div></div>'
}
window.onhashchange=()=>render()
window.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();$('search').focus()}})
render()
