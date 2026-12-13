(()=>{
const ink='var(--ink)',blue='var(--accent)',orange='#c46b24',green='#159481',red='#c0392b'
const svg=(s,t,h=250,w=620)=>'<svg role="img" aria-label="'+t+'" viewBox="0 0 '+w+' '+h+'" style="display:block;margin:10px auto;width:100%;max-width:'+Math.round(w*1.25)+'px">'+s+'</svg>'

// 1. Plant Growth & Hormone Lab
lab('biology','growth','Sinh trưởng thực vật · Mô phân sinh & 5 Hormone',el=>{
 const hormones=[
  {id:'auxin',name:'Auxin (IAA)',grp:'Kích thích',site:'Đỉnh thân, lá non',mech:'Kích thích dãn tế bào, gây ưu thế ngọn (ức chế chồi bên), kích thích ra rễ phụ và tạo quả không hạt.',app:'Giâm/chiết cành ra rễ nhanh; tỉa ngọn để bật chồi bên.'},
  {id:'ga',name:'Gibberellin (GA)',grp:'Kích thích',site:'Lá non, phôi hạt, rễ',mech:'Kích thích phân chia & kéo dài mạnh lóng thân, phá ngủ hạt/củ, kích thích ra hoa và tăng kích thước quả.',app:'Tăng chiều dài lóng mía, tạo nho không hạt quả to, kích nảy mầm hạt ngủ.'},
  {id:'ck',name:'Cytokinin',grp:'Kích thích',site:'Đỉnh rễ',mech:'Kích thích phân chia tế bào, kích thích phát triển chồi bên (đối kháng ưu thế ngọn của auxin), làm chậm già hóa lá.',app:'Phối hợp Auxin/Cytokinin trong nuôi cấy mô (Cytokinin cao → tạo chồi).'},
  {id:'eth',name:'Ethylene (C₂H₄)',grp:'Ức chế',site:'Quả đang chín, mô già',mech:'Hormone dạng khí kích thích hô hấp đột biến giúp quả chín nhanh đồng loạt, thúc đẩy rụng lá và quả.',app:'Giấm chín quả (chuối, xoài); hút bớt ethylene trong kho lạnh để bảo quản lâu.'},
  {id:'aba',name:'Abscisic acid (ABA)',grp:'Ức chế',site:'Lá già, lục lạp, rễ khi hạn',mech:'Kích thích đóng khí khổng giảm mất nước khi hạn hán; duy trì trạng thái ngủ của hạt và chồi vào mùa bất lợi.',app:'Giúp hạt không nảy mầm sớm trên cây mẹ; tăng khả năng chống hạn.'}
 ]
 el.innerHTML='<div class="row"><label>Mô phân sinh <select id="bg-mer"><option value="primary">Sinh trưởng sơ cấp (Mô phân sinh đỉnh & lóng)</option><option value="secondary">Sinh trưởng thứ cấp (Mô phân sinh bên · Tầng sinh mạch)</option></select></label>'+
 '<label>Chọn Hormone thực vật <select id="bg-h">'+hormones.map((h,i)=>'<option value="'+i+'">'+h.name+' ('+h.grp+')</option>').join('')+'</select></label></div><div id="bg-view"></div>'
 function draw(){
  const mer=$('bg-mer').value,h=hormones[+$('bg-h').value]
  let pic=''
  if(mer==='primary'){
   pic='<rect x="285" y="65" width="50" height="140" fill="'+green+'" fill-opacity="0.25" stroke="'+green+'" stroke-width="2"/>'+
    '<ellipse cx="310" cy="52" rx="22" ry="18" fill="'+orange+'"/><text x="310" y="25" text-anchor="middle" fill="'+orange+'" font-size="13" font-weight="700">Mô phân sinh đỉnh thân (↑ dài ra)</text>'+
    '<ellipse cx="310" cy="215" rx="22" ry="16" fill="'+blue+'"/><text x="310" y="246" text-anchor="middle" fill="'+blue+'" font-size="13" font-weight="700">Mô phân sinh đỉnh rễ (↓ dài xuống)</text>'+
    '<line x1="285" y1="135" x2="335" y2="135" stroke="'+red+'" stroke-width="4"/><text x="352" y="140" fill="'+red+'" font-size="12">Mô phân sinh lóng (chỉ ở cây 1 lá mầm)</text>'
  }else{
   pic='<circle cx="310" cy="125" r="92" fill="#d7ccc8" stroke="'+ink+'" stroke-width="2"/>'+
    '<circle cx="310" cy="125" r="76" fill="'+green+'" fill-opacity="0.25" stroke="'+green+'" stroke-width="2.5"/>'+
    '<circle cx="310" cy="125" r="58" fill="none" stroke="'+red+'" stroke-width="4"/>'+
    '<circle cx="310" cy="125" r="42" fill="'+orange+'" fill-opacity="0.25" stroke="'+orange+'" stroke-width="2"/>'+
    '<text x="415" y="70" fill="'+ink+'" font-size="12">Bần (tầng sinh bần)</text>'+
    '<text x="415" y="102" fill="'+green+'" font-size="12">Mạch rây thứ cấp</text>'+
    '<text x="415" y="132" fill="'+red+'" font-size="12" font-weight="700">Tầng sinh mạch (tăng đường kính)</text>'+
    '<text x="415" y="162" fill="'+orange+'" font-size="12">Mạch gỗ thứ cấp (vòng năm)</text>'
  }
  $('bg-view').innerHTML=svg(pic,'Mô hình mô phân sinh thực vật',260)+
   '<div class="rule"><b>'+h.name+'</b> ['+h.grp+'] · Nơi tổng hợp: '+h.site+'\n<b>Cơ chế tác động:</b> '+h.mech+'\n<b>Ứng dụng thực tiễn:</b> '+h.app+'</div>'
 }
 $('bg-mer').onchange=$('bg-h').onchange=draw;draw()
},2)

// 2. Metamorphosis & Life Cycle Lab
lab('biology','lifecycle','Vòng đời & So sánh 3 kiểu phát triển ở động vật',el=>{
 const modes=[
  {name:'Không qua biến thái (Thú, Chim, Bò sát, Cá)',steps:['Hợp tử / Phôi','Con non (hình thái giống trưởng thành)','Con trưởng thành (hoàn thiện sinh dục)'],desc:'Con non mới sinh đã có cấu tạo, sinh lí và tập tính ăn uống tương tự con trưởng thành; chủ yếu tăng kích thước và hoàn thiện cơ quan sinh dục.'},
  {name:'Biến thái không hoàn toàn (Châu chấu, Gián)',steps:['Trứng','Ấu trùng (chưa đủ cánh, lột xác nhiều lần)','Con trưởng thành (có cánh, sinh sản)'],desc:'Không có giai đoạn nhộng. Ấu trùng gần giống con trưởng thành, lớn lên qua nhiều lần lột xác (nhờ ecdysone) để hoàn thiện cánh và cơ quan sinh sản.'},
  {name:'Biến thái hoàn toàn (Bướm, Muỗi, Ếch nhái)',steps:['Trứng','Ấu trùng (sâu non / nòng nọc — khác hẳn trưởng thành)','Nhộng (tái tổ chức mạnh cơ quan)','Con trưởng thành (bướm / ếch)'],desc:'Ấu trùng khác hẳn con trưởng thành về hình thái, cấu tạo và thức ăn (giảm cạnh tranh thức ăn với bố mẹ). Ở côn trùng có giai đoạn nhộng khi Juvenile giảm thấp.'},
  {name:'Vòng đời thực vật có hoa (Hạt kín)',steps:['Hạt nảy mầm → Cây non','Cây trưởng thành (sinh dưỡng)','Ra hoa → Thụ phấn & Thụ tinh kép','Tạo hạt & quả → Phát tán'],desc:'Xen kẽ giữa giai đoạn sinh trưởng sinh dưỡng (tạo rễ, thân, lá) và giai đoạn sinh sản (hoa, thụ tinh kép tạo hợp tử 2n và nội nhũ 3n).'}
 ]
 let m=0,st=0
 function renderLC(){
  const cur=modes[m],n=cur.steps.length
  let g=''
  cur.steps.forEach((s,i)=>{
   const x=75+i*(470/Math.max(1,n-1)),act=i===st
   if(i<n-1)g+='<line x1="'+(x+58)+'" y1="95" x2="'+(x+(470/(n-1))-58)+'" y2="95" stroke="'+(i<st?green:'var(--muted)')+'" stroke-width="3"/>'
   g+='<rect x="'+(x-56)+'" y="62" width="112" height="66" rx="10" fill="'+(act?blue:'var(--paper)')+'" stroke="'+(act?blue:'var(--line)')+'" stroke-width="2.5"/>'
   g+='<text x="'+x+'" y="90" text-anchor="middle" fill="'+(act?'white':ink)+'" font-size="12" font-weight="700">Bước '+(i+1)+'</text>'
   g+='<text x="'+x+'" y="110" text-anchor="middle" fill="'+(act?'white':'var(--muted)')+'" font-size="11">'+esc(s.slice(0,16))+'</text>'
  })
  el.innerHTML='<div class="row">'+modes.map((x,i)=>'<button type="button" data-m="'+i+'" class="'+(i===m?'primary':'')+'">'+x.name.split(' (')[0]+'</button>').join('')+'</div>'+
   svg(g,'Sơ đồ vòng đời '+cur.name,165)+
   '<div class="rule"><b>'+cur.name+'</b>\nGiai đoạn '+(st+1)+'/'+n+': <b>'+cur.steps[st]+'</b>\n'+cur.desc+'</div>'+
   '<div class="row"><button type="button" id="lc-prev">← Trước</button><button type="button" id="lc-next" class="primary">Tiếp →</button></div>'
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=+b.dataset.m;st=0;renderLC()})
  $('lc-prev').onclick=()=>{st=(st-1+n)%n;renderLC()}
  $('lc-next').onclick=()=>{st=(st+1)%n;renderLC()}
 }
 renderLC()
},2)

