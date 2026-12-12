(()=>{
const palette=['#008970','#cf682c','#6675db'],num=(x,n=2)=>Number(x).toFixed(n),c1=palette[0],c2=palette[1]
const svg=(content,label,h=258)=>`<svg viewBox="0 0 520 ${h}" style="display:block;width:100%;max-width:700px;margin:14px auto;background:var(--bg);border-radius:6px" role="img" aria-label="${label}" fill="currentColor" font-size="15">${content}</svg>`
const txt=(x,y,t,anchor='middle',extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" ${extra}>${t}</text>`
const line=(x,y,X,Y,color='currentColor',w=1,ext='')=>`<line x1="${x}" x2="${X}" y1="${y}" y2="${Y}" stroke="${color}" stroke-width="${w}" ${ext}/>`
const dot=(x,y,c=c1,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i))
function plot({label,xlab,ylab,maxX,maxY,sets,focus,xx=x=>num(x,1),yy=y=>num(y,1),stem=false}){
 const x=t=>54+442*t/maxX,y=t=>202-166*t/maxY
 let art=txt(12,22,ylab,'start')+txt(490,248,xlab,'end')
 for(let i=0;i<=4;i++){
 let Y=maxY*i/4,X=maxX*i/4
 art+=line(54,y(Y),496,y(Y),'var(--muted)',.6,'opacity=".45"')+txt(46,y(Y)+5,yy(Y),'end')+txt(x(X),224,xx(X))}
 art+=line(54,36,54,202)+line(54,202,496,202)
 sets.forEach((set,i)=>{
 const c=palette[i]
 art+=stem?set.map(([a,b])=>line(x(a),y(0),x(a),y(b),c,4)+txt(x(a),y(b)-5,a)).join(''):`<polyline points="${set.map(([a,b])=>x(a)+','+y(b)).join(' ')}" fill="none" stroke="${c}" stroke-width="3" ${i===1?'stroke-dasharray="7 4"':''}/>`
 })
 if(focus)art+=line(x(focus[0]),36,x(focus[0]),202,'currentColor',1.5,'stroke-dasharray="4 4"')+focus.slice(1).map((v,i)=>dot(x(focus[0]),y(v),palette[i])).join('')
 return svg(art,label)
}
function panel(key,name,intro,fields,paint,motion){
 lab('chemistry',key,name,el=>{
 let timer=0,speed=1
 el.innerHTML=`<p>${intro}</p><form><div class="grid">${fields.map(([label,val,min,max,step],i)=>`<label>${label}${Array.isArray(min)?`<select name="f${i}">${min.map((v,k)=>`<option value="${k}" ${k===val?'selected':''}>${v}</option>`).join('')}</select>`:`<span><input name="f${i}" style="width:76%;vertical-align:middle" type="range" min="${min}" max="${max}" step="${step}" value="${val}"> <output></output></span>`}</label>`).join('')}</div></form><div class="row" style="margin-top:14px">${motion?`<button data-go>Phát</button><button data-back aria-label="Lùi một bước">−</button><button data-next aria-label="Tiến một bước">+</button><select aria-label="Tốc độ phát" data-speed><option value="1">1×</option><option value="2">2×</option><option value="0.5">0,5×</option></select>`:''}<button data-reset>Đặt lại</button></div><div data-result></div>`
 const get=k=>el.querySelector('[data-'+k+']'),form=el.querySelector('form'),inputs=Array.from(form.querySelectorAll('input,select')),go=get('go')
 function draw(){inputs.forEach(a=>{if(a.nextElementSibling)a.nextElementSibling.value=a.value});get('result').innerHTML=paint(...inputs.map(a=>Number(a.value)))
if(key==='sep'){
 const slider=get('param')
 slider.oninput=()=>{slider.nextElementSibling.value=slider.value;get('separation').innerHTML=separate(+inputs[0].value,+slider.value)}
 slider.oninput()
}
}
 function stop(){clearInterval(timer);timer=0;if(go)go.textContent='Phát'}
 if(motion){
 const a=inputs[0]
 function move(n){a.valueAsNumber+=n*Number(a.step);draw();if(+a.value>=+a.max)stop()}
 go.onclick=()=>{if(timer)return stop();if(+a.value>=+a.max)a.value=a.min;go.textContent='Tạm dừng';timer=setInterval(()=>{if(!document.hidden)move(1)},motion/speed)}
 get('next').onclick=()=>{stop();move(1)}
 get('back').onclick=()=>{stop();move(-1)}
 get('speed').onchange=e=>{speed=+e.target.value;if(timer){stop();go.click()}}
 }
 get('reset').onclick=()=>{stop();form.reset();if(go){get('speed').value='1';speed=1}draw()}
 form.oninput=draw
 draw();return stop
 })
}
panel('eq','Cân bằng động · A ⇌ B','Mô hình giả định của phản ứng sơ cấp bậc nhất. Tại 4 s, có thể thêm một chất mà không đổi thể tích. Đổi hệ số xúc tác để so sánh tốc độ và vị trí cân bằng.',
[['Thời gian (s)',2,0,12,.1],['Hằng số Kc',2,.5,5,.5],['Hệ số xúc tác',1,1,4,1],['Tác động lúc 4 s',0,['Không đổi','Thêm 0,5 M A','Thêm 0,5 M B']]],
(t,K,s,k)=>{
 const kr=.5*s,kf=K*kr
 function pair(a,b,d){const sum=a+b,ae=sum/(1+K),A=ae+(a-ae)*Math.exp(-(kf+kr)*d);return [A,sum-A]}
 const [a0,b0]=pair(1,0,4),after=d=>pair(a0+(k===1?.5:0),b0+(k===2?.5:0),d)
 const [a,b]=t<4?pair(1,0,t):after(t-4)
 const curve=i=>[...sample(80,u=>[4*u,pair(1,0,4*u)[i]]),...sample(160,u=>[4+8*u,after(8*u)[i]])]
 return plot({label:'Nồng độ A nét liền và B nét đứt theo thời gian',xlab:'t (s)',ylab:'Nồng độ (mol/L)',maxX:12,maxY:1.6,sets:[curve(0),curve(1)],focus:[t,a,b],xx:Math.round})+`
 <div class="grid"><div><b>A · nét liền</b><br>${num(a,3)} M · thuận ${num(kf*a,4)} M/s</div><div><b>B · nét đứt</b><br>${num(b,3)} M · nghịch ${num(kr*b,4)} M/s</div></div>
 <p class="rule">${Math.abs(kf*a-kr*b)<.0001?'Hai tốc độ gần bằng nhau dù cả hai khác 0.':kf*a>kr*b?'Chiều thuận nhanh hơn nên B tăng.':'Chiều nghịch nhanh hơn nên A tăng.'} Khi cân bằng, [B]/[A] = ${K}. Tổng [A] + [B] hiện bằng ${num(a+b,1)} M.</p>
 <details><summary>Mô hình tính toán · mở rộng</summary>k nghịch = ${kr} s⁻¹ và k thuận = ${kf} s⁻¹. Trên mỗi đoạn có tổng nồng độ S không đổi, [A] tiến về S/(1+Kc). Độ lệch so với giá trị này giảm theo exp(−(k thuận + k nghịch)Δt). Xúc tác nhân cả hai hằng số cùng một hệ số.</details>`
},100)
panel('acid','pH · Đường chuẩn độ','Mô hình lí tưởng ở 25 °C của 25 mL acid mạnh đơn chức và base mạnh một nấc. Vạch đứt theo dõi thể tích base. Thử tiến từng bước gần điểm tương đương.',
[['Thể tích base (mL)',20,0,50,.1],['Nồng độ acid (M)',.1,.02,.1,.01],['Nồng độ base (M)',.1,.1,.2,.01]],
(v,a,b)=>{
 const h=x=>{let d=(25*a-x*b)/(25+x),r=Math.hypot(d,2e-7);return d>=0?(d+r)/2:2e-14/(r-d)}
 const ph=x=>-Math.log10(h(x)),p=ph(v),ve=25*a/b
 const data=sample(500,u=>50*u).concat([ve-.001,ve,ve+.001]).sort((x,y)=>x-y).map(x=>[x,ph(x)])
 return plot({label:'Đường chuẩn độ acid mạnh bằng base mạnh',xlab:'V base (mL)',ylab:'pH',maxX:50,maxY:14,sets:[data],focus:[v,p]})+
 svg(line(32,35,488,35,'var(--muted)',3)+line(260,27,260,43)+dot(32+456*p/14,35,c2,8)+txt(32,65,'0 · Acid','start')+txt(260,65,'7 · Trung tính')+txt(488,65,'Base · 14','end'),'Thang pH từ 0 đến 14',80)+
 `<div class="grid"><div><b>pH = ${num(p,3)}</b><br>[H⁺] = ${h(v).toExponential(2)} M<br>[OH⁻] = ${(1e-14/h(v)).toExponential(2)} M</div><div><b>Tương đương ở ${num(ve,3)} mL</b><br>${num(25*a,3)} mmol acid và ${num(v*b,3)} mmol base</div></div><p class="rule">${Math.abs(v-ve)<1e-8?'Vừa đủ. Nước quyết định pH = 7.':v<ve?'Acid còn dư. pH tăng khi thêm base.':'Base đã dư. Tính lượng OH⁻ dư trên tổng thể tích.'} Chỉ trong mô hình này, pH tương đương luôn là 7. Quanh điểm đó, một thay đổi rất nhỏ về thể tích cũng có thể làm pH đổi mạnh.</p><details><summary>Vì sao đường cong liên tục?</summary>Đặt d = (n acid − n base)/V tổng. Cân bằng điện tích cho [H⁺] − [OH⁻] = d. Kết hợp [H⁺][OH⁻] = 10⁻¹⁴, ta có [H⁺] = (d + √(d² + 4 × 10⁻¹⁴))/2. Công thức tính cả sự tự điện li của nước.</details>`
},50)
panel('weak','Cân bằng acid–base · Mức điện li','Mô hình acid hoặc base yếu một nấc ở 25 °C. Giảm nồng độ để kiểm tra liệu phần trăm điện li tăng có đồng nghĩa với nồng độ ion tăng hay không.',
 [['Chất tan',0,['Acid yếu HA','Base yếu B']],['Nồng độ ban đầu (mmol/L)',20,1,100,1],['pK giả định',5,3,7,.1]],
 (i,c,pk)=>{
 const C=c/1000,K=10**(-pk),ion=t=>2*K*t/(Math.sqrt(K*K+4*K*t)+K)
 const x=ion(C),f=x/C,ph=i?14+Math.log10(x):-Math.log10(x),species=i?'OH⁻':'H₃O⁺'
 return '<h3>'+(i?'B + H₂O ⇌ BH⁺ + OH⁻':'HA + H₂O ⇌ A⁻ + H₃O⁺')+'</h3>'+
 plot({label:'Phần trăm điện li giảm khi nồng độ tăng',xlab:'Nồng độ (mmol/L)',ylab:'Tỉ lệ điện li (%)',maxX:100,maxY:Math.ceil(100*ion(.001)/.001),sets:[sample(198,t=>{const a=1+t*99;return [a,100*ion(a/1000)/(a/1000)]})],focus:[c,f*100],xx:Math.round,yy:x=>num(x,2)})+
 '<div class="grid"><div><b>pH ≈ '+num(ph,2)+'</b><br>['+species+'] ≈ '+num(x*1000,4)+' mmol/L</div><div><b>'+num(100*f,2)+' % đã điện li</b><br>Còn lại '+num((C-x)*1000,4)+' mmol/L '+(i?'B':'HA')+'</div></div>'+
 '<p class="rule">Pha loãng làm tăng tỉ lệ phân tử đã phản ứng với nước. Tuy nhiên, số mol ion trong mỗi lít lại giảm. pH tiến gần 7 từ phía '+(i?'base':'acid')+'.</p>'+
 '<details><summary>Mô hình mở rộng</summary>pK = −log₁₀K với K là '+(i?'Kb':'Ka')+'. Đặt x bằng nồng độ '+species+' tạo ra (mol/L). Giải K = x²/(C − x) và lấy nghiệm dương. Bỏ qua phần ion do nước tự điện li trong khoảng nồng độ đã chọn. Đường cong bắt đầu tại 1 mmol/L.</details>'
})
panel('redox','Kiểm kê electron','Chọn biến đổi và số lần lặp của phương trình. Đường nối biểu diễn cách đếm electron theo số oxi hóa, không mô tả quỹ đạo electron thực.',
[['Phản ứng',0,['2NO + O₂ → 2NO₂','2SO₂ + O₂ ⇌ 2SO₃ (chiều thuận)','N₂ + 3H₂ ⇌ 2NH₃ (chiều thuận)','N₂ + O₂ ⇌ 2NO (chiều thuận)']],['Số lần lặp',1,1,5,1]],
(i,n)=>{
 const [donor,x,a,b,accept,y,m,z]=[['N',2,2,4,'O',2,0,-2],['S',2,4,6,'O',2,0,-2],['H',6,0,1,'N',2,0,-3],['N',2,0,2,'O',2,0,-2]][i]
 const count=n*x*(b-a),sign=v=>v>0?'+'+v:v
 return svg(txt(95,40,'NHƯỜNG · '+donor)+txt(425,40,'NHẬN · '+accept)+txt(95,92,sign(a)+' → '+sign(b),'middle','font-size="26"')+txt(425,92,sign(m)+' → '+sign(z),'middle','font-size="26"')+line(160,84,358,84,c1,3)+line(345,76,358,84,c1,3)+line(345,92,358,84,c1,3)+txt(260,67,count+' e')+sample(count-1,(u,j)=>dot(260-((Math.min(count,10)-1)*11)+j%10*22,125+22*Math.floor(j/10),c2)).join(''),'Số electron cho và nhận bằng nhau',197)+`<p>${n*x} nguyên tử ${donor} × ${b-a}e nhường = ${count}e.<br>${n*y} nguyên tử ${accept} × ${m-z}e nhận = ${count}e.</p><p class="rule">${["NO","SO₂","H₂","N₂"][i]} là chất khử vì ${donor} tăng số oxi hóa. ${i===2?"N₂":"O₂"} là chất oxi hóa vì ${accept} trong đơn chất giảm số oxi hóa. Chỉ đếm một phía, vì đây là cùng ${count} electron.</p>`
})

const structures=[
 ['CH₃–CH₂–CH₂–OH',['CH₃','CH₂','CH₂','OH'],'O gắn một C ở đầu mạch và một H. Đây là alcohol bậc một.'],
 ['CH₃–CH(OH)–CH₃',['CH₃','CH','CH₃'],'O gắn C giữa và một H. Đổi vị trí –OH làm thay đổi cấu tạo.'],
 ['CH₃–O–CH₂–CH₃',['CH₃','O','CH₂','CH₃'],'O nối hai C và không gắn H. Đây là ether.']
]
function molecule(i){
 const [formula,groups,why]=structures[i]
 const labels=groups.map((g,j)=>{
 const x=260+108*(j-(groups.length-1)/2)
 return (j?line(x-77,65,x-31,'65','var(--muted)',3):'')+txt(x,74,g,'middle','font-size="25" fill="'+(g.includes('O')?c2:'currentColor')+'"')
 }).join('')
 return '<div>'+svg(labels+(i===1?line(260,85,260,123,'var(--muted)',3)+txt(260,150,'OH','middle','font-size="25" fill="'+c2+'"'):'')+txt(260,190,'C₃H₈O · 60 g/mol','middle','font-size="20"'),'Cấu tạo '+formula,210)+'<b>'+formula+'</b><p>'+why+'</p></div>'
}
panel('mol','Đồng phân · Cùng nguyên tử, khác liên kết','Hai hình là công thức cấu tạo thu gọn. Gạch nối biểu diễn liên kết đơn. Chọn từng cấu tạo và quan sát các nguyên tử kề O.',
 [['Phân tử trái',0,structures.map(a=>a[0])],['Phân tử phải',2,structures.map(a=>a[0])]],(i,j)=>'<div class="grid">'+molecule(i)+molecule(j)+'</div><p class="rule">'+(i===j?'Hai bên đang hiển thị cùng một cấu tạo.':i===2||j===2?'Hai chất khác nhóm chức. Phổ IR của mẫu alcohol tinh khiết thường có dải O–H rộng, còn ether không có.':'Hai alcohol có –OH ở vị trí khác nhau. Cùng có tín hiệu O–H nên chỉ nhìn dải này chưa đủ để phân biệt.')+'</p>')
panel('spec','Đọc phổ IR và MS','Phổ minh họa đã giản lược, chỉ xét các tín hiệu chọn lọc. Hình dạng và cường độ dùng để học cách đọc, không phải dữ liệu đo mẫu thực tế.',
 [['Mẫu tinh khiết',0,['X · C₂H₆O','Y · C₂H₆O','Z · C₂H₄O₂']],['Cách đọc',0,['Chưa bật lời giải','Giải thích tín hiệu']]],
 (i,reveal)=>{
 const [bands,peaks,formula,why]=[
 [[[3350,155,65],[2940,62,32],[1050,38,55]],[[15,20],[31,100],[46,22]],'CH₃CH₂OH','Dải O–H rộng gần 3350 cm⁻¹ cùng với C₂H₆O gợi ý alcohol. Đỉnh m/z 31 là ion mảnh.'],
 [[[2940,62,40],[1110,38,60]],[[15,38],[45,100],[46,52]],'CH₃OCH₃','Không thấy O–H trong phổ minh họa của chất C₂H₆O này. O nối hai C. Đỉnh ion phân tử 46 cách mảnh 45 đúng một đơn vị m/z.'],
 [[[3000,300,54],[1710,38,70],[1280,32,55]],[[15,24],[43,100],[60,48]],'CH₃COOH','Dải O–H rất rộng và C=O mạnh gần 1710 cm⁻¹ gợi ý nhóm carboxyl. Ion phân tử 60 phù hợp C₂H₄O₂.']
 ][i]
 const ir=sample(500,u=>[u*3500,96-bands.reduce((s,[center,width,amp])=>s+amp*Math.exp(-.5*((4000-u*3500-center)/width)**2),0)])
 return '<h3>01 · IR</h3>'+plot({label:'Phổ IR minh họa, số sóng giảm từ trái qua phải',xlab:'Số sóng (cm⁻¹)',ylab:'Độ truyền qua (%)',maxX:3500,maxY:100,sets:[ir],xx:x=>4000-x,yy:Math.round})+
 '<h3>02 · MS</h3>'+plot({label:'Phổ MS giản lược',xlab:'m/z',ylab:'Cường độ tương đối (%)',maxX:80,maxY:100,sets:[peaks],stem:true,xx:Math.round,yy:Math.round})+
 (reveal?'<p class="rule"><b>'+formula+'</b><br>'+why+'</p>':'<p>Vùng lõm nào cho thấy O–H? Đỉnh cao nhất của MS có nhất thiết là ion phân tử? Chọn “Giải thích tín hiệu” để kiểm tra.</p>')+
 '<p class="muted">X và Y đều có phân tử khối danh định 46. MS chỉ cho phân tử khối chưa đủ để phân biệt hai đồng phân.</p>'
})
panel('sep','Bốn cách tách hỗn hợp','Chọn cơ chế rồi điều chỉnh tham số. Các thông số là ví dụ giả định cho bài toán, không phải quy trình thực nghiệm.',
 [['Phương pháp',0,['Chưng cất','Chiết','Kết tinh','Sắc kí']]],i=>{
 const guides=[
 ['Phần mol A trong pha lỏng (%)','A dễ bay hơi hơn B. Dùng độ bay hơi tương đối α = 3 không đổi.'],
 ['Thể tích pha trên (mL)','Pha dưới 100 mL. Hệ số phân bố C trên/C dưới = 3. Hai pha không hòa tan lẫn nhau.'],
 ['Độ tan cuối (g/100 g nước)','Ban đầu có 100 g chất tan trong 100 g nước. Bỏ qua bay hơi, tinh thể không ngậm nước.'],
 ['Mặt trước dung môi (mm)','Hai chất có Rf lần lượt bằng 0,35 và 0,80 trong cùng hệ pha.']
 ]
 return '<p>'+guides[i][1]+'</p><label style="display:block">'+guides[i][0]+' <input data-param type="range" min="1" max="100" value="50"> <output>50</output></label><div data-separation></div>'
})
// Khởi tạo biểu đồ thứ cấp khi thay đổi phương pháp tách.
function separate(i,u){
 const bar=(y,z,label)=>txt(32,y-12,label,'start')+line(32,y,488,y,c2,18)+line(32,y,32+456*z,y,c1,18)+txt(32,y+33,num(100*z,1)+' %','start')
 if(i===0){const x=u/100,y=3*x/(1+2*x)
 return svg(bar(45,x,'A trong pha lỏng')+bar(145,y,'A trong pha hơi cân bằng'),'Tỉ lệ mol A và B trong hai pha',200)+'<p class="rule">Đoạn trái là A, đoạn phải là B. Phần mol A trong hơi theo mô hình y = 3x/(1 + 2x) bằng '+num(y,3)+'. Khi còn cả hai chất, hơi giàu A hơn. Ngưng tụ hơi cho hỗn hợp giàu A, chưa chắc tinh khiết.</p>'}
 if(i===1){const z=3*u/(100+3*u),h=1.5*u
 return svg('<rect x="55" y="'+(180-h)+'" width="142" height="'+h+'" fill="'+c2+'" opacity=".6"/><rect x="55" y="180" width="142" height="150" fill="'+c1+'" opacity=".6"/>'+txt(220,160,'Pha trên · '+num(z*100,1)+' % chất tan','start')+txt(220,255,'Pha dưới · '+num(100*(1-z),1)+' % chất tan','start'),'Lượng chất tan phân bố giữa hai pha',355)+'<p class="rule">Vì n = CV, tỉ lệ lượng chất tan nằm ở pha trên là 3V/(100 + 3V). Tăng V giúp chuyển thêm chất tan sang pha trên, nhưng hiệu quả tăng chậm dần.</p>'}
 if(i===2){
 return svg('<rect x="56" y="25" width="408" height="170" fill="'+c1+'" opacity=".16"/>'+txt(260,75,'Còn tan · '+u+' g')+Array.from({length:100-u},(_,j)=>'<rect x="'+(68+j%25*15.5)+'" y="'+(177-Math.floor(j/25)*16)+'" width="11" height="11" fill="'+c2+'"/>').join('')+txt(260,223,'Kết tinh · '+(100-u)+' g'),'Mỗi ô vuông là 1 g tinh thể',250)+'<p class="rule">Với đúng 100 g nước, lượng còn tan là '+u+' g. Khối lượng tinh thể = 100 − '+u+' = '+(100-u)+' g. Hạ độ tan cuối để quan sát lượng tinh thể tăng.</p>'}
 return svg(line(40,220,480,220)+line(40,220-1.8*u,480,220-1.8*u,'var(--muted)',2,'stroke-dasharray="5 4"')+dot(135,220-.35*1.8*u,c1,9)+dot(345,220-.8*1.8*u,c2,9)+txt(135,246,'A · '+num(.35*u,2)+' mm')+txt(345,246,'B · '+num(.8*u,2)+' mm')+txt(260,24,'Mặt dung môi · nét đứt'),'Quãng đường của A và B đo từ vạch dưới',265)+'<p class="rule">Khoảng cách hai tâm vết = (0,80 − 0,35) × '+u+' = '+num(.45*u,2)+' mm. B đi xa hơn vì có tỉ lệ thời gian theo pha động lớn hơn.</p>'
}
})()



