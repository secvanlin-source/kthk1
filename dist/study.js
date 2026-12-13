const topicHandbooks={
 math:[
  {title:'Sổ tay Lũy thừa & Lôgarit',sem:2,body:'aᵐ·aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a^(m/n) = ⁿ√(aᵐ) (a > 0).\nlogₐ(MN) = logₐM + logₐN; logₐ(M/N) = logₐM − logₐN; logₐ(Mᵅ) = α·logₐM; logₐb = log_c(b)/log_c(a) (0 < a ≠ 1, M, N > 0).\nVới a > 1: aˣ và logₐx đồng biến (giữ chiều BPT). Với 0 < a < 1: nghịch biến (đổi chiều BPT).',keys:['math-m1','math-m2','math-m3','math-m4']},
  {title:'Sổ tay Hình học không gian (Song song & Vuông góc)',sem:0,body:'d ⊥ (P) ⇔ d vuông góc với hai đường thẳng cắt nhau nằm trong (P).\nĐịnh lí ba đường vuông góc: b ⊂ (P), a ⊄ (P), a′ là hình chiếu của a lên (P) ⇒ b ⊥ a ⇔ b ⊥ a′.\nGóc giữa d và (P) là góc giữa d và hình chiếu d′. Góc phẳng nhị diện tạo bởi hai tia cùng vuông góc giao tuyến tại một điểm.\nThể tích khối chóp V = (1/3)Bh; khối lăng trụ V = Bh.',keys:['math-b12','math-g1','math-g2','math-g3','math-g4','math-g5','math-g6']},
  {title:'Sổ tay Xác suất lớp 11',sem:2,body:'Công thức cộng tổng quát: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Nếu A, B xung khắc (A ∩ B = ∅): P(A ∪ B) = P(A) + P(B).\nBiến cố đối: P(Ā) = 1 − P(A) (dùng cho bài "ít nhất một").\nNếu A, B độc lập: P(A ∩ B) = P(A)·P(B). Độc lập (không ảnh hưởng xác suất) khác hẳn xung khắc (không xảy ra đồng thời).',keys:['math-x1','math-x2','math-x3']},
  {title:'Sổ tay Đạo hàm & Tiếp tuyến',sem:2,body:'(c)′ = 0; (xⁿ)′ = n·xⁿ⁻¹; (√x)′ = 1/(2√x); (1/x)′ = −1/x².\n(sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = 1/cos²x; (cot x)′ = −1/sin²x.\n(eˣ)′ = eˣ; (aˣ)′ = aˣ ln a; (ln x)′ = 1/x; (logₐx)′ = 1/(x ln a).\nQuy tắc: (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²; [f(u(x))]′ = f′(u)·u′(x).\nTiếp tuyến tại M(x₀, y₀): y − y₀ = f′(x₀)(x − x₀). Vận tốc v(t) = s′(t), gia tốc a(t) = v′(t) = s″(t).',keys:['math-d1','math-d2','math-d3','math-d4']}
 ],
 physics:[
  {title:'Sổ tay Điện trường',sem:2,body:'Định luật Coulomb: F = k|q₁q₂|/(εr²), k ≈ 9×10⁹ N·m²/C².\nCường độ điện trường: E = F/|q| (V/m); điện tích điểm E = k|Q|/(εr²); nguyên lí chồng chất E⃗ = E⃗₁ + E⃗₂.\nĐiện trường đều: U = Ed; công lực điện A = qEd = q(V_M − V_N) = qU_MN (không phụ thuộc hình dạng đường đi).\nTụ điện: Q = CU; năng lượng W = ½CU² = ½QU = Q²/(2C). Ghép nối tiếp 1/C = Σ(1/Cᵢ), ghép song song C = ΣCᵢ.',keys:['physics-p16','physics-p17','physics-p18','physics-p19','physics-p20','physics-p21']},
  {title:'Sổ tay Dòng điện & Mạch điện',sem:2,body:'I = Δq/Δt = Snve (A). Định luật Ohm đoạn mạch điện trở: I = U/R; R = ρl/S.\nMắc nối tiếp: R = ΣRᵢ, I bằng nhau. Mắc song song: 1/R = Σ(1/Rᵢ), U bằng nhau.\nĐịnh luật Ohm toàn mạch: I = ℰ/(R_N + r); hiệu điện thế hai cực nguồn U_N = I·R_N = ℰ − I·r.\nCông & công suất: A = UIt, P = UI = I²R = U²/R. Nhiệt lượng Joule–Lenz: Q = I²Rt.',keys:['physics-p22','physics-p23','physics-p24','physics-p25','physics-p26']}
 ],
 chemistry:[
  {title:'Sổ tay Phản ứng hữu cơ lớp 11',sem:2,body:'Alkane (CₙH₂ₙ₊₂): thế halogen (ánh sáng), cracking, reforming, cháy hoàn toàn.\nAlkene (CₙH₂ₙ): cộng H₂/X₂/HX/H₂O (quy tắc Markovnikov: H vào C nhiều H hơn), trùng hợp, làm mất màu KMnO₄ và Br₂.\nAlkyne (CₙH₂ₙ₋₂): cộng 1:1 hoặc 1:2; alk-1-yne tạo kết tủa vàng với AgNO₃/NH₃.\nArene (benzene C₆H₆): dễ thế (Br₂/FeBr₃, HNO₃/H₂SO₄), khó cộng, bền với KMnO₄ thường (toluene phản ứng khi đun nóng).\nAlcohol: tác dụng Na, tách nước tạo alkene/ether, oxi hóa bằng CuO (bậc I → aldehyde, bậc II → ketone). Glycerol hòa tan Cu(OH)₂ tạo phức xanh lam.\nPhenol: tính acid yếu (tác dụng NaOH, không làm đổi màu quỳ tím), tạo kết tủa trắng với nước Br₂.\nAldehyde: tráng bạc (AgNO₃/NH₃), khử Cu(OH)₂/OH⁻ đun nóng tạo kết tủa đỏ gạch Cu₂O. Ketone không tráng bạc.\nCarboxylic acid: làm đỏ quỳ tím, tác dụng kim loại/base/muối carbonate, phản ứng ester hóa thuận nghịch với alcohol (H₂SO₄ đặc, t°).',keys:['chemistry-hc1','chemistry-hc2','chemistry-hc3','chemistry-hc4','chemistry-ap1','chemistry-ap2','chemistry-ap3','chemistry-ca1','chemistry-ca2']},
  {title:'Sổ tay Nhóm chức hữu cơ',sem:0,body:'−X (F, Cl, Br, I): dẫn xuất halogen (R−X).\n−OH gắn C no: alcohol (R−OH, liên kết hydrogen mạnh, nhiệt độ sôi cao).\n−OH gắn trực tiếp vòng benzene: phenol (Ar−OH, tính acid yếu).\n−CHO: aldehyde (R−CHO, đuôi -al). −CO−: ketone (R−CO−R′, đuôi -one).\n−COOH: carboxylic acid (R−COOH, đuôi -oic acid, liên kết hydrogen bền hơn alcohol cùng M).',keys:['chemistry-org','chemistry-ap1','chemistry-ap2','chemistry-ap3','chemistry-ca1','chemistry-ca2']}
 ],
 biology:[
  {title:'Sổ tay Sinh học 11 cả năm',sem:0,body:'1. Trao đổi chất & chuyển hóa năng lượng (HK1): Nước & khoáng (mạch gỗ/rây) → Quang hợp (C3/C4/CAM) → Hô hấp (đường phân, Krebs, chuỗi truyền e) → Tiêu hóa, Trao đổi khí, Tuần hoàn, Miễn dịch, Bài tiết.\n2. Cảm ứng (HK1): Thực vật (hướng động nhờ auxin, ứng động) · Động vật (neuron, xung thần kinh, synapse, cung phản xạ, tập tính).\n3. Sinh trưởng & phát triển (HK2): Thực vật (mô phân sinh đỉnh/bên, sơ cấp/thứ cấp, 5 hormone Auxin/GA/Cytokinin/Ethylene/ABA, quang chu kì) · Động vật (không biến thái, biến thái hoàn toàn/không hoàn toàn, hormone GH/thyroxine/ecdysone/juvenile).\n4. Sinh sản (HK2): Vô tính vs hữu tính · Thực vật có hoa (thụ phấn, thụ tinh kép tạo hợp tử 2n và nội nhũ 3n) · Động vật (thụ tinh trong/ngoài, điều hòa sinh sản).\n5. Tính thống nhất cơ thể sống: Trao đổi chất cung cấp vật chất & ATP cho cảm ứng, sinh trưởng và sinh sản; các hệ cơ quan phối hợp chặt chẽ.',keys:['biology-b1','biology-b4','biology-b14','biology-b19','biology-b20','biology-b24','biology-b26','biology-b28']}
 ],
 english:[
  {title:'Sổ tay Ngữ pháp toàn năm Unit 1–10',sem:0,body:'Unit 1: Past simple (mốc khép lại) vs Present perfect (have/has + V3, liên hệ hiện tại).\nUnit 2: Modals — must / have to (nghĩa vụ) · mustn’t (cấm) ≠ don’t have to (không cần) · should (lời khuyên).\nUnit 3: Stative verbs (know, believe, own → thì đơn) & Linking verbs (look, seem, become + Adj).\nUnit 4: Gerunds (V-ing làm chủ ngữ số ít; sau enjoy, avoid, suggest, giới từ).\nUnit 5: Present participle (V-ing, chủ động) & Past participle clauses (V3/ed, bị động).\nUnit 6: To-infinitive clauses (mục đích; sau the first/last/only/so sánh nhất + N).\nUnit 7: Perfect gerunds (having + V3 làm tân ngữ/sau giới từ nhấn mạnh hành động xảy ra trước) & Perfect participle clauses (Having + V3, S + V).\nUnit 8: Cleft sentences — It is/was + thành phần nhấn mạnh + that/who + phần còn lại.\nUnit 9: Linking words & phrases — nguyên nhân (because of), tương phản (despite/in spite of/however), bổ sung (besides/moreover), kết quả (therefore/as a result).\nUnit 10: Compound nouns (danh từ ghép: ecosystem, wildlife, food chain, nature reserve, greenhouse effect).',keys:['english-u1','english-u2','english-u3','english-u4','english-u5','english-u6','english-u7','english-u8','english-u9','english-u10']}
 ],
 informatics:[
  {title:'Sổ tay SQL cơ bản & thực hành',sem:0,body:'Tạo bảng: CREATE TABLE TenBang (cot1 INT PRIMARY KEY, cot2 TEXT, cot3 INT FOREIGN KEY REFERENCES BangCha(cot)).\nTruy vấn: SELECT cot1, cot2 FROM Bang1 JOIN Bang2 ON Bang1.khoa = Bang2.khoa WHERE dieu_kien ORDER BY cot DESC.\nCập nhật: INSERT INTO Bang VALUES (...); UPDATE Bang SET cot = gt WHERE dieu_kien; DELETE FROM Bang WHERE dieu_kien.\nMở rộng ôn tập: GROUP BY cot kèm hàm tổng hợp COUNT(*), SUM(cot), AVG(cot), MIN(cot), MAX(cot).',keys:['informatics-b14','informatics-b17','informatics-b19','informatics-b21']},
  {title:'Sổ tay 8 Thuật toán đồ thị (Bổ sung)',sem:0,body:'BFS (hàng đợi): đường đi ngắn nhất đồ thị không trọng số, O(V+E).\nDFS (ngăn xếp/đệ quy): duyệt sâu, liên thông, tìm chu trình, O(V+E).\nDijkstra (trọng số không âm): đường đi ngắn nhất từ 1 nguồn, O((V+E) log V).\nBellman–Ford (nhận cạnh âm): duyệt V−1 lượt, phát hiện chu trình âm, O(VE).\nFloyd–Warshall: mọi cặp đỉnh, D[i][j] = min(D[i][j], D[i][k]+D[k][j]), O(V³).\nPrim & Kruskal (kèm DSU): cây khung nhỏ nhất (MST) đồ thị vô hướng liên thông.',keys:['informatics-g1','informatics-g2','informatics-g3','informatics-g4','informatics-g5','informatics-g6','informatics-g7','informatics-g8']}
 ]
}
function current(){return subjects[arg]?arg:'math'}
function study(){
 let s=current(),ls=lessons.filter(l=>l.s===s&&inSem(l))
 $('page').innerHTML=subjectNav(s)+title('Chương trình ôn tập · '+semLabels[db.sem],nameOf(s))+'<div class="row">'+link('lab/'+s,'Phòng thực hành','primary')+link('quick/'+s,'Ôn nhanh','action')+link('practice/'+s,'Luyện theo bài','action')+(s==='informatics'?link('algo','Thuật toán bổ sung','action'):'')+'</div>'+[...group(ls,l=>l.chapter)].map(([ch,items])=>'<div class="panel"><h2>'+semBadge(items[0].sem)+esc(ch)+'</h2>'+items.map(l=>link('lesson/'+l.key,(db.done[l.key]?'✓ ':'')+l.title+'  →','line')).join('')+'</div>').join('')
}
function lesson(){
 let l=L(arg);if(!l)return study()
 db.last=l.key;save()
 let s=l.s,ls=lessons.filter(x=>x.s===s&&inSem(x,l.sem||db.sem)),q=questions.find(x=>x.lid===l.key),a=l.s+'-'+l.lab
 const rel=relatedOf(l.key)
 $('page').innerHTML=link('study/'+s,nameOf(s))+'  /  '+semBadge(l.sem)+esc(l.chapter)+'<div class="split"><article><h1>'+esc(l.title)+'</h1><div class="row">'+['Tất cả','Cơ bản','Vững vàng','Nâng cao'].map((x,i)=>btn(x,'db.tier='+i+';save();render(false)',db.tier===i?'active':'')).join('')+'</div><h2>Hiểu trong 30 giây</h2><p class="copy">'+fmt(l.intro)+'</p>'+
 (!db.tier||db.tier===1?'<h2>Bản chất</h2><div class="copy">'+fmt(l.core)+'</div>':'')+
 '<div class="rule">'+fmt(l.formula)+'</div>'+displayMath(l)+link('lab/'+(labs.some(x=>x.key===a)?a:s),'Thực hành tương tác →','primary')+
 (!db.tier||db.tier===2?'<h2>Phương pháp</h2><p class="copy">'+fmt(l.method)+'</p><h2>Ví dụ có lời giải</h2><div class="copy">'+fmt(l.example)+'</div><div class="tip"><b>Bẫy thường gặp</b>\n'+fmt(l.trap)+'</div>':'')+
 (!db.tier||db.tier===3?'<h2>Mở rộng · Nâng cao</h2><div class="copy">'+fmt(l.advanced)+'</div>':'')+(l.html||'')+
 (q?'<h2>Kiểm tra nhanh</h2><p class="copy">'+fmt(q.q)+'</p>'+(q.options?q.options.map(fmt).join('   /   '):'')+'<details><summary>Đối chiếu lời giải</summary>'+solution(q)+'</details>':'')+
 '<h2>Chốt lại</h2><p class="copy">'+fmt(l.formula)+'</p>'+
 (rel.length?'<div class="cross-links"><h3>Kiến thức liên kết</h3>'+rel.map(r=>'<div class="line">'+semBadge(r.lesson.sem)+link('lesson/'+r.lesson.key,nameOf(r.lesson.s)+' · '+r.lesson.title)+'<div class="sub">'+esc(r.why)+'</div></div>').join('')+'</div>':'')+
 '<div class="row" style="margin-top:14px">'+btn(db.done[arg]?'✓ Đã học xong':'Đánh dấu đã học','remember(arg)','primary')+star(arg)+link('practice/'+s+'/'+arg,'Luyện bài này')+'</div></article><div class="panel sticky"><small>Trong môn này ('+semTag(l.sem)+')</small>'+ls.map(x=>link('lesson/'+x.key,x.title,'line '+(x===l?'sel':''))).join('')+'</div></div>'
}
function labView(){
 let m=labs.find(x=>x.key===arg),s=m?.s||current()
 let list=labs.filter(x=>x.s===s&&inSem(x))
 if(m&&!list.includes(m))list=labs.filter(x=>x.s===s)
 if(!list.length)list=labs.filter(x=>x.s===s)
 m||=list[0]
 $('page').innerHTML=subjectNav(s)+title('Phòng thực hành · '+semLabels[db.sem],nameOf(s))+'<div class="tabs">'+list.map(x=>link('lab/'+x.key,(x.sem?'['+semTag(x.sem)+'] ':'')+x.title,x===m?'sel':'')).join('')+'</div><div id="labbox" class="panel"><div class="row spread"><h2>'+esc(m?.title)+'</h2>'+btn('Toàn màn hình','document.fullscreenElement?document.exitFullscreen():$("labbox").requestFullscreen()')+'</div><div id="mount"></div></div>'+lessons.filter(x=>x.s===s&&x.lab===m?.id).map(l=>link('lesson/'+l.key,semTag(l.sem)+' · '+l.title,'line')).join('')
 const fn=m?.run($('mount'));if(typeof fn==='function')cleanup=fn
}
function handbook(){
 let s=current(),quick=route==='quick'
 const guides=(topicHandbooks[s]||[]).filter(g=>inSem(g))
 $('page').innerHTML=subjectNav(s)+title(nameOf(s)+' · '+semLabels[db.sem],quick?'Ôn nhanh':'Sổ tay kiến thức')+'<div class="row noPrint"><input type="search" id="filter" placeholder="Lọc nội dung" aria-label="Lọc sổ tay"><label><input type="checkbox" id="saved"> Đã lưu</label>'+btn('In','print()')+'</div>'+
 (!quick&&guides.length?'<div class="panel"><small>Sổ tay chuyên đề HK1–HK2</small>'+guides.map(g=>'<details open><summary>'+semBadge(g.sem)+esc(g.title)+'</summary><div class="rule">'+fmt(g.body)+'</div><div class="row">'+g.keys.filter(k=>L(k)).map(k=>link('lesson/'+k,'→ '+L(k).title)).join('')+'</div></details>').join('')+'</div>':'')+
 '<div id="entries"></div>'
 let f=()=>{$('entries').innerHTML=lessons.filter(l=>l.s===s&&inSem(l)&&(!$('saved').checked||db.star[l.key])&&norm(Object.values(l).join(' ')).includes(norm($('filter').value))).map(l=>'<div class="panel"><div class="row spread"><span>'+semBadge(l.sem)+link('lesson/'+l.key,l.title)+'</span>'+btn(db.star[l.key]?'★ Đã lưu':'☆ Lưu','db.star["'+l.key+'"]=!db.star["'+l.key+'"];save();$("filter").oninput()')+'</div><div class="rule">'+fmt(l.formula)+'</div>'+displayMath(l)+'<p class="copy">'+fmt(quick?l.method:l.core)+'</p><p class="copy">'+fmt(quick?'Dễ nhầm · '+l.trap:l.example)+'</p></div>').join('')||'Không tìm thấy mục phù hợp.'}
 $('saved').onchange=$('filter').oninput=f;f()
}
function knowledge(){
 let s=current(),ls=lessons.filter(l=>l.s===s&&inSem(l))
 const rels=crossLinks.filter(c=>L(c.from)&&L(c.to)&&(L(c.from).s===s||L(c.to).s===s))
 $('page').innerHTML=subjectNav(s)+title('Bản đồ kiến thức · '+semLabels[db.sem],nameOf(s))+[...group(ls,l=>l.chapter)].map(([ch,items])=>'<h2>'+semBadge(items[0].sem)+esc(ch)+'</h2><div style="border-left:2px solid var(--accent);padding-left:20px">'+items.map(l=>'<details><summary>'+esc(l.title)+'</summary><div class="rule">'+fmt(l.formula)+'</div><div class="row">'+link('lesson/'+l.key,'Đọc bài')+link('practice/'+s+'/'+l.key,'Luyện tập')+link('lab/'+s+'-'+l.lab,'Thực hành')+'</div></details>').join('')+'</div>').join('')+
 (rels.length?'<div class="cross-links"><h2>Liên kết liên kì & liên môn</h2>'+rels.map(c=>'<div class="line">'+semBadge(L(c.from).sem)+link('lesson/'+c.from,nameOf(L(c.from).s)+' · '+L(c.from).title)+' → '+semBadge(L(c.to).sem)+link('lesson/'+c.to,nameOf(L(c.to).s)+' · '+L(c.to).title)+'<div class="sub">'+esc(c.why)+'</div></div>').join('')+'</div>':'')
}
let searchSem=0
function findAll(v,semFilter=searchSem){
 searchSem=+semFilter
 let n=norm(v).replaceAll(' ','')
 let all=[
  ...lessons.map(l=>({u:'lesson/'+l.key,t:l.title,s:l.s,sem:l.sem,ch:l.chapter,kind:'Bài học',bag:Object.values(l).concat(equations[l.key]||[])})),
  ...labs.map(l=>({u:'lab/'+l.key,t:l.title,s:l.s,sem:l.sem,ch:'Phòng thực hành',kind:'Thực hành',bag:[l.id]})),
  ...questions.map(q=>({u:'practice/'+q.s+'/one:'+q.key,t:q.q,s:q.s,sem:q.sem,ch:L(q.lid)?.chapter||'',kind:'Câu hỏi · '+q.type,bag:[q.type,q.answer,q.solution]}))
 ]
 let list=all.filter(x=>(!searchSem||!x.sem||x.sem===searchSem)&&norm([x.t,nameOf(x.s),x.ch,x.kind,...x.bag].join(' ')).replaceAll(' ','').includes(n))
 $('page').innerHTML=title('Tìm trong cả năm · Sáu môn',list.length+' kết quả')+
 '<div class="row" style="margin-bottom:14px">'+[[0,'Tất cả'],[1,'Học kì I'],[2,'Học kì II']].map(([sv,lbl])=>'<button type="button" class="'+(searchSem===sv?'active':'')+'" onclick="findAll($(\'search\').value,'+sv+')">'+lbl+'</button>').join('')+'</div>'+
 list.slice(0,80).map(x=>'<a class="line" href="#'+esc(x.u)+'">'+semBadge(x.sem)+'<span class="muted">'+esc(nameOf(x.s))+' · '+esc(x.ch)+' · '+esc(x.kind)+'</span><br><strong>'+fmt(x.t)+'</strong></a>').join('')+
 (list.length>80?'<p class="muted">Hãy nhập thêm từ khóa để thu hẹp kết quả.</p>':'')
}
function progress(){
 const ls1All=lessons.filter(l=>l.sem===1),ls2All=lessons.filter(l=>l.sem===2)
 const d1All=ls1All.filter(l=>db.done[l.key]).length,d2All=ls2All.filter(l=>db.done[l.key]).length
 $('page').innerHTML=title('Theo dõi học tập cả năm','Tiến độ')+
 '<div class="sem-summary" style="margin-bottom:16px"><div class="panel"><small>Tổng tiến độ Học kì I</small><div class="big">'+pct(d1All,ls1All.length)+'%</div><p class="muted">'+d1All+' / '+ls1All.length+' bài</p>'+bar(d1All,ls1All.length)+'</div><div class="panel"><small>Tổng tiến độ Học kì II</small><div class="big">'+pct(d2All,ls2All.length)+'%</div><p class="muted">'+d2All+' / '+ls2All.length+' bài</p>'+bar(d2All,ls2All.length)+'</div></div>'+
 '<div class="panel scroll"><table><tr><th>Môn</th><th>HK1 (đã học)</th><th>HK2 (đã học)</th><th>Cả năm</th><th>Tỉ lệ đúng</th><th>Cần ôn</th></tr>'+ids.map(s=>{
  let [n,v]=stats(s),a=lessons.filter(l=>l.s===s),a1=a.filter(l=>l.sem===1),a2=a.filter(l=>l.sem===2)
  let d=a.filter(l=>db.done[l.key]).length,d1=a1.filter(l=>db.done[l.key]).length,d2=a2.filter(l=>db.done[l.key]).length
  return '<tr><td>'+link('study/'+s,nameOf(s))+'</td><td>'+d1+' / '+a1.length+' ('+pct(d1,a1.length)+'%)</td><td>'+d2+' / '+a2.length+' ('+pct(d2,a2.length)+'%)</td><td>'+d+' / '+a.length+' ('+pct(d,a.length)+'%)</td><td>'+v+' / '+n+(n?' · '+pct(v,n)+'%':'')+'</td><td>'+weak(s).length+'</td></tr>'
 }).join('')+'</table>'+
 '<details><summary>Chi tiết tiến độ theo từng chương</summary>'+ids.map(s=>'<h3>'+nameOf(s)+'</h3>'+[...group(lessons.filter(l=>l.s===s),l=>l.chapter)].map(([ch,items])=>{const done=items.filter(l=>db.done[l.key]).length;return '<div class="row spread"><span>'+semBadge(items[0].sem)+esc(ch)+'</span><b>'+done+' / '+items.length+' bài</b></div>'+bar(done,items.length)}).join('')).join('')+'</details></div>'+
 '<div class="split"><div><h2>Lịch sử làm bài</h2>'+(db.history.map(h=>link('result/'+h.id,new Date(h.id).toLocaleString('vi-VN')+' · '+nameOf(h.s)+(h.exam?' · Thi'+(h.scopeLabel?' ('+h.scopeLabel+')':''):' · Luyện')+' · '+score(h),'line')).join('')||'<p class="muted">Chưa có bài làm nào.</p>')+'</div><div><h2>Cần ôn lại</h2>'+reviewList()+'</div></div>'
}