// 3. Flower Anatomy & Double Fertilization Lab
lab('biology','repro','Cấu tạo hoa, Thụ tinh kép (2n & 3n) & Nhân giống',el=>{
 const steps=[
  {t:'1. Thụ phấn trên đầu nhụy',d:'Hạt phấn từ bao phấn rơi lên đầu nhụy nhờ gió hoặc côn trùng (tự thụ phấn hoặc thụ phấn chéo).',hi:'stigma'},
  {t:'2. Nảy mầm ống phấn',d:'Tế bào ống phấn kéo dài xuyên qua vòi nhụy xuống bầu nhụy; tế bào sinh sản nguyên phân tạo 2 giao tử đực (n) di chuyển dọc ống phấn.',hi:'tube'},
  {t:'3. Thụ tinh kép lần 1 → Hợp tử (2n)',d:'Giao tử đực thứ nhất (n) kết hợp với tế bào trứng (n) trong túi phôi tạo Hợp tử lưỡng bội (2n) → phát triển thành Phôi.',hi:'egg'},
  {t:'4. Thụ tinh kép lần 2 → Nội nhũ (3n)',d:'Giao tử đực thứ hai (n) kết hợp với tế bào trung tâm mang 2 nhân cực (2n) tạo Tế bào tam bội (3n) → phát triển thành Nội nhũ nuôi phôi.',hi:'polar'},
  {t:'5. Hình thành hạt & quả',d:'Noãn (chứa phôi 2n + nội nhũ 3n + vỏ noãn 2n) phát triển thành HẠT; bầu nhụy (2n) phát triển thành QUẢ bảo vệ và phát tán hạt.',hi:'ovary'}
 ]
 let idx=0
 function draw(){
  const s=steps[idx]
  const pic='<ellipse cx="310" cy="185" rx="75" ry="52" fill="'+(s.hi==='ovary'?orange:green)+'" fill-opacity="0.18" stroke="'+green+'" stroke-width="2.5"/>'+
   '<rect x="292" y="55" width="36" height="82" fill="var(--paper)" stroke="'+green+'" stroke-width="2.5"/>'+
   '<ellipse cx="310" cy="52" rx="34" ry="14" fill="'+(s.hi==='stigma'?orange:green)+'" fill-opacity="0.35" stroke="'+green+'" stroke-width="2.5"/>'+
   '<line x1="310" y1="52" x2="310" y2="178" stroke="'+(s.hi==='tube'?red:blue)+'" stroke-width="3" stroke-dasharray="5 3"/>'+
   '<ellipse cx="310" cy="188" rx="44" ry="30" fill="var(--paper)" stroke="'+blue+'" stroke-width="2"/>'+
   '<circle cx="294" cy="196" r="11" fill="'+(s.hi==='egg'?red:blue)+'"/><text x="294" y="200" text-anchor="middle" fill="white" font-size="10" font-weight="700">2n</text>'+
   '<circle cx="326" cy="184" r="13" fill="'+(s.hi==='polar'?orange:blue)+'"/><text x="326" y="188" text-anchor="middle" fill="white" font-size="10" font-weight="700">3n</text>'+
   '<text x="360" y="56" fill="'+ink+'" font-size="12">Đầu nhụy & Hạt phấn</text>'+
   '<text x="342" y="102" fill="'+blue+'" font-size="12">Ống phấn (dẫn 2 giao tử đực n)</text>'+
   '<text x="398" y="175" fill="'+ink+'" font-size="12">Bầu nhụy → Quả</text>'+
   '<text x="398" y="198" fill="'+blue+'" font-size="12">Noãn / Túi phôi → Hạt</text>'+
   '<text x="145" y="192" fill="'+red+'" font-size="12">Trứng(n)+Tinh(n)→Hợp tử(2n)</text>'+
   '<text x="135" y="214" fill="'+orange+'" font-size="12">Nhân cực(2n)+Tinh(n)→Nội nhũ(3n)</text>'
  el.innerHTML=svg(pic,'Sơ đồ quá trình thụ tinh kép ở thực vật có hoa',250)+
   '<div class="row">'+steps.map((x,i)=>'<button type="button" data-st="'+i+'" class="'+(i===idx?'primary':'')+'">Bước '+(i+1)+'</button>').join('')+'</div>'+
   '<div class="rule"><b>'+s.t+'</b>\n'+s.d+'</div>'+
   '<details><summary>So sánh 4 phương pháp nhân giống vô tính thực vật</summary><div class="scroll"><table><tr><th>Phương pháp</th><th>Nguyên lí</th><th>Ưu điểm chính</th></tr><tr><td>Giâm cành</td><td>Cắt đoạn cành/lá cắm giá thể ẩm cho ra rễ</td><td>Đơn giản, rẻ tiền (sắn, mía, rau muống)</td></tr><tr><td>Chiết cành</td><td>Khoanh vỏ, bó bầu đất trên cây mẹ đến khi ra rễ</td><td>Sớm ra quả, giữ đúng giống (cam, bưởi, vải)</td></tr><tr><td>Ghép cành/mắt</td><td>Gắn cành/mắt giống quý lên gốc ghép khỏe</td><td>Kết hợp bộ rễ khỏe và phẩm chất quả ngon</td></tr><tr><td>Nuôi cấy mô</td><td>Nuôi tế bào/mô trong môi trường vô trùng + hormone</td><td>Nhân số lượng rất lớn, sạch bệnh, đồng đều</td></tr></table></div></details>'
  el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{idx=+b.dataset.st;draw()})
 }
 draw()
},2)

