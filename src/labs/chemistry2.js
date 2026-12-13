(()=>{
const ink='var(--ink)',blue='var(--accent)',orange='#c46b24',green='#159481',red='#c0392b'
const svg=(s,t,h=250,w=620)=>'<svg role="img" aria-label="'+t+'" viewBox="0 0 '+w+' '+h+'" style="display:block;margin:10px auto;width:100%;max-width:'+Math.round(w*1.25)+'px">'+s+'</svg>'

// 1. Hydrocarbon & Isomer Viewer
lab('chemistry','hydro','Hydrocarbon · Mô hình liên kết & Đồng phân cis–trans',el=>{
 const mols=[
  {name:'Alkane · Propane (C₃H₈)',formula:'CH₃−CH₂−CH₃',bond:'Chỉ có liên kết đơn C−C và C−H (σ bền)',rxn:'Thế halogen (ánh sáng), cracking, cháy hoàn toàn cho n(H₂O) > n(CO₂).',
   draw:()=>'<line x1="150" y1="150" x2="310" y2="95" stroke="'+ink+'" stroke-width="4"/><line x1="310" y1="95" x2="470" y2="150" stroke="'+ink+'" stroke-width="4"/>'+
    [[150,150,'CH₃'],[310,95,'CH₂'],[470,150,'CH₃']].map(([x,y,t])=>'<circle cx="'+x+'" cy="'+y+'" r="28" fill="'+blue+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="white" font-weight="700" font-size="14">'+t+'</text>').join('')+
    '<text x="310" y="215" text-anchor="middle" fill="var(--muted)" font-size="13">Góc liên kết tứ diện ≈ 109,5° · Mạch carbon gấp khúc</text>'},
  {name:'Alkene · cis-But-2-ene (C₄H₈)',formula:'cis-CH₃−CH=CH−CH₃',bond:'1 liên kết đôi C=C (1 σ + 1 π); hai nhóm −CH₃ nằm CÙNG PHÍA mặt phẳng nối đôi',rxn:'Cộng H₂, Br₂, HX (Markovnikov), trùng hợp, làm mất màu KMnO₄ ở nhiệt độ thường.',
   draw:()=>'<line x1="230" y1="126" x2="390" y2="126" stroke="'+orange+'" stroke-width="4"/><line x1="230" y1="138" x2="390" y2="138" stroke="'+orange+'" stroke-width="4"/>'+
    '<line x1="230" y1="132" x2="150" y2="68" stroke="'+ink+'" stroke-width="3"/><line x1="390" y1="132" x2="470" y2="68" stroke="'+ink+'" stroke-width="3"/>'+
    '<line x1="230" y1="132" x2="165" y2="195" stroke="var(--muted)" stroke-width="2.5"/><line x1="390" y1="132" x2="455" y2="195" stroke="var(--muted)" stroke-width="2.5"/>'+
    '<circle cx="230" cy="132" r="22" fill="'+blue+'"/><text x="230" y="137" text-anchor="middle" fill="white" font-weight="700">C</text>'+
    '<circle cx="390" cy="132" r="22" fill="'+blue+'"/><text x="390" y="137" text-anchor="middle" fill="white" font-weight="700">C</text>'+
    '<circle cx="150" cy="68" r="24" fill="'+green+'"/><text x="150" y="73" text-anchor="middle" fill="white" font-size="13" font-weight="700">CH₃</text>'+
    '<circle cx="470" cy="68" r="24" fill="'+green+'"/><text x="470" y="73" text-anchor="middle" fill="white" font-size="13" font-weight="700">CH₃</text>'+
    '<circle cx="165" cy="195" r="16" fill="var(--line)"/><text x="165" y="200" text-anchor="middle" fill="'+ink+'" font-size="13">H</text>'+
    '<circle cx="455" cy="195" r="16" fill="var(--line)"/><text x="455" y="200" text-anchor="middle" fill="'+ink+'" font-size="13">H</text>'},
  {name:'Alkene · trans-But-2-ene (C₄H₈)',formula:'trans-CH₃−CH=CH−CH₃',bond:'1 liên kết đôi C=C không xoay tự do; hai nhóm −CH₃ nằm KHÁC PHÍA',rxn:'Đồng phân hình học có tính chất vật lí (nhiệt độ sôi, nóng chảy) khác cis-but-2-ene.',
   draw:()=>'<line x1="230" y1="126" x2="390" y2="126" stroke="'+orange+'" stroke-width="4"/><line x1="230" y1="138" x2="390" y2="138" stroke="'+orange+'" stroke-width="4"/>'+
    '<line x1="230" y1="132" x2="150" y2="68" stroke="'+ink+'" stroke-width="3"/><line x1="390" y1="132" x2="470" y2="195" stroke="'+ink+'" stroke-width="3"/>'+
    '<line x1="230" y1="132" x2="165" y2="195" stroke="var(--muted)" stroke-width="2.5"/><line x1="390" y1="132" x2="455" y2="68" stroke="var(--muted)" stroke-width="2.5"/>'+
    '<circle cx="230" cy="132" r="22" fill="'+blue+'"/><text x="230" y="137" text-anchor="middle" fill="white" font-weight="700">C</text>'+
    '<circle cx="390" cy="132" r="22" fill="'+blue+'"/><text x="390" y="137" text-anchor="middle" fill="white" font-weight="700">C</text>'+
    '<circle cx="150" cy="68" r="24" fill="'+green+'"/><text x="150" y="73" text-anchor="middle" fill="white" font-size="13" font-weight="700">CH₃</text>'+
    '<circle cx="470" cy="195" r="24" fill="'+green+'"/><text x="470" y="200" text-anchor="middle" fill="white" font-size="13" font-weight="700">CH₃</text>'+
    '<circle cx="165" cy="195" r="16" fill="var(--line)"/><text x="165" y="200" text-anchor="middle" fill="'+ink+'" font-size="13">H</text>'+
    '<circle cx="455" cy="68" r="16" fill="var(--line)"/><text x="455" y="73" text-anchor="middle" fill="'+ink+'" font-size="13">H</text>'},
  {name:'Alkyne · Ethyne / Acetylene (C₂H₂)',formula:'H−C≡C−H',bond:'1 liên kết ba C≡C (1 σ + 2 π) thẳng hàng (góc 180°) ⇒ không có đồng phân cis–trans',rxn:'Cộng tối đa 2 mol Br₂/H₂; alk-1-yne tạo kết tủa vàng với AgNO₃/NH₃.',
   draw:()=>'<line x1="120" y1="125" x2="230" y2="125" stroke="'+ink+'" stroke-width="3"/><line x1="390" y1="125" x2="500" y2="125" stroke="'+ink+'" stroke-width="3"/>'+
    '<line x1="230" y1="115" x2="390" y2="115" stroke="'+red+'" stroke-width="3.2"/><line x1="230" y1="125" x2="390" y2="125" stroke="'+red+'" stroke-width="3.2"/><line x1="230" y1="135" x2="390" y2="135" stroke="'+red+'" stroke-width="3.2"/>'+
    '<circle cx="120" cy="125" r="18" fill="var(--line)"/><text x="120" y="130" text-anchor="middle" fill="'+ink+'">H</text>'+
    '<circle cx="230" cy="125" r="24" fill="'+blue+'"/><text x="230" y="130" text-anchor="middle" fill="white" font-weight="700">C</text>'+
    '<circle cx="390" cy="125" r="24" fill="'+blue+'"/><text x="390" y="130" text-anchor="middle" fill="white" font-weight="700">C</text>'+
    '<circle cx="500" cy="125" r="18" fill="var(--line)"/><text x="500" y="130" text-anchor="middle" fill="'+ink+'">H</text>'},
  {name:'Arene · Benzene (C₆H₆)',formula:'Vòng thơm 6 cạnh phẳng',bond:'6 liên kết C−C bằng nhau nhờ hệ electron π giải tỏa đều (vòng tròn giữa lục giác)',rxn:'Dễ thế (Br₂/FeBr₃, HNO₃/H₂SO₄), khó cộng, bền với KMnO₄ ở điều kiện thường.',
   draw:()=>{
    const pts=Array.from({length:6},(_,i)=>{const a=i*Math.PI/3-Math.PI/2;return [310+72*Math.cos(a),125+72*Math.sin(a)]})
    return '<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+blue+'" stroke-width="3.5"/>'+
     '<circle cx="310" cy="125" r="44" fill="none" stroke="'+orange+'" stroke-width="2.5" stroke-dasharray="6 4"/>'+
     pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+blue+'"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="white" font-size="11" font-weight="700">CH</text>').join('')
   }}
 ]
 el.innerHTML='<div class="row"><label>Chọn phân tử <select id="hc-sel">'+mols.map((m,i)=>'<option value="'+i+'">'+m.name+'</option>').join('')+'</select></label></div><div id="hc-view"></div>'+
 '<details><summary>Bảng so sánh phản ứng đặc trưng 4 nhóm Hydrocarbon</summary><div class="scroll"><table><tr><th>Nhóm</th><th>Công thức chung</th><th>Nước Br₂</th><th>KMnO₄ (thường)</th><th>AgNO₃/NH₃</th></tr><tr><td>Alkane</td><td>CₙH₂ₙ₊₂</td><td>Không (tối)</td><td>Không</td><td>Không</td></tr><tr><td>Alkene</td><td>CₙH₂ₙ</td><td>Mất màu (1:1)</td><td>Mất màu</td><td>Không</td></tr><tr><td>Alk-1-yne</td><td>CₙH₂ₙ₋₂</td><td>Mất màu (1:2)</td><td>Mất màu</td><td>Kết tủa vàng nhạt</td></tr><tr><td>Benzene</td><td>C₆H₆</td><td>Không</td><td>Không</td><td>Không</td></tr></table></div></details>'
 function draw(){
  const m=mols[+$('hc-sel').value]
  $('hc-view').innerHTML=svg(m.draw(),'Mô hình cấu tạo '+m.name,245)+'<div class="rule"><b>'+m.name+'</b> · '+m.formula+'\nĐặc điểm liên kết: '+m.bond+'\nPhản ứng đặc trưng: '+m.rxn+'</div>'
 }
 $('hc-sel').onchange=draw;draw()
},2)

// 2. Functional Group & Hydrogen Bond Lab
lab('chemistry','alcohol','Nhóm chức, Liên kết Hydrogen & Nhiệt độ sôi',el=>{
 const bars=[
  {name:'Propane (M=44)',bp:-42,hb:'Không có liên kết H',col:'var(--muted)'},
  {name:'Dimethyl ether (M=46)',bp:-24,hb:'Không có liên kết H giữa phân tử cùng loại',col:orange},
  {name:'Ethanal (M=44)',bp:20,hb:'Phân cực >C=O nhưng không có H−O',col:'#7d6608'},
  {name:'Ethanol (M=46)',bp:78,hb:'Có liên kết H giữa các nhóm −OH',col:blue},
  {name:'Acetic acid (M=60)',bp:118,hb:'Liên kết H vòng đôi bền vững giữa các −COOH',col:green},
  {name:'Phenol (M=94)',bp:182,hb:'Liên kết H + vòng thơm khối lượng lớn',col:red}
 ]
 const maxH=230
 let chart='<line x1="50" y1="180" x2="590" y2="180" stroke="'+ink+'"/><text x="42" y="184" text-anchor="end" font-size="11" fill="'+ink+'">0°C</text>'
 bars.forEach((b,i)=>{
  const x=62+i*88,h=Math.abs(b.bp)*0.78,y=b.bp>=0?180-h:180
  chart+='<rect x="'+x+'" y="'+y+'" width="56" height="'+h+'" fill="'+b.col+'" rx="3"/>'
  chart+='<text x="'+(x+28)+'" y="'+(b.bp>=0?y-6:y+h+14)+'" text-anchor="middle" font-size="12" font-weight="700" fill="'+ink+'">'+b.bp+'°C</text>'
  chart+='<text x="'+(x+28)+'" y="238" text-anchor="middle" font-size="11" fill="var(--muted)">'+b.name.split(' ')[0]+'</text>'
 })
 // H-bond SVG between two ethanol molecules
 const hbSvg='<text x="90" y="65" font-size="16" font-weight="700" fill="'+blue+'">C₂H₅ − O</text><text x="180" y="65" font-size="16" font-weight="700" fill="'+red+'">− H</text>'+
  '<line x1="215" y1="60" x2="295" y2="60" stroke="'+green+'" stroke-width="3" stroke-dasharray="6 5"/><text x="255" y="45" text-anchor="middle" font-size="12" fill="'+green+'">Liên kết H</text>'+
  '<text x="305" y="65" font-size="16" font-weight="700" fill="'+blue+'">O(δ−) − C₂H₅</text><text x="305" y="96" font-size="14" fill="'+red+'">| H(δ+)</text>'
 el.innerHTML='<p>So sánh ảnh hưởng của liên kết hydrogen đến nhiệt độ sôi các hợp chất hữu cơ có khối lượng phân tử gần tương đương.</p>'+
  svg(hbSvg,'Mô hình liên kết hydrogen giữa các phân tử ethanol',115)+
  svg(chart,'Biểu đồ nhiệt độ sôi các nhóm chức hữu cơ',250)+
  '<div class="grid"><div class="panel"><h3>Alcohol (R−OH)</h3><p>Nhóm −OH gắn vào carbon no. Tác dụng Na giải phóng H₂, <b>không</b> tác dụng dung dịch NaOH. Polyalcohol có −OH kề (glycerol) tạo phức xanh lam với Cu(OH)₂.</p></div>'+
  '<div class="panel"><h3>Phenol (C₆H₅−OH)</h3><p>Nhóm −OH gắn trực tiếp vòng benzene. Có tính acid yếu: tác dụng Na <b>và</b> dung dịch NaOH, không đổi màu quỳ tím, tạo kết tủa trắng ngay với nước Br₂.</p></div></div>'
},2)

// 3. Carbonyl & Carboxylic Acid Safe Observation Lab
lab('chemistry','carbonyl','Nhận biết Aldehyde, Ketone & Carboxylic acid (Mô phỏng an toàn)',el=>{
 const subs=[
  {id:'ethanal',name:'Ethanal (CH₃CHO · Aldehyde)'},
  {id:'acetone',name:'Acetone (CH₃COCH₃ · Ketone)'},
  {id:'acetic',name:'Acetic acid (CH₃COOH · Carboxylic acid)'},
  {id:'ethanol',name:'Ethanol (C₂H₅OH · Alcohol)'},
  {id:'phenol',name:'Phenol (C₆H₅OH)'}
 ]
 const reagents=[
  {id:'litmus',name:'Giấy quỳ tím'},
  {id:'na2co3',name:'Dung dịch Na₂CO₃'},
  {id:'tollens',name:'Thuốc thử Tollens [Ag(NH₃)₂]OH (t°)'},
  {id:'cuoh2',name:'Cu(OH)₂ / OH⁻ đun nóng'},
  {id:'br2',name:'Nước bromine (Br₂)'}
 ]
 const obs={
  ethanal:{litmus:['Không đổi màu','Aldehyde trung tính.'],na2co3:['Không hiện tượng','Không có tính acid mạnh hơn H₂CO₃.'],tollens:['Lớp bạc sáng bám thành ống (Ag↓)','CH₃CHO + 2[Ag(NH₃)₂]OH → CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O.'],cuoh2:['Kết tủa đỏ gạch (Cu₂O↓)','Aldehyde khử Cu(OH)₂ trong môi trường kiềm nóng tạo Cu₂O đỏ gạch.'],br2:['Làm mất màu nước Br₂','CH₃CHO + Br₂ + H₂O → CH₃COOH + 2HBr.']},
  acetone:{litmus:['Không đổi màu','Ketone trung tính.'],na2co3:['Không hiện tượng','Không phản ứng với muối carbonate.'],tollens:['Không hiện tượng','Ketone KHÔNG có phản ứng tráng bạc (khác biệt cốt lõi với aldehyde!).'],cuoh2:['Không tạo kết tủa đỏ gạch','Ketone không bị oxi hóa bởi Cu(OH)₂/OH⁻.'],br2:['Không làm mất màu ngay','Ketone bền hơn aldehyde trước nước Br₂.']},
  acetic:{litmus:['Chuyển sang màu đỏ','CH₃COOH phân li một phần tạo H⁺ (tính acid yếu).'],na2co3:['Sủi bọt khí không màu (CO₂↑)','2CH₃COOH + Na₂CO₃ → 2CH₃COONa + CO₂↑ + H₂O.'],tollens:['Không tráng bạc (riêng HCOOH có!)','CH₃COOH không có nhóm −CHO.'],cuoh2:['Hòa tan Cu(OH)₂ thành dung dịch xanh lam','Phản ứng acid–base tạo muối (CH₃COO)₂Cu tan màu xanh lam.'],br2:['Không làm mất màu','Nhóm −COOH no không cộng hay khử Br₂.']},
  ethanol:{litmus:['Không đổi màu','Alcohol trung tính.'],na2co3:['Không hiện tượng','Không có tính acid đẩy được CO₂.'],tollens:['Không hiện tượng','Alcohol không tráng bạc.'],cuoh2:['Không hòa tan Cu(OH)₂','Ethanol đơn chức (chỉ polyalcohol có −OH kề như glycerol mới hòa tan tạo phức xanh lam).'],br2:['Không làm mất màu','Không có nối đôi hay nhóm −CHO.']},
  phenol:{litmus:['Không đổi màu','Tính acid của phenol quá yếu để làm đỏ quỳ tím.'],na2co3:['Không sủi bọt khí CO₂','C₆H₅OH + Na₂CO₃ → C₆H₅ONa + NaHCO₃ (không tạo khí CO₂).'],tollens:['Không hiện tượng','Không có nhóm −CHO.'],cuoh2:['Không phản ứng đặc trưng','Không có nhóm −OH kề hay −CHO.'],br2:['Xuất hiện kết tủa trắng','C₆H₅OH + 3Br₂ → 2,4,6-tribromophenol↓ (trắng) + 3HBr.']}
 }
 el.innerHTML='<p class="muted">Mô phỏng lí thuyết hiện tượng nhận biết theo SGK Hóa học 11. Không hướng dẫn pha chế hay tự thao tác hóa chất ngoài phòng thí nghiệm có giám sát.</p>'+
  '<div class="row"><label>Mẫu chất <select id="cb-sub">'+subs.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join('')+'</select></label>'+
  '<label>Thuốc thử <select id="cb-re">'+reagents.map(r=>'<option value="'+r.id+'">'+r.name+'</option>').join('')+'</select></label></div><div id="cb-out"></div>'
 function draw(){
  const s=$('cb-sub').value,r=$('cb-re').value,[phen,eq]=obs[s][r]
  const color=phen.includes('đỏ gạch')?'#b03a2e':phen.includes('bạc')?'#7f8c8d':phen.includes('trắng')?'#d5dbdb':phen.includes('xanh lam')?'#1f618d':phen.includes('đỏ')?'#c0392b':phen.includes('Sủi bọt')?'#159481':'var(--line)'
  const tube='<rect x="275" y="25" width="70" height="145" rx="30" fill="none" stroke="'+ink+'" stroke-width="3"/><rect x="280" y="95" width="60" height="70" rx="22" fill="'+color+'" fill-opacity="0.55"/><text x="310" y="195" text-anchor="middle" font-size="14" font-weight="700" fill="'+ink+'">'+esc(phen)+'</text>'
  $('cb-out').innerHTML=svg(tube,'Minh họa hiện tượng nhận biết',215)+'<div class="rule"><b>Hiện tượng:</b> '+esc(phen)+'\n<b>Giải thích & Phương trình:</b> '+esc(eq)+'</div>'
 }
 $('cb-sub').onchange=$('cb-re').onchange=draw;draw()
},2)

// 4. Organic Chemistry Map & IUPAC Naming Checker
lab('chemistry','orgmap','Bản đồ Hóa hữu cơ & Kiểm tra danh pháp IUPAC',el=>{
 const nodes=[
  {id:'alkane',x:90,y:65,label:'Alkane',sub:'CₙH₂ₙ₊₂',info:'Chỉ liên kết đơn. Phản ứng thế halogen (as) → Dẫn xuất halogen; cracking → Alkene.'},
  {id:'alkene',x:290,y:65,label:'Alkene',sub:'CₙH₂ₙ (C=C)',info:'Cộng H₂O (H⁺, t°) → Alcohol; Cộng HX → Dẫn xuất halogen; Trùng hợp → Polymer.'},
  {id:'halogen',x:90,y:190,label:'Dẫn xuất X',sub:'R−X',info:'Thủy phân (NaOH/H₂O, t°) → Alcohol; Tách HX (KOH/C₂H₅OH, t°) → Alkene.'},
  {id:'alcohol',x:290,y:190,label:'Alcohol',sub:'R−OH',info:'Tách nước (H₂SO₄ đặc, 170°C) → Alkene; Oxi hóa bằng CuO (t°) → Aldehyde (bậc I) / Ketone (bậc II).'},
  {id:'carbonyl',x:490,y:65,label:'Aldehyde / Ketone',sub:'−CHO / >C=O',info:'Khử (NaBH₄) → Alcohol; Oxi hóa aldehyde → Carboxylic acid.'},
  {id:'acid',x:490,y:190,label:'Carboxylic acid',sub:'R−COOH',info:'Tính acid yếu (mạnh hơn H₂CO₃); Ester hóa với alcohol (H₂SO₄ đặc, t°) → Ester + H₂O.'}
 ]
 const arrows=[['alkane','halogen','Cl₂, as'],['alkane','alkene','Cracking'],['alkene','alcohol','+H₂O (H⁺)'],['halogen','alcohol','NaOH/H₂O'],['alcohol','carbonyl','CuO, t°'],['carbonyl','acid','Oxi hóa'],['alcohol','acid','Lên men giấm']]
 const quiz=[
  ['CH₃−CH(CH₃)−CH₃','2-methylpropane','Mạch chính 3 C (propane), nhánh methyl ở C số 2.'],
  ['CH₃−CH=CH−CH₃','but-2-ene','Mạch chính 4 C, nối đôi ở vị trí số 2.'],
  ['CH₃−CH(OH)−CH₃','propan-2-ol','Alcohol 3 C, nhóm −OH gắn ở C số 2.'],
  ['CH₃−CHO','ethanal','Aldehyde có 2 C, hậu tố -al.'],
  ['CH₃−CH₂−COOH','propanoic acid','Carboxylic acid 3 C, hậu tố -oic acid.']
 ]
 let qi=0
 let mapSvg=''
 for(const [a,b,lbl] of arrows){
  const n1=nodes.find(n=>n.id===a),n2=nodes.find(n=>n.id===b)
  mapSvg+='<line x1="'+n1.x+'" y1="'+n1.y+'" x2="'+n2.x+'" y2="'+n2.y+'" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 3"/>'+
   '<text x="'+((n1.x+n2.x)/2)+'" y="'+((n1.y+n2.y)/2-6)+'" text-anchor="middle" font-size="11" fill="'+orange+'" font-weight="700">'+lbl+'</text>'
 }
 for(const n of nodes){
  mapSvg+='<g data-node="'+n.id+'" style="cursor:pointer"><rect x="'+(n.x-66)+'" y="'+(n.y-26)+'" width="132" height="52" rx="8" fill="var(--paper)" stroke="'+blue+'" stroke-width="2.2"/><text x="'+n.x+'" y="'+(n.y-3)+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+ink+'">'+n.label+'</text><text x="'+n.x+'" y="'+(n.y+15)+'" text-anchor="middle" font-size="11" fill="var(--muted)">'+n.sub+'</text></g>'
 }
 el.innerHTML='<p>Bấm vào từng nhóm chất trên sơ đồ chuyển hóa nối từ Đại cương hữu cơ (HK1) qua toàn bộ Hóa hữu cơ HK2 để xem quan hệ phản ứng.</p>'+
  svg(mapSvg,'Bản đồ chuyển hóa hóa học hữu cơ 11',240)+'<div id="om-info" class="rule"></div>'+
  '<h3>Kiểm tra nhanh danh pháp IUPAC</h3><div id="om-quiz"></div>'
 function showNode(id){const n=nodes.find(x=>x.id===id)||nodes[0];$('om-info').innerHTML='<b>'+n.label+' ('+n.sub+')</b>\n'+n.info}
 el.querySelectorAll('[data-node]').forEach(g=>g.onclick=()=>showNode(g.dataset.node))
 showNode('alcohol')
 function renderQ(){
  const [f,ans,why]=quiz[qi]
  $('om-quiz').innerHTML='<div class="row"><strong style="font-size:18px">'+esc(f)+'</strong><input id="om-in" placeholder="Nhập tên IUPAC…" aria-label="Tên IUPAC"><button type="button" id="om-chk" class="primary">Kiểm tra</button><button type="button" id="om-nxt">Câu khác →</button></div><div id="om-fb" style="margin-top:8px"></div>'
  $('om-chk').onclick=()=>{const v=$('om-in').value.trim().toLowerCase();$('om-fb').innerHTML=v===ans?'<span class="good"><b>Chính xác!</b> '+esc(why)+'</span>':'<span class="bad">Chưa đúng. Đáp án: <b>'+esc(ans)+'</b> — '+esc(why)+'</span>'}
  $('om-nxt').onclick=()=>{qi=(qi+1)%quiz.length;renderQ()}
 }
 renderQ()
},2)
})()
