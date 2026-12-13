(()=>{
const {abs,sqrt,atan2,cos,sin,exp}=Math
const kC=9e9
const fixed=(x,d=3)=>Number.isFinite(x)?String(+x.toFixed(d)):'—'
const ink='var(--ink)',blue='var(--accent)',orange='#c46b24',green='#159481',red='#c0392b'
const arrow=(x1,y1,x2,y2,col,w=2.6)=>{
 const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<4)return ''
 const ux=dx/L,uy=dy/L,ah=9,aw=4.5
 const px=x2-ux*ah,py=y2-uy*ah
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+w+'"/><polygon points="'+x2+','+y2+' '+(px-uy*aw)+','+(py+ux*aw)+' '+(px+uy*aw)+','+(py-ux*aw)+'" fill="'+col+'"/>'
}
const svg=(s,t,h=290,w=620)=>'<svg role="img" aria-label="'+t+'" viewBox="0 0 '+w+' '+h+'" style="display:block;margin:10px auto;width:100%;max-width:'+Math.round(w*1.25)+'px">'+s+'</svg>'

// Pure physics calculators exported for unit testing
const physics2Calc={
 coulomb:(q1uC,q2uC,rCm,eps=1)=>kC*abs(q1uC*1e-6*q2uC*1e-6)/(eps*Math.pow(rCm/100,2)),
 capacitor:(CuF,U)=>({Q_uC:CuF*U,W_mJ:0.5*CuF*1e-6*U*U*1e3}),
 circuit:(E,r,topo,R1,R2,R3,closed=true)=>{
  if(!closed)return {closed:false,Rn:Infinity,I:0,Un:E,I1:0,I2:0,I3:0,U1:0,U2:0,U3:0,Pn:0,Psrc:0,H:1}
  let Rn=R1,I1=0,I2=0,I3=0,U1=0,U2=0,U3=0
  if(topo==='series')Rn=R1+R2
  else if(topo==='parallel')Rn=(R1*R2)/(R1+R2)
  else if(topo==='mixed')Rn=R1+(R2*R3)/(R2+R3)
  const I=E/(Rn+r),Un=I*Rn
  if(topo==='series'){I1=I2=I;U1=I*R1;U2=I*R2}
  else if(topo==='parallel'){U1=U2=Un;I1=Un/R1;I2=Un/R2}
  else{I1=I;U1=I*R1;U2=U3=Un-U1;I2=U2/R2;I3=U3/R3}
  return {closed:true,Rn,I,Un,I1,I2,I3,U1,U2,U3,Pn:Un*I,Psrc:E*I,H:Rn/(Rn+r)}
 }
}

// 1. Coulomb Force Lab
lab('physics','coulomb','Định luật Coulomb · Lực hút và đẩy',el=>{
 el.innerHTML='<div class="row"><label>q₁ (µC) <input type="range" id="cb-q1" min="-5" max="5" step="0.5" value="2"> <output id="cb-q1o">2</output></label>'+
 '<label>q₂ (µC) <input type="range" id="cb-q2" min="-5" max="5" step="0.5" value="-3"> <output id="cb-q2o">-3</output></label>'+
 '<label>Khoảng cách r (cm) <input type="range" id="cb-r" min="10" max="60" step="2" value="30"> <output id="cb-ro">30</output></label>'+
 '<label>Điện môi ε <input type="range" id="cb-e" min="1" max="5" step="0.5" value="1"> <output id="cb-eo">1</output></label></div><div id="cb-view"></div>'
 function draw(){
  const q1=+$('cb-q1').value,q2=+$('cb-q2').value,r=+$('cb-r').value,eps=+$('cb-e').value
  $('cb-q1o').textContent=q1;$('cb-q2o').textContent=q2;$('cb-ro').textContent=r;$('cb-eo').textContent=eps
  const F=physics2Calc.coulomb(q1,q2,r,eps)
  const prod=q1*q2,type=prod===0?'Không tương tác':prod<0?'Lực hút (trái dấu)':'Lực đẩy (cùng dấu)'
  const sep=110+r*4.2,x1=310-sep/2,x2=310+sep/2,y=130
  const vLen=prod===0?0:Math.min(115,24+45*Math.log10(1+F*20))
  let g='<line x1="'+x1+'" y1="215" x2="'+x2+'" y2="215" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="310" y="236" text-anchor="middle" fill="'+ink+'" font-size="14">r = '+r+' cm</text>'
  if(vLen>0){
   const dir=prod<0?1:-1
   g+=arrow(x1,y,x1+dir*vLen,y,orange,3.2)+arrow(x2,y,x2-dir*vLen,y,orange,3.2)
   g+='<text x="'+(x1+dir*vLen/2)+'" y="'+(y-14)+'" text-anchor="middle" fill="'+orange+'" font-size="13" font-weight="700">F⃗₂₁</text>'
   g+='<text x="'+(x2-dir*vLen/2)+'" y="'+(y-14)+'" text-anchor="middle" fill="'+orange+'" font-size="13" font-weight="700">F⃗₁₂</text>'
  }
  const c1=q1>0?red:q1<0?blue:'var(--muted)',c2=q2>0?red:q2<0?blue:'var(--muted)'
  g+='<circle cx="'+x1+'" cy="'+y+'" r="20" fill="'+c1+'"/><text x="'+x1+'" y="'+(y+5)+'" text-anchor="middle" fill="white" font-size="14" font-weight="700">'+(q1>0?'+':q1<0?'−':'0')+'</text>'
  g+='<circle cx="'+x2+'" cy="'+y+'" r="20" fill="'+c2+'"/><text x="'+x2+'" y="'+(y+5)+'" text-anchor="middle" fill="white" font-size="14" font-weight="700">'+(q2>0?'+':q2<0?'−':'0')+'</text>'
  g+='<text x="'+x1+'" y="'+(y+38)+'" text-anchor="middle" fill="'+ink+'" font-size="13">q₁ = '+q1+' µC</text><text x="'+x2+'" y="'+(y+38)+'" text-anchor="middle" fill="'+ink+'" font-size="13">q₂ = '+q2+' µC</text>'
  $('cb-view').innerHTML=svg(g,'Tương tác Coulomb giữa hai điện tích điểm',260)+
   '<div class="rule"><b>'+type+'</b> · Độ lớn lực tương tác: <b>F = '+fixed(F,4)+' N</b> (k = 9×10⁹ N·m²/C², ε = '+eps+').\nTheo định luật III Newton, hai lực F⃗₁₂ và F⃗₂₁ luôn có cùng độ lớn, cùng giá, ngược chiều.</div>'
 }
 ;['cb-q1','cb-q2','cb-r','cb-e'].forEach(id=>$(id).oninput=draw);draw()
},2)

// 2. Electric Field Lab (Superposition of 2 charges + probe point)
lab('physics','efield','Điện trường & Nguyên lí chồng chất',el=>{
 el.innerHTML='<div class="row"><label>Q₁ (nC) <input type="range" id="ef-q1" min="-8" max="8" step="1" value="5"> <output id="ef-q1o">5</output></label>'+
 '<label>Q₂ (nC) <input type="range" id="ef-q2" min="-8" max="8" step="1" value="-5"> <output id="ef-q2o">-5</output></label>'+
 '<label>Điểm khảo sát x (cm) <input type="range" id="ef-mx" min="-18" max="18" step="1" value="0"> <output id="ef-mxo">0</output></label>'+
 '<label>y (cm) <input type="range" id="ef-my" min="-10" max="10" step="1" value="5"> <output id="ef-myo">5</output></label></div><div id="ef-view"></div>'
 function draw(){
  const q1=+$('ef-q1').value,q2=+$('ef-q2').value,mx=+$('ef-mx').value,my=+$('ef-my').value
  $('ef-q1o').textContent=q1;$('ef-q2o').textContent=q2;$('ef-mxo').textContent=mx;$('ef-myo').textContent=my
  const p1=[-10,0],p2=[10,0] // cm
  const fieldAt=(x,y)=>{
   const calc=(q,[qx,qy])=>{
    const dx=(x-qx)/100,dy=(y-qy)/100,r2=Math.max(1e-4,dx*dx+dy*dy),r=sqrt(r2)
    const E=kC*(q*1e-9)/r2
    return [E*dx/r,E*dy/r]
   }
   const e1=calc(q1,p1),e2=calc(q2,p2)
   return {e1,e2,tot:[e1[0]+e2[0],e1[1]+e2[1]]}
  }
  const X=x=>310+x*14,Y=y=>150-y*12
  let g='<rect x="20" y="10" width="580" height="280" rx="8" fill="var(--bg)" stroke="var(--line)"/>'
  // Field direction arrows grid
  for(let gx=-18;gx<=18;gx+=4)for(let gy=-9;gy<=9;gy+=3){
   if(Math.hypot(gx-p1[0],gy)<2.6||Math.hypot(gx-p2[0],gy)<2.6)continue
   const {tot}=fieldAt(gx,gy),mag=Math.hypot(tot[0],tot[1]);if(mag<1)continue
   const ux=tot[0]/mag,uy=tot[1]/mag
   g+=arrow(X(gx)-ux*8,Y(gy)+uy*8,X(gx)+ux*10,Y(gy)-uy*10,'var(--muted)',1.2)
  }
  const {e1,e2,tot}=fieldAt(mx,my),Emag=Math.hypot(tot[0],tot[1]),E1m=Math.hypot(...e1),E2m=Math.hypot(...e2)
  const sc=Emag>0?Math.min(75,28+22*Math.log10(1+Emag/500))/Math.max(E1m,E2m,Emag,1):0
  if(E1m>0)g+=arrow(X(mx),Y(my),X(mx)+e1[0]*sc,Y(my)-e1[1]*sc,red,2)
  if(E2m>0)g+=arrow(X(mx),Y(my),X(mx)+e2[0]*sc,Y(my)-e2[1]*sc,blue,2)
  if(Emag>0)g+=arrow(X(mx),Y(my),X(mx)+tot[0]*sc,Y(my)-tot[1]*sc,green,3.4)
  g+='<circle cx="'+X(p1[0])+'" cy="'+Y(0)+'" r="15" fill="'+(q1>=0?red:blue)+'"/><text x="'+X(p1[0])+'" y="'+(Y(0)+5)+'" text-anchor="middle" fill="white" font-size="13" font-weight="700">Q₁</text>'
  g+='<circle cx="'+X(p2[0])+'" cy="'+Y(0)+'" r="15" fill="'+(q2>=0?red:blue)+'"/><text x="'+X(p2[0])+'" y="'+(Y(0)+5)+'" text-anchor="middle" fill="white" font-size="13" font-weight="700">Q₂</text>'
  g+='<circle cx="'+X(mx)+'" cy="'+Y(my)+'" r="5" fill="'+ink+'"/><text x="'+(X(mx)+8)+'" y="'+(Y(my)-8)+'" fill="'+ink+'" font-size="13" font-weight="700">M</text>'
  $('ef-view').innerHTML=svg(g,'Bản đồ điện trường và vectơ tổng hợp tại M',300)+
   '<div class="rule">Tại M('+mx+' cm, '+my+' cm): <b style="color:'+red+'">E₁ = '+fixed(E1m,1)+' V/m</b> · <b style="color:'+blue+'">E₂ = '+fixed(E2m,1)+' V/m</b> · <b style="color:'+green+'">E tổng hợp = '+fixed(Emag,1)+' V/m</b> (góc '+fixed(atan2(tot[1],tot[0])*180/Math.PI,1)+'° so với trục +Ox).\nĐường sức đi ra từ điện tích dương (đỏ) và hướng vào điện tích âm (xanh).</div>'
 }
 ;['ef-q1','ef-q2','ef-mx','ef-my'].forEach(id=>$(id).oninput=draw);draw()
},2)

// 3. Uniform Electric Field & Projectile Lab
lab('physics','ufield','Điện trường đều & Chuyển động điện tích',el=>{
 el.innerHTML='<div class="row"><label>Hiệu điện thế U (V) <input type="range" id="uf-u" min="50" max="500" step="25" value="200"> <output id="uf-uo">200</output></label>'+
 '<label>Khoảng cách bản d (cm) <input type="range" id="uf-d" min="2" max="10" step="1" value="4"> <output id="uf-do">4</output></label>'+
 '<label>Điện tích thử <select id="uf-q"><option value="-1">Electron (q < 0 · bị hút lên bản +)</option><option value="1">Hạt dương (q > 0 · lệch về bản −)</option></select></label>'+
 '<label>Vận tốc đầu v₀ (×10⁶ m/s) <input type="range" id="uf-v" min="4" max="15" step="1" value="8"> <output id="uf-vo">8</output></label></div><div id="uf-view"></div>'
 function draw(){
  const U=+$('uf-u').value,d=+$('uf-d').value,sign=+$('uf-q').value,v0=+$('uf-v').value
  $('uf-uo').textContent=U;$('uf-do').textContent=d;$('uf-vo').textContent=v0
  const E=U/(d/100) // V/m
  // Normalized acceleration for visual parabola (electron e/m scaled cleanly)
  const qOverM=1.76e11,aPhys=sign*qOverM*E*1e-4 // scaled display
  const L=0.06,tMax=L/(v0*1e6),yDefl=0.5*(sign*1.76e11*E)*tMax*tMax*100 // cm (approx for electron-like mass)
  let g='<rect x="70" y="34" width="460" height="12" fill="'+red+'" rx="3"/><text x="300" y="25" text-anchor="middle" fill="'+red+'" font-size="13" font-weight="700">Bản dương (+)</text>'
  g+='<rect x="70" y="234" width="460" height="12" fill="'+blue+'" rx="3"/><text x="300" y="264" text-anchor="middle" fill="'+blue+'" font-size="13" font-weight="700">Bản âm (−)</text>'
  for(let x=105;x<=500;x+=55)g+=arrow(x,52,x,226,'var(--muted)',1.4)
  g+='<text x="548" y="145" fill="var(--muted)" font-size="14" font-weight="700">E⃗ ↓</text>'
  const pts=[],y0=140,scaleY=85/(d/2)
  let hit=false
  for(let i=0;i<=60;i++){
   const frac=i/60,x=70+frac*460,t=frac*tMax
   const yCm=0.5*(sign*2e10*E)*t*t*100 // visual curve calibrated to plate gap
   const yp=y0+yCm*scaleY
   if(yp<=48||yp>=232){pts.push([x,Math.max(48,Math.min(232,yp))]);hit=true;break}
   pts.push([x,yp])
  }
  const last=pts[pts.length-1]
  g+='<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+orange+'" stroke-width="3"/>'
  g+='<circle cx="'+last[0]+'" cy="'+last[1]+'" r="7" fill="'+(sign>0?red:blue)+'"/>'
  g+=arrow(last[0],last[1],last[0],last[1]+sign*34,green,2.6)+'<text x="'+(last[0]+10)+'" y="'+(last[1]+sign*22)+'" fill="'+green+'" font-size="12" font-weight="700">F⃗, a⃗</text>'
  $('uf-view').innerHTML=svg(g,'Quỹ đạo parabol của điện tích trong điện trường đều',280)+
   '<div class="rule">Cường độ điện trường đều: <b>E = U/d = '+fixed(E,0)+' V/m</b> (hướng từ bản dương xuống bản âm).\nHạt mang điện '+(sign>0?'dương (q > 0) chịu lực F⃗ CÙNG CHIỀU E⃗ nên cong xuống bản âm':'âm (q < 0) chịu lực F⃗ NGƯỢC CHIỀU E⃗ nên cong lên bản dương')+'.\nChuyển động ngang đều (v_x = v₀), chuyển động dọc nhanh dần đều ⇒ quỹ đạo là nhánh parabol'+(hit?' (đã chạm bản tụ!)':'.')+'</div>'
 }
 ;['uf-u','uf-d','uf-q','uf-v'].forEach(id=>$(id).oninput=draw);draw()
},2)

// 4. Electric Potential & Equipotential Lab
lab('physics','epot','Điện thế, Đường đẳng thế & Công lực điện',el=>{
 el.innerHTML='<div class="row"><label>E đều (V/m) <input type="range" id="ep-e" min="100" max="1000" step="50" value="400"> <output id="ep-eo">400</output></label>'+
 '<label>Vị trí M (cm) <input type="range" id="ep-m" min="0" max="20" step="1" value="4"> <output id="ep-mo">4</output></label>'+
 '<label>Vị trí N (cm) <input type="range" id="ep-n" min="0" max="20" step="1" value="14"> <output id="ep-no">14</output></label>'+
 '<label>Điện tích q (µC) <input type="range" id="ep-q" min="-5" max="5" step="1" value="2"> <output id="ep-qo">2</output></label></div><div id="ep-view"></div>'
 function draw(){
  const E=+$('ep-e').value,xm=+$('ep-m').value,xn=+$('ep-n').value,q=+$('ep-q').value
  $('ep-eo').textContent=E;$('ep-mo').textContent=xm;$('ep-no').textContent=xn;$('ep-qo').textContent=q
  const Vmax=E*0.2,Vm=E*(0.2-xm/100),Vn=E*(0.2-xn/100),Umn=Vm-Vn,Amn=q*Umn // µJ
  const WtM=q*Vm,WtN=q*Vn
  const X=x=>60+x*25
  let g=''
  for(let k=0;k<=20;k+=4){
   const x=X(k),Vk=E*(0.2-k/100)
   g+='<line x1="'+x+'" y1="30" x2="'+x+'" y2="210" stroke="'+blue+'" stroke-width="1.5" stroke-dasharray="5 4"/>'
   g+='<text x="'+x+'" y="22" text-anchor="middle" fill="'+blue+'" font-size="12">'+fixed(Vk,0)+' V</text>'
  }
  for(let y=65;y<=185;y+=40)g+=arrow(65,y,555,y,'var(--muted)',1.5)
  g+='<text x="572" y="128" fill="var(--muted)" font-size="14" font-weight="700">E⃗ →</text>'
  g+=arrow(X(xm),125,X(xn),125,orange,3.4)
  g+='<circle cx="'+X(xm)+'" cy="125" r="7" fill="'+red+'"/><text x="'+X(xm)+'" y="152" text-anchor="middle" fill="'+red+'" font-size="13" font-weight="700">M</text>'
  g+='<circle cx="'+X(xn)+'" cy="125" r="7" fill="'+green+'"/><text x="'+X(xn)+'" y="152" text-anchor="middle" fill="'+green+'" font-size="13" font-weight="700">N</text>'
  $('ep-view').innerHTML=svg(g,'Đường đẳng thế vuông góc đường sức điện',235)+
   '<div class="rule">Mốc V = 0 V tại x = 20 cm: <b>V<sub>M</sub> = '+fixed(Vm,1)+' V</b>, <b>V<sub>N</sub> = '+fixed(Vn,1)+' V</b> ⇒ Hiệu điện thế <b>U<sub>MN</sub> = V<sub>M</sub> − V<sub>N</sub> = '+fixed(Umn,1)+' V</b>.\nThế năng điện của q = '+q+' µC: W<sub>M</sub> = qV<sub>M</sub> = '+fixed(WtM,1)+' µJ · W<sub>N</sub> = qV<sub>N</sub> = '+fixed(WtN,1)+' µJ.\nCông của lực điện: <b>A<sub>MN</sub> = q·U<sub>MN</sub> = W<sub>M</sub> − W<sub>N</sub> = '+fixed(Amn,1)+' µJ</b> (dọc theo đường sức điện, điện thế luôn giảm!).</div>'
 }
 ;['ep-e','ep-m','ep-n','ep-q'].forEach(id=>$(id).oninput=draw);draw()
},2)

// 5. Capacitor Lab
lab('physics','cap','Tụ điện · Điện tích, Năng lượng & Ghép tụ',el=>{
 el.innerHTML='<div class="row"><label>C₁ (µF) <input type="range" id="cp-c1" min="2" max="50" step="2" value="10"> <output id="cp-c1o">10</output></label>'+
 '<label>C₂ (µF) <input type="range" id="cp-c2" min="2" max="50" step="2" value="20"> <output id="cp-c2o">20</output></label>'+
 '<label>Cách mắc <select id="cp-m"><option value="single">Chỉ một tụ C₁</option><option value="parallel">Song song (C₁ ∥ C₂)</option><option value="series">Nối tiếp (C₁ nt C₂)</option></select></label>'+
 '<label>Hiệu điện thế U (V) <input type="range" id="cp-u" min="2" max="30" step="1" value="12"> <output id="cp-uo">12</output></label></div><div id="cp-view"></div>'
 function draw(){
  const c1=+$('cp-c1').value,c2=+$('cp-c2').value,m=$('cp-m').value,U=+$('cp-u').value
  $('cp-c1o').textContent=c1;$('cp-c2o').textContent=c2;$('cp-uo').textContent=U
  const Cb=m==='single'?c1:m==='parallel'?c1+c2:(c1*c2)/(c1+c2)
  const {Q_uC,W_mJ}=physics2Calc.capacitor(Cb,U)
  // Charging curve Q(t) = Qmax * (1 - exp(-t/tau))
  const pts=[]
  for(let i=0;i<=50;i++){const t=i/10,f=1-exp(-t);pts.push([65+t*95,215-f*165])}
  let g='<line x1="65" y1="215" x2="565" y2="215" stroke="'+ink+'"/><line x1="65" y1="30" x2="65" y2="215" stroke="'+ink+'"/>'
  g+='<line x1="65" y1="50" x2="565" y2="50" stroke="var(--muted)" stroke-dasharray="5 4"/>'
  g+='<text x="58" y="54" text-anchor="end" fill="'+ink+'" font-size="12">Qmax</text><text x="560" y="234" text-anchor="end" fill="'+ink+'" font-size="12">Thời gian nạp t/τ</text>'
  g+='<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+blue+'" stroke-width="3"/>'
  g+='<text x="315" y="135" fill="'+blue+'" font-size="13">Quá trình tích điện: q(t) = Q₀(1 − e<tspan dy="-5" font-size="10">−t/τ</tspan><tspan dy="5">)</tspan></text>'
  $('cp-view').innerHTML=svg(g,'Đường cong quá trình tích điện tụ điện',245)+
   '<div class="rule">Điện dung tương đương: <b>C<sub>b</sub> = '+fixed(Cb,2)+' µF</b> · Điện tích tích trữ: <b>Q = C<sub>b</sub>·U = '+fixed(Q_uC,1)+' µC</b>.\nNăng lượng điện trường trong tụ: <b>W = ½C<sub>b</sub>U² = '+fixed(W_mJ,3)+' mJ</b>.\n'+(m==='parallel'?'Ghép song song: U₁ = U₂ = '+U+' V, Q₁ = '+fixed(c1*U,1)+' µC, Q₂ = '+fixed(c2*U,1)+' µC.':m==='series'?'Ghép nối tiếp: Q₁ = Q₂ = '+fixed(Q_uC,1)+' µC, U₁ = '+fixed(Q_uC/c1,2)+' V, U₂ = '+fixed(Q_uC/c2,2)+' V.':'Tăng U gấp đôi làm năng lượng W tăng gấp 4 lần.')+'</div>'
 }
 ;['cp-c1','cp-c2','cp-m','cp-u'].forEach(id=>$(id).oninput=draw);draw()
},2)

// 6. Circuit Simulator (Low-voltage virtual only!)
lab('physics','circuit','Circuit Simulator · Mạch điện & Định luật Ohm toàn mạch',el=>{
 el.innerHTML='<p class="muted">Môi trường mô phỏng mạch điện áp thấp ảo (1,5 V – 12 V). Tuyệt đối không đấu nối trực tiếp điện lưới hoặc tạo đoản mạch trong thực tế.</p>'+
 '<div class="row"><label>Sơ đồ mạch <select id="ck-t"><option value="series">Nối tiếp (R₁ nt R₂)</option><option value="parallel">Song song (R₁ ∥ R₂)</option><option value="mixed">Hỗn hợp (R₁ nt (R₂ ∥ R₃))</option></select></label>'+
 '<label>Công tắc K <select id="ck-k"><option value="1">Đóng (Mạch kín)</option><option value="0">Mở (Mạch hở)</option></select></label>'+
 '<label>Suất điện động ℰ (V) <input type="range" id="ck-e" min="1.5" max="12" step="0.5" value="9"> <output id="ck-eo">9</output></label>'+
 '<label>Điện trở trong r (Ω) <input type="range" id="ck-r" min="0" max="4" step="0.5" value="1"> <output id="ck-ro">1</output></label>'+
 '<label>R₁ (Ω) <input type="range" id="ck-r1" min="1" max="20" step="1" value="4"> <output id="ck-r1o">4</output></label>'+
 '<label>R₂ (Ω) <input type="range" id="ck-r2" min="1" max="20" step="1" value="6"> <output id="ck-r2o">6</output></label>'+
 '<label id="ck-r3w">R₃ / Đèn (Ω) <input type="range" id="ck-r3" min="1" max="20" step="1" value="3"> <output id="ck-r3o">3</output></label></div><div id="ck-view"></div>'
 function draw(){
  const topo=$('ck-t').value,closed=$('ck-k').value==='1',E=+$('ck-e').value,r=+$('ck-r').value
  const R1=+$('ck-r1').value,R2=+$('ck-r2').value,R3=+$('ck-r3').value
  $('ck-r3w').hidden=topo!=='mixed'
  $('ck-eo').textContent=E;$('ck-ro').textContent=r;$('ck-r1o').textContent=R1;$('ck-r2o').textContent=R2;$('ck-r3o').textContent=R3
  const res=physics2Calc.circuit(E,r,topo,R1,R2,R3,closed)
  // Left: schematic, Right: U_N(I) characteristic line showing voltage drop Ir
  let sch='<rect x="18" y="32" width="290" height="200" rx="8" fill="none" stroke="'+ink+'" stroke-width="2"/>'
  // Battery on left edge
  sch+='<rect x="8" y="102" width="20" height="60" fill="var(--paper)"/><line x1="6" y1="120" x2="30" y2="120" stroke="'+red+'" stroke-width="4"/><line x1="12" y1="142" x2="24" y2="142" stroke="'+blue+'" stroke-width="4"/>'
  sch+='<text x="36" y="128" fill="'+ink+'" font-size="12" font-weight="700">ℰ='+E+'V</text><text x="36" y="146" fill="var(--muted)" font-size="11">r='+r+'Ω</text>'
  // Switch on bottom edge
  sch+='<rect x="130" y="224" width="52" height="16" fill="var(--paper)"/>'
  sch+=closed?'<line x1="130" y1="232" x2="182" y2="232" stroke="'+green+'" stroke-width="3"/>':'<line x1="130" y1="232" x2="176" y2="212" stroke="'+red+'" stroke-width="3"/>'
  sch+='<text x="156" y="252" text-anchor="middle" fill="'+ink+'" font-size="12">K ('+(closed?'Đóng':'Mở')+')</text>'
  // Ammeter
  sch+='<circle cx="70" cy="32" r="14" fill="var(--paper)" stroke="'+blue+'" stroke-width="2"/><text x="70" y="36" text-anchor="middle" fill="'+blue+'" font-size="12" font-weight="700">A</text>'
  // Resistors on top/right
  if(topo==='series'){
   sch+='<rect x="125" y="20" width="55" height="24" fill="var(--paper)" stroke="'+orange+'" stroke-width="2"/><text x="152" y="36" text-anchor="middle" fill="'+ink+'" font-size="12">R₁='+R1+'Ω</text>'
   sch+='<rect x="215" y="20" width="55" height="24" fill="var(--paper)" stroke="'+orange+'" stroke-width="2"/><text x="242" y="36" text-anchor="middle" fill="'+ink+'" font-size="12">R₂='+R2+'Ω</text>'
  }else if(topo==='parallel'){
   sch+='<rect x="160" y="20" width="66" height="24" fill="var(--paper)" stroke="'+orange+'" stroke-width="2"/><text x="193" y="36" text-anchor="middle" fill="'+ink+'" font-size="12">R₁='+R1+'Ω</text>'
   sch+='<path d="M132,32 V86 H256 V32" fill="none" stroke="'+ink+'" stroke-width="2"/>'
   sch+='<rect x="160" y="74" width="66" height="24" fill="var(--paper)" stroke="'+green+'" stroke-width="2"/><text x="193" y="90" text-anchor="middle" fill="'+ink+'" font-size="12">R₂='+R2+'Ω</text>'
  }else{
   sch+='<rect x="108" y="20" width="52" height="24" fill="var(--paper)" stroke="'+orange+'" stroke-width="2"/><text x="134" y="36" text-anchor="middle" fill="'+ink+'" font-size="12">R₁='+R1+'Ω</text>'
   sch+='<rect x="196" y="20" width="54" height="24" fill="var(--paper)" stroke="'+green+'" stroke-width="2"/><text x="223" y="36" text-anchor="middle" fill="'+ink+'" font-size="12">R₂='+R2+'Ω</text>'
   sch+='<path d="M180,32 V86 H270 V32" fill="none" stroke="'+ink+'" stroke-width="2"/>'
   sch+='<rect x="196" y="74" width="54" height="24" fill="var(--paper)" stroke="'+blue+'" stroke-width="2"/><text x="223" y="90" text-anchor="middle" fill="'+ink+'" font-size="12">R₃='+R3+'Ω</text>'
  }
  if(closed)sch+=arrow(88,20,106,20,red,2.5)+'<text x="97" y="14" text-anchor="middle" fill="'+red+'" font-size="11">I</text>'
  // Right: U_N vs I graph (showing terminal voltage drop)
  const gx0=370,gy0=225,gw=220,gh=180
  const Imax=Math.max(4,res.I*1.35)
  const X=i=>gx0+(i/Imax)*gw,Y=u=>gy0-(u/14)*gh
  let ch='<line x1="'+gx0+'" y1="'+gy0+'" x2="'+(gx0+gw)+'" y2="'+gy0+'" stroke="'+ink+'"/><line x1="'+gx0+'" y1="'+(gy0-gh)+'" x2="'+gx0+'" y2="'+gy0+'" stroke="'+ink+'"/>'
  ch+='<text x="'+(gx0+gw)+'" y="'+(gy0+18)+'" text-anchor="end" fill="'+ink+'" font-size="12">I (A)</text><text x="'+(gx0-6)+'" y="'+(gy0-gh+8)+'" text-anchor="end" fill="'+ink+'" font-size="12">U<tspan dy="3" font-size="9">N</tspan><tspan dy="-3"> (V)</tspan></text>'
  const uEnd=Math.max(0,E-r*Imax),iEnd=r>0?Math.min(Imax,E/r):Imax
  ch+='<line x1="'+X(0)+'" y1="'+Y(E)+'" x2="'+X(iEnd)+'" y2="'+Y(Math.max(0,E-r*iEnd))+'" stroke="'+blue+'" stroke-width="2.4"/>'
  ch+='<circle cx="'+X(res.I)+'" cy="'+Y(res.Un)+'" r="5.5" fill="'+red+'"/>'
  ch+='<text x="'+(gx0+8)+'" y="'+(Y(E)-6)+'" fill="'+blue+'" font-size="12">U<tspan dy="3" font-size="9">N</tspan><tspan dy="-3"> = ℰ − I·r</tspan></text>'
  $('ck-view').innerHTML=svg(sch+ch,'Sơ đồ mạch điện và đặc tuyến nguồn U_N(I)',265)+
   '<div class="rule"><b>Trạng thái: '+(closed?'Mạch kín':'Mạch hở (I = 0, U<sub>N</sub> = ℰ)')+'</b> · R<sub>ngoài</sub> = <b>'+(closed?fixed(res.Rn,2)+' Ω':'∞')+'</b> · Ampe kế A: <b>I = '+fixed(res.I,3)+' A</b> · Vôn kế hai cực nguồn: <b>U<sub>N</sub> = '+fixed(res.Un,3)+' V</b> (sụt áp trong nguồn Ir = '+fixed(E-res.Un,3)+' V).\n'+
   'Chi tiết nhánh: I₁ = '+fixed(res.I1,3)+' A (U₁ = '+fixed(res.U1,2)+' V) · I₂ = '+fixed(res.I2,3)+' A (U₂ = '+fixed(res.U2,2)+' V)'+(topo==='mixed'?' · I₃ = '+fixed(res.I3,3)+' A (U₃ = '+fixed(res.U3,2)+' V)':'')+'.\n'+
   'Công suất mạch ngoài: <b>P<sub>N</sub> = '+fixed(res.Pn,2)+' W</b> · Công suất nguồn: P<sub>ng</sub> = '+fixed(res.Psrc,2)+' W · Hiệu suất: <b>H = '+fixed(res.H*100,1)+'%</b>.</div>'
 }
 ;['ck-t','ck-k','ck-e','ck-r','ck-r1','ck-r2','ck-r3'].forEach(id=>$(id).oninput=draw);draw()
},2)

if(typeof module!=='undefined')module.exports=physics2Calc
})()