// 4. Biology 11 Full-Year System Map (Cause -> Mechanism -> Result -> Role + Perturbation)
lab('biology','biosys','Bản đồ hệ thống Sinh học 11 cả năm (Tác động dây chuyền)',el=>{
 const scenarios=[
  {id:'normal',name:'Trạng thái cân bằng nội môi bình thường',
   chain:[
    ['Trao đổi chất & Năng lượng (HK1)','Hấp thụ đủ nước, khoáng, quang hợp / tiêu hóa & hô hấp tạo đủ ATP và chất hữu cơ.'],
    ['Cảm ứng (HK1)','Hệ thần kinh – thể dịch (hoặc hormone thực vật) tiếp nhận tín hiệu chính xác và điều phối kịp thời.'],
    ['Sinh trưởng & Phát triển (HK2)','Nguyên phân, phân hóa mô và hormone (GH/Thyroxine hoặc Auxin/GA/CK) vận hành hài hòa.'],
    ['Sinh sản (HK2)','Cơ thể thành thục sinh dục, sinh giao tử và nuôi dưỡng thế hệ mới duy trì loài.']
   ]},
  {id:'drought',name:'Tác động: Thực vật gặp hạn hán kéo dài',
   chain:[
    ['Nguyên nhân','Độ ẩm đất giảm mạnh → thế nước đất thấp, rễ không hút đủ nước.'],
    ['Cơ chế (Cảm ứng)','Rễ tăng tổng hợp hormone ABA vận chuyển lên lá → kích thích đóng khí khổng.'],
    ['Hệ quả (Trao đổi chất)','Giảm thoát hơi nước nhưng CO₂ khó vào lá → cường độ quang hợp giảm mạnh.'],
    ['Hệ quả (Sinh trưởng & Sinh sản)','Thiếu chất hữu cơ → chậm sinh trưởng, lá vàng rụng sớm, giảm ra hoa và rụng quả non.']
   ]},
  {id:'iodine',name:'Tác động: Động vật / Người thiếu Iodine kéo dài',
   chain:[
    ['Nguyên nhân','Khẩu phần thiếu nguyên tố vi lượng Iodine (I).'],
    ['Cơ chế (Nội tiết & Cảm ứng)','Tuyến giáp giảm tổng hợp Thyroxine → tuyến yên tăng tiết TSH gây phì đại tuyến giáp (bướu cổ).'],
    ['Hệ quả (Trao đổi chất)','Tốc độ chuyển hóa cơ bản ở tế bào giảm, giảm sinh nhiệt và ATP.'],
    ['Hệ quả (Sinh trưởng & Phát triển)','Chậm phát triển thể chất và hệ thần kinh ở tuổi đang lớn; suy giảm khả năng sinh sản ở tuổi trưởng thành.']
   ]},
  {id:'nutrition',name:'Tác động: Thiếu dinh dưỡng & O₂ ở động vật',
   chain:[
    ['Nguyên nhân','Cơ thể thiếu chất dinh dưỡng hoặc giảm trao đổi khí (O₂).'],
    ['Cơ chế (Trao đổi chất)','Hô hấp tế bào ở ti thể giảm → lượng ATP cung cấp cho mọi mô sụt giảm.'],
    ['Hệ quả (Cảm ứng & Sinh trưởng)','Giảm khả năng dẫn truyền xung thần kinh/vận động cơ; chậm nguyên phân và tổng hợp protein.'],
    ['Hệ quả (Sinh sản)','Cơ thể ưu tiên duy trì sống còn, giảm tiết GnRH/FSH/LH nên giảm hoặc tạm ngừng sinh sản.']
   ]}
 ]
 el.innerHTML='<div class="row"><label>Chọn tình huống phân tích dây chuyền <select id="bs-sc">'+scenarios.map((s,i)=>'<option value="'+i+'">'+s.name+'</option>').join('')+'</select></label></div><div id="bs-view"></div>'
 function draw(){
  const sc=scenarios[+$('bs-sc').value],cols=[blue,orange,green,red]
  let g=''
  sc.chain.forEach(([k],i)=>{
   const x=80+i*152
   if(i<3)g+='<line x1="'+(x+62)+'" y1="75" x2="'+(x+90)+'" y2="75" stroke="'+ink+'" stroke-width="2.5"/>'
   g+='<rect x="'+(x-62)+'" y="40" width="124" height="70" rx="10" fill="'+cols[i]+'" fill-opacity="0.14" stroke="'+cols[i]+'" stroke-width="2.4"/>'
   g+='<text x="'+x+'" y="72" text-anchor="middle" fill="'+ink+'" font-size="11" font-weight="700">'+esc(k.split(' (')[0].slice(0,18))+'</text>'
   g+='<text x="'+x+'" y="92" text-anchor="middle" fill="'+cols[i]+'" font-size="10">Mắt xích '+(i+1)+'</text>'
  })
  $('bs-view').innerHTML=svg(g,'Chuỗi quan hệ hệ thống Sinh học 11',135)+
   '<div class="rule"><b>'+sc.name+'</b>\n'+sc.chain.map(([k,v],i)=>(i+1)+'. <b>'+k+':</b> '+v).join('\n')+'</div>'
 }
 $('bs-sc').onchange=draw;draw()
},2)
})()
