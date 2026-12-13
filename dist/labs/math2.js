(()=>{
const {sin,cos,tan,log,exp,pow,PI:p,abs,sqrt}=Math
const fixed=(x,d=4)=>Number.isFinite(x)?String(+x.toFixed(d)):'—'
const ink='var(--ink)',blue='var(--accent)',orange='#c46b24',green='#159481',red='#c0392b'
const line=([x,y],[u,v],col=ink,w=1,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'
const dot=([x,y],col=blue,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
const tag=([x,y],t,col=ink,anc='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anc+'" font-size="14" fill="'+col+'">'+t+'</text>'
const poly=(pts,c=blue,w=2.4)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const svg=(s,t,h=320,w=620)=>'<svg role="img" aria-label="'+t+'" viewBox="0 0 '+w+' '+h+'" style="display:block;margin:10px auto;width:100%;max-width:'+Math.round(w*1.25)+'px">'+s+'</svg>'

// Pure math helpers exported for unit testing
const math2Calc={
 expSolve:(a,m)=>m>0&&a>0&&a!==1?log(m)/log(a):NaN,
 growth:(n0,r,t)=>n0*pow(1+r,t),
 probUnion:(pa,pb,pab)=>pa+pb-pab,
 derivNum:(fn,x,h=1e-6)=>(fn(x+h)-fn(x-h))/(2*h),
 pyramidVol:(B,h)=>B*h/3,
 prismVol:(B,h)=>B*h
}

// 1. Exp/Log Lab
lab('math','explog','Hàm số mũ, lôgarit & tăng trưởng',el=>{
 el.innerHTML='<div class="row"><label>Chế độ <select id="el-mode"><option value="graph">Đồ thị y = aˣ & y = logₐx</option><option value="grow">Mô phỏng tăng trưởng / suy giảm</option></select></label>'+
 '<label id="el-aw">Cơ số a <input type="range" id="el-a" min="0.25" max="3.5" step="0.05" value="2"> <output id="el-ao">2</output></label>'+
 '<label id="el-mw">Đường ngang y = m <input type="range" id="el-m" min="-2" max="4" step="0.1" value="2"> <output id="el-mo">2</output></label>'+
 '<label id="el-rw" hidden>Tốc độ r (%/kì) <input type="range" id="el-r" min="-30" max="40" step="2" value="12"> <output id="el-ro">12%</output></label>'+
 '<label id="el-tw" hidden>Số chu kì t <input type="range" id="el-t" min="2" max="20" step="1" value="10"> <output id="el-to">10</output></label>'+
 '<button type="button" id="el-rst">Đặt lại</button></div><div id="el-view"></div>'
 const mode=$('el-mode'),aEl=$('el-a'),mEl=$('el-m'),rEl=$('el-r'),tEl=$('el-t'),view=$('el-view')
 function draw(){
  const md=mode.value
  $('el-aw').hidden=$('el-mw').hidden=md!=='graph'
  $('el-rw').hidden=$('el-tw').hidden=md!=='grow'
  if(md==='graph'){
   let a=+aEl.value;if(abs(a-1)<0.03)a=1.05
   const m=+mEl.value
   $('el-ao').textContent=fixed(a,2);$('el-mo').textContent=fixed(m,1)
   const X=x=>310+x*55,Y=y=>165-y*38
   let g=line([30,165],[590,165])+line([310,15],[310,305])+tag([585,154],'x')+tag([324,22],'y')
   for(let k=-4;k<=4;k++)if(k){g+=line([X(k),15],[X(k),305],'var(--line)',1)+tag([X(k),182],k)}
   for(let k=-3;k<=3;k++)if(k){g+=line([30,Y(k)],[590,Y(k)],'var(--line)',1)+tag([296,Y(k)+5],k,ink,'end')}
   // Symmetry line y = x
   g+=line([X(-3.6),Y(-3.6)],[X(3.6),Y(3.6)],'var(--muted)',1.4,'6 5')+tag([X(3.1),Y(3.3)],'y = x','var(--muted)')
   // y = a^x
   const expPts=[],logPts=[]
   for(let i=-450;i<=450;i+=5){const x=i/100,y=pow(a,x);if(y>=-3.8&&y<=3.9)expPts.push([X(x),Y(y)])}
   for(let i=4;i<=480;i+=4){const x=i/100,y=log(x)/log(a);if(y>=-3.8&&y<=3.9)logPts.push([X(x),Y(y)])}
   g+=poly(expPts,blue,2.6)+poly(logPts,orange,2.6)
   g+=dot([X(0),Y(1)],blue,4.5)+dot([X(1),Y(0)],orange,4.5)
   // Line y = m
   g+=line([30,Y(m)],[590,Y(m)],green,1.8,'5 4')+tag([540,Y(m)-6],'y = '+fixed(m,1),green)
   const xExp=math2Calc.expSolve(a,m),xLog=pow(a,m)
   if(Number.isFinite(xExp)&&abs(xExp)<=4.8)g+=dot([X(xExp),Y(m)],blue,6)
   if(xLog>0&&xLog<=4.8)g+=dot([X(xLog),Y(m)],orange,6)
   const mono=a>1?'Đồng biến (giữ chiều bất phương trình)':'Nghịch biến (đổi chiều bất phương trình!)'
   const ineq=m<=0?(a>1?'aˣ > m đúng với mọi x ∈ ℝ':'aˣ > m đúng với mọi x ∈ ℝ'):(a>1?'aˣ > '+fixed(m,1)+' ⇔ x > '+fixed(xExp,3):'aˣ > '+fixed(m,1)+' ⇔ x < '+fixed(xExp,3))
   view.innerHTML=svg(g,'Đồ thị hàm số mũ và lôgarit')+
   '<div class="rule"><b style="color:'+blue+'">y = '+fixed(a,2)+'ˣ</b> · <b style="color:'+orange+'">y = log<sub>'+fixed(a,2)+'</sub>(x)</b> · Đối xứng qua y = x.\nTính đơn điệu: <b>'+mono+'</b>\nGiao điểm với y = '+fixed(m,1)+': phương trình aˣ = m '+(m>0?'có nghiệm duy nhất x = '+fixed(xExp,4):'vô nghiệm vì aˣ > 0')+' · phương trình logₐx = m có nghiệm x = '+fixed(xLog,4)+'.\nBất phương trình: '+ineq+'.</div>'
  }else{
   const r=+rEl.value/100,T=+tEl.value
   $('el-ro').textContent=rEl.value+'%';$('el-to').textContent=T
   const vals=Array.from({length:T+1},(_,k)=>math2Calc.growth(100,r,k))
   const maxV=Math.max(120,...vals)
   const X=k=>60+k*(520/T),Y=v=>265-(v/maxV)*225
   let g=line([60,265],[590,265])+line([60,25],[60,265])+tag([50,40],fixed(maxV,0),ink,'end')+tag([50,268],'0',ink,'end')
   const pts=vals.map((v,k)=>[X(k),Y(v)])
   g+=poly(pts,r>=0?green:red,2.6)+pts.map(pt=>dot(pt,r>=0?green:red,4)).join('')
   for(let k=0;k<=T;k+=Math.max(1,Math.floor(T/6)))g+=tag([X(k),286],k)
   const halfOrDouble=r>0?'Thời gian tăng gấp đôi: t ≈ '+fixed(log(2)/log(1+r),2)+' chu kì.':r<0?'Thời gian giảm một nửa (chu kì bán rã): t ≈ '+fixed(log(0.5)/log(1+r),2)+' chu kì.':'Giá trị không đổi (r = 0%).'
   view.innerHTML=svg(g,'Đồ thị tăng trưởng và suy giảm theo hàm mũ',305)+
   '<div class="rule">Mô hình N(t) = 100·(1 '+(r>=0?'+ ':'− ')+fixed(abs(r),2)+')ᵗ · Sau '+T+' chu kì: <b>N('+T+') = '+fixed(vals[T],2)+'</b>.\n'+halfOrDouble+'</div>'
  }
 }
 $('el-rst').onclick=()=>{mode.value='graph';aEl.value=2;mEl.value=2;rEl.value=12;tEl.value=10;draw()}
 ;[mode,aEl,mEl,rEl,tEl].forEach(x=>x.oninput=draw);draw()
},2)

// 2. 3D Perpendicular Geometry Lab (6 standard solids + step-by-step highlight)
lab('math','perp3d','Hình học 3D · Quan hệ vuông góc & Thể tích',el=>{
 const solids=[
  {id:'cube',name:'Hình lập phương',B:(a)=>a*a,h:(a)=>a,vol:(a)=>a*a*a,
   build:(a)=>({P:{A:[-a/2,-a/2,0],B:[a/2,-a/2,0],C:[a/2,a/2,0],D:[-a/2,a/2,0],A1:[-a/2,-a/2,a],B1:[a/2,-a/2,a],C1:[a/2,a/2,a],D1:[-a/2,a/2,a],O:[0,0,0]},
    E:[['A','B'],['B','C'],['C','D'],['D','A'],['A1','B1'],['B1','C1'],['C1','D1'],['D1','A1'],['A','A1'],['B','B1'],['C','C1'],['D','D1']],
    focus:'AC ⊥ B1D1 & d(A1,(ABCD)) = a',
    steps:[
     {msg:'Bước 1: Cạnh bên AA1 ⊥ (ABCD) nên hình chiếu của A1 lên đáy là A; đường pháp tuyến của đáy song song AA1.',segs:[['A','A1',blue,3]],planes:[['A','B','C','D']]},
     {msg:'Bước 2: Đường chéo BD là hình chiếu của B1D1 lên đáy. Vì AC ⊥ BD nên góc (AC, B1D1) = 90°.',segs:[['A','C',green,3],['B','D',orange,2.5,'5 4'],['B1','D1',orange,3]],planes:[['A','B','C','D']]},
     {msg:'Bước 3: Đoạn vuông góc chung của AA1 và BC là AB (độ dài a). Thể tích V = a³.',segs:[['A','A1',blue,3],['B','C',blue,3],['A','B',red,3.5]],planes:[['A','B','C','D']]}
    ]})},
  {id:'box',name:'Hình hộp chữ nhật',B:(a,b)=>a*b,h:(a,b,c)=>c,vol:(a,b,c)=>a*b*c,
   build:(a,b,c)=>({P:{A:[-a/2,-b/2,0],B:[a/2,-b/2,0],C:[a/2,b/2,0],D:[-a/2,b/2,0],A1:[-a/2,-b/2,c],B1:[a/2,-b/2,c],C1:[a/2,b/2,c],D1:[-a/2,b/2,c]},
    E:[['A','B'],['B','C'],['C','D'],['D','A'],['A1','B1'],['B1','C1'],['C1','D1'],['D1','A1'],['A','A1'],['B','B1'],['C','C1'],['D','D1']],
    focus:'Góc giữa A1C và (ABCD)',
    steps:[
     {msg:'Bước 1: A1A ⊥ (ABCD) nên hình chiếu vuông góc của đường chéo A1C lên đáy là AC.',segs:[['A','A1',blue,3],['A1','C',orange,3]],planes:[['A','B','C','D']]},
     {msg:'Bước 2: Góc giữa A1C và (ABCD) là ∠A1CA với tan(α) = c / √(a²+b²).',segs:[['A','A1',blue,3],['A1','C',orange,3],['A','C',green,3]],planes:[['A','A1','C']]},
     {msg:'Bước 3: Mặt (ADD1A1) ⊥ (ABCD) theo giao tuyến AD. Thể tích V = a·b·c.',segs:[['A','D',red,3],['A','A1',blue,3],['A','B',green,2.5]],planes:[['A','D','D1','A1']]}
    ]})},
  {id:'pyr3',name:'Hình chóp tam giác (SA ⊥ đáy)',B:(a,b)=>a*b/2,h:(a,b,c)=>c,vol:(a,b,c)=>a*b*c/6,
   build:(a,b,c)=>({P:{A:[-a/2,-b/3,0],B:[a/2,-b/3,0],C:[a/2,2*b/3,0],S:[-a/2,-b/3,c],H:[a/2*(1-(c*c)/(a*a+c*c)) - a/2*(c*c)/(a*a+c*c), -b/3, (a*a*c)/(a*a+c*c)]},
    E:[['A','B'],['B','C'],['C','A'],['S','A'],['S','B'],['S','C']],
    focus:'BC ⊥ (SAB) & d(A,(SBC)) = AH',
    steps:[
     {msg:'Bước 1: Đáy ΔABC vuông tại B và SA ⊥ (ABC) ⇒ BC ⊥ AB và BC ⊥ SA ⇒ BC ⊥ (SAB).',segs:[['S','A',blue,3],['A','B',green,3],['B','C',orange,3]],planes:[['S','A','B']]},
     {msg:'Bước 2: Từ (SBC) chứa BC ⊥ (SAB) suy ra hai mặt phẳng (SBC) ⊥ (SAB).',segs:[['B','C',orange,3],['S','B',blue,2.5]],planes:[['S','A','B'],['S','B','C']]},
     {msg:'Bước 3: Hạ AH ⊥ SB thì AH ⊥ (SBC), nên d(A,(SBC)) = AH = (a·c)/√(a²+c²). Thể tích V = (1/3)Bh.',segs:[['A','H',red,3.5],['S','B',blue,2.5],['S','A',green,2.5]],planes:[['S','B','C']]}
    ]})},
  {id:'pyr4',name:'Hình chóp tứ giác (SA ⊥ đáy)',B:(a,b)=>a*b,h:(a,b,c)=>c,vol:(a,b,c)=>a*b*c/3,
   build:(a,b,c)=>({P:{A:[-a/2,-b/2,0],B:[a/2,-b/2,0],C:[a/2,b/2,0],D:[-a/2,b/2,0],S:[-a/2,-b/2,c]},
    E:[['A','B'],['B','C'],['C','D'],['D','A'],['S','A'],['S','B'],['S','C'],['S','D']],
    focus:'Góc nhị diện [S, CD, A]',
    steps:[
     {msg:'Bước 1: SA ⊥ (ABCD), đáy hình chữ nhật nên CD ⊥ AD và CD ⊥ SA ⇒ CD ⊥ (SAD).',segs:[['S','A',blue,3],['A','D',green,3],['C','D',orange,3]],planes:[['S','A','D']]},
     {msg:'Bước 2: Vì AD ⊥ CD và SD ⊥ CD tại D nên góc phẳng nhị diện [S, CD, A] là ∠SDA = arctan(c/b).',segs:[['A','D',green,3],['S','D',red,3],['C','D',orange,3]],planes:[['S','C','D'],['A','B','C','D']]},
     {msg:'Bước 3: Chiều cao h = SA = c, diện tích đáy B = a·b, thể tích V = (1/3)abc.',segs:[['S','A',red,3.5]],planes:[['A','B','C','D']]}
    ]})},
  {id:'regpyr',name:'Hình chóp tứ giác đều',B:(a)=>a*a,h:(a,b,c)=>c,vol:(a,b,c)=>a*a*c/3,
   build:(a,b,c)=>({P:{A:[-a/2,-a/2,0],B:[a/2,-a/2,0],C:[a/2,a/2,0],D:[-a/2,a/2,0],O:[0,0,0],M:[0,a/2,0],S:[0,0,c]},
    E:[['A','B'],['B','C'],['C','D'],['D','A'],['S','A'],['S','B'],['S','C'],['S','D']],
    focus:'Đường cao SO & góc mặt bên – đáy',
    steps:[
     {msg:'Bước 1: Tâm O = AC ∩ BD là hình chiếu vuông góc của đỉnh S lên mặt đáy (ABCD).',segs:[['S','O',red,3.5],['A','C',blue,1.8,'5 4'],['B','D',blue,1.8,'5 4']],planes:[['A','B','C','D']]},
     {msg:'Bước 2: Gọi M là trung điểm CD. Ta có OM ⊥ CD và SM ⊥ CD ⇒ góc nhị diện [S, CD, O] là ∠SMO = arctan(2c/a).',segs:[['S','O',red,3],['O','M',green,3],['S','M',orange,3],['C','D',blue,3]],planes:[['S','O','M']]},
     {msg:'Bước 3: Diện tích đáy B = a², đường cao h = SO = c, thể tích V = (1/3)a²c.',segs:[['S','O',red,3.5]],planes:[['A','B','C','D']]}
    ]})},
  {id:'prism',name:'Hình lăng trụ đứng tam giác',B:(a,b)=>a*b/2,h:(a,b,c)=>c,vol:(a,b,c)=>a*b*c/2,
   build:(a,b,c)=>({P:{A:[-a/2,-b/3,0],B:[a/2,-b/3,0],C:[a/2,2*b/3,0],A1:[-a/2,-b/3,c],B1:[a/2,-b/3,c],C1:[a/2,2*b/3,c]},
    E:[['A','B'],['B','C'],['C','A'],['A1','B1'],['B1','C1'],['C1','A1'],['A','A1'],['B','B1'],['C','C1']],
    focus:'Mặt bên vuông góc đáy & Thể tích V = Bh',
    steps:[
     {msg:'Bước 1: Các cạnh bên AA1, BB1, CC1 đều vuông góc với cả hai mặt đáy (ABC) và (A1B1C1).',segs:[['A','A1',blue,3],['B','B1',blue,3],['C','C1',blue,3]],planes:[['A','B','C']]},
     {msg:'Bước 2: Vì ΔABC vuông tại B nên BC ⊥ (ABB1A1) ⇒ hai mặt bên (BCC1B1) và (ABB1A1) vuông góc nhau.',segs:[['B','C',orange,3],['B','B1',red,3]],planes:[['A','B','B1','A1'],['B','C','C1','B1']]},
     {msg:'Bước 3: Khoảng cách giữa hai đáy là h = c. Thể tích lăng trụ đứng V = B·h = (1/2)abc.',segs:[['A','A1',red,3.5],['A','B',green,2.5],['B','C',green,2.5]],planes:[['A','B','C']]}
    ]})}
 ]
 el.innerHTML='<div class="row"><label>Khối 3D <select id="p3-s">'+solids.map((s,i)=>'<option value="'+i+'">'+s.name+'</option>').join('')+'</select></label>'+
 '<label>Cạnh a <input type="range" id="p3-a" min="1.5" max="4" step="0.5" value="2.5"> <output id="p3-ao">2.5</output></label>'+
 '<label>Cạnh b <input type="range" id="p3-b" min="1.5" max="4" step="0.5" value="2.5"> <output id="p3-bo">2.5</output></label>'+
 '<label>Cao c <input type="range" id="p3-c" min="1.5" max="4.5" step="0.5" value="3"> <output id="p3-co">3</output></label>'+
 '<label>Xoay (°) <input type="range" id="p3-y" min="0" max="360" value="35"> <output id="p3-yo">35</output></label>'+
 '<label>Nâng (°) <input type="range" id="p3-t" min="10" max="65" value="26"> <output id="p3-to">26</output></label>'+
 '<label>Bước chứng minh <input type="range" id="p3-st" min="1" max="3" value="2"> <output id="p3-sto">2/3</output></label></div><div id="p3-view"></div>'
 function draw(){
  const s=solids[+$('p3-s').value],a=+$('p3-a').value,b=+$('p3-b').value,c=+$('p3-c').value
  const yaw=+$('p3-y').value*p/180,tilt=+$('p3-t').value*p/180,st=+$('p3-st').value
  $('p3-ao').textContent=a;$('p3-bo').textContent=b;$('p3-co').textContent=c;$('p3-yo').textContent=$('p3-y').value;$('p3-to').textContent=$('p3-t').value;$('p3-sto').textContent=st+'/3'
  const m=s.build(a,b,c),scale=58
  const right=[cos(yaw),sin(yaw),0],up=[-sin(yaw)*sin(tilt),cos(yaw)*sin(tilt),cos(tilt)]
  const proj=([x,y,z])=>[310+scale*(right[0]*x+right[1]*y),245-scale*(up[0]*x+up[1]*y+up[2]*z)]
  let out=''
  const cur=m.steps[st-1]
  for(const pl of cur.planes)out+='<polygon points="'+pl.map(k=>proj(m.P[k]).join(',')).join(' ')+'" fill="'+blue+'" fill-opacity="0.12" stroke="'+blue+'" stroke-width="1"/>'
  for(const [u,v] of m.E)out+=line(proj(m.P[u]),proj(m.P[v]),ink,1.6)
  for(const [u,v,col,w,dash] of cur.segs)out+=line(proj(m.P[u]),proj(m.P[v]),col,w,dash||'')
  for(const [k,pt] of Object.entries(m.P)){const q=proj(pt);out+=dot(q,k==='S'||k==='H'||k==='O'?red:blue,3.5)+tag([q[0]+9,q[1]-6],k,ink,'start')}
  const B=s.B(a,b,c),H=s.h(a,b,c),V=s.vol(a,b,c)
  const extraAngle=s.id==='box'?'Góc (A1C, đáy) = '+fixed(Math.atan(c/Math.hypot(a,b))*180/p,2)+'°':
   s.id==='pyr4'?'Góc nhị diện [S, CD, A] = '+fixed(Math.atan(c/b)*180/p,2)+'°':
   s.id==='regpyr'?'Góc nhị diện [S, CD, O] = '+fixed(Math.atan(2*c/a)*180/p,2)+'°':
   s.id==='pyr3'?'Khoảng cách d(A, (SBC)) = AH = '+fixed(a*c/Math.hypot(a,c),3):
   s.id==='cube'?'Đường chéo không gian AC1 = '+fixed(a*sqrt(3),3):'Khoảng cách hai đáy = '+fixed(c,2)
  $('p3-view').innerHTML=svg(out,'Mô hình 3D '+s.name,330)+
  '<div class="rule"><b>'+s.name+'</b> · '+m.focus+'\nDiện tích đáy B = <b>'+fixed(B,3)+'</b> · Chiều cao h = <b>'+fixed(H,3)+'</b> · Thể tích V = <b>'+fixed(V,3)+'</b> · '+extraAngle+'</div>'+
  '<div class="tip"><b>Đồng bộ từng bước chứng minh ('+st+'/3)</b>\n'+m.steps.map((x,i)=>(i+1===st?'▶ ':'  ')+x.msg).join('\n')+'</div>'
 }
 ;['p3-s','p3-a','p3-b','p3-c','p3-y','p3-t','p3-st'].forEach(id=>$(id).oninput=draw);draw()
},2)

// 3. Probability Lab (Venn + N-trial Simulator + Tree)
lab('math','prob','Xác suất · Biểu đồ Venn & Mô phỏng thực nghiệm',el=>{
 el.innerHTML='<div class="row"><button type="button" id="pr-t0" class="primary">Biểu đồ Venn & Độc lập/Xung khắc</button><button type="button" id="pr-t1">Mô phỏng N lượt (Xu / Xúc xắc / Thẻ)</button></div><div id="pr-box"></div>'
 let tab=0
 function renderTab(){
  $('pr-t0').className=tab===0?'primary':''
  $('pr-t1').className=tab===1?'primary':''
  if(tab===0){
   $('pr-box').innerHTML='<div class="row" style="margin-top:12px"><label>P(A) <input type="range" id="pa" min="0.05" max="0.9" step="0.05" value="0.5"> <output id="pao">0.5</output></label><label>P(B) <input type="range" id="pb" min="0.05" max="0.9" step="0.05" value="0.4"> <output id="pbo">0.4</output></label><label>P(A ∩ B) <input type="range" id="pab" min="0" max="0.4" step="0.01" value="0.2"> <output id="pabo">0.2</output></label><button type="button" id="pr-ind">Đặt Độc lập</button><button type="button" id="pr-dis">Đặt Xung khắc</button></div><div id="pr-venn"></div>'
   function drawV(){
    const pa=+$('pa').value,pb=+$('pb').value
    const minI=Math.max(0,+(pa+pb-1).toFixed(2)),maxI=+Math.min(pa,pb).toFixed(2)
    $('pab').min=minI;$('pab').max=maxI
    let pab=Math.min(maxI,Math.max(minI,+$('pab').value));$('pab').value=pab
    $('pao').textContent=fixed(pa,2);$('pbo').textContent=fixed(pb,2);$('pabo').textContent=fixed(pab,2)
    const pun=math2Calc.probUnion(pa,pb,pab),pnot=1-pun,prod=pa*pb
    const isDis=pab<1e-6,isInd=abs(pab-prod)<0.006
    const sep=isDis?150:135-95*(pab/Math.max(0.01,maxI))
    const rA=55+40*sqrt(pa),rB=55+40*sqrt(pb),cA=310-sep/2,cB=310+sep/2
    const g='<rect x="20" y="15" width="580" height="250" rx="10" fill="none" stroke="var(--line)" stroke-width="2"/>'+tag([575,38],'Ω (1,00)','var(--muted)','end')+
     '<circle cx="'+cA+'" cy="145" r="'+rA+'" fill="'+blue+'" fill-opacity="0.22" stroke="'+blue+'" stroke-width="2.2"/>'+
     '<circle cx="'+cB+'" cy="145" r="'+rB+'" fill="'+orange+'" fill-opacity="0.22" stroke="'+orange+'" stroke-width="2.2"/>'+
     tag([cA-rA/2,145],'A\\B: '+fixed(pa-pab,2),blue)+tag([cB+rB/2,145],'B\\A: '+fixed(pb-pab,2),orange)+
     (isDis?tag([310,145],'A ∩ B = ∅',red):tag([(cA+cB)/2,145],'A∩B: '+fixed(pab,2),ink))+
     tag([310,250],'Ngoài A∪B: '+fixed(pnot,2),'var(--muted)')
    $('pr-venn').innerHTML=svg(g,'Biểu đồ Venn tương tác',280)+
     '<div class="rule">P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = <b>'+fixed(pun,3)+'</b> · P(Ā) = '+fixed(1-pa,2)+' · P(A)·P(B) = '+fixed(prod,3)+'\nTrạng thái: <b>'+(isDis?'Xung khắc (A ∩ B = ∅) — không thể độc lập vì P(A)P(B) > 0':isInd?'Độc lập (P(A ∩ B) ≈ P(A)·P(B))':'Không xung khắc và không độc lập')+'</b>.</div>'
   }
   $('pr-ind').onclick=()=>{$('pab').value=(+$('pa').value*+$('pb').value).toFixed(2);drawV()}
   $('pr-dis').onclick=()=>{$('pab').value=0;drawV()}
   ;['pa','pb','pab'].forEach(id=>$(id).oninput=drawV);drawV()
  }else{
   $('pr-box').innerHTML='<div class="row" style="margin-top:12px"><label>Phép thử <select id="sim-type"><option value="coin">Tung 2 đồng xu (cả 2 ngửa · p = 0,25)</option><option value="dice">Gieo 1 xúc xắc (ra mặt chẵn · p = 0,50)</option><option value="card">Rút thẻ 1..10 (chia hết cho 3 · p = 0,30)</option></select></label><button type="button" id="sim-10">+10 lượt</button><button type="button" id="sim-100" class="primary">+100 lượt</button><button type="button" id="sim-rst">Đặt lại</button></div><div id="sim-out"></div>'
   let total=0,hits=0,hist=[]
   const specs={coin:{p:0.25,trial:()=>Math.random()<0.5&&Math.random()<0.5,tree:'Xu 1 (0,5 N / 0,5 S) → Xu 2 (0,5 N / 0,5 S) ⇒ P(NN) = 0,5 × 0,5 = 0,25'},
    dice:{p:0.5,trial:()=>Math.floor(Math.random()*6+1)%2===0,tree:'Ω = {1,2,3,4,5,6} · A = {2,4,6} ⇒ P(A) = 3/6 = 0,50'},
    card:{p:0.3,trial:()=>Math.floor(Math.random()*10+1)%3===0,tree:'Thẻ {1..10} · Bội của 3 = {3,6,9} ⇒ P(A) = 3/10 = 0,30'}}
   function drawSim(){
    const sp=specs[$('sim-type').value],freq=total?hits/total:0
    const X=i=>55+(hist.length>1?i*(535/(hist.length-1)):0),Y=v=>230-v*195
    let g=line([55,230],[595,230])+line([55,25],[55,230])+line([55,Y(sp.p)],[595,Y(sp.p)],orange,2,'6 4')+tag([590,Y(sp.p)-6],'Lí thuyết '+sp.p,orange,'end')+tag([48,40],'1,0',ink,'end')+tag([48,234],'0,0',ink,'end')
    if(hist.length>1)g+=poly(hist.map((v,i)=>[X(i),Y(v)]),blue,2.2)
    $('sim-out').innerHTML=svg(g,'Tần suất thực nghiệm tiến gần xác suất lí thuyết',255)+
     '<div class="rule">Số lượt thử: <b>'+total+'</b> · Số lần biến cố xảy ra: <b>'+hits+'</b> · Tần suất thực nghiệm: <b>'+(total?fixed(freq,4):'—')+'</b> · Xác suất lí thuyết: <b>'+sp.p+'</b>\nCây khả năng / Không gian mẫu: '+sp.tree+'</div>'
   }
   function runN(n){const sp=specs[$('sim-type').value];for(let i=0;i<n;i++){total++;if(sp.trial())hits++;if(hist.length<250||total%5===0)hist.push(hits/total)}drawSim()}
   $('sim-10').onclick=()=>runN(10);$('sim-100').onclick=()=>runN(100)
   $('sim-rst').onclick=$('sim-type').onchange=()=>{total=0;hits=0;hist=[];drawSim()}
   runN(30)
  }
 }
 $('pr-t0').onclick=()=>{tab=0;renderTab()};$('pr-t1').onclick=()=>{tab=1;renderTab()};renderTab()
},2)

// 4. Derivative Lab (Secant -> Tangent + f vs f' + Kinematics)
lab('math','deriv','Đạo hàm · Cát tuyến, Tiếp tuyến & Vận tốc',el=>{
 const funcs=[
  {name:'f(x) = 0,5x²',f:x=>0.5*x*x,df:x=>x,d2f:()=>1,label:'f′(x) = x',kin:'s(t) = 0,5t² (chuyển động thẳng nhanh dần đều)'},
  {name:'f(x) = 0,25x³ − 1,5x',f:x=>0.25*x*x*x-1.5*x,df:x=>0.75*x*x-1.5,d2f:x=>1.5*x,label:'f′(x) = 0,75x² − 1,5',kin:'s(t) = 0,25t³ − 1,5t'},
  {name:'f(x) = sin(x)',f:x=>sin(x),df:x=>cos(x),d2f:x=>-sin(x),label:'f′(x) = cos(x)',kin:'s(t) = sin(t) (dao động điều hòa)'},
  {name:'f(x) = e^(0,5x)',f:x=>exp(0.5*x),df:x=>0.5*exp(0.5*x),d2f:x=>0.25*exp(0.5*x),label:'f′(x) = 0,5e<sup>0,5x</sup>',kin:'s(t) = e<sup>0,5t</sup>'}
 ]
 el.innerHTML='<div class="row"><label>Hàm số <select id="dv-f">'+funcs.map((f,i)=>'<option value="'+i+'">'+f.name+'</option>').join('')+'</select></label>'+
 '<label>Điểm khảo sát x₀ <input type="range" id="dv-x" min="-2.5" max="2.5" step="0.1" value="1"> <output id="dv-xo">1</output></label>'+
 '<label>Số gia h (cát tuyến) <input type="range" id="dv-h" min="0.05" max="2" step="0.05" value="1"> <output id="dv-ho">1</output></label>'+
 '<button type="button" id="dv-rst">Đặt lại</button></div><div id="dv-view"></div>'
 function draw(){
  const fn=funcs[+$('dv-f').value],x0=+$('dv-x').value,h=+$('dv-h').value
  $('dv-xo').textContent=fixed(x0,1);$('dv-ho').textContent=fixed(h,2)
  const y0=fn.f(x0),yh=fn.f(x0+h),kSec=(yh-y0)/h,kTan=fn.df(x0),acc=fn.d2f(x0)
  const X=x=>310+x*75,Y=y=>155-y*38
  let g=line([25,155],[595,155])+line([310,15],[310,295])+tag([588,144],'x')+tag([324,24],'y')
  const pts=[],dpts=[]
  for(let i=-360;i<=360;i+=5){const x=i/100,y=fn.f(x),dy=fn.df(x);if(abs(y)<=3.6)pts.push([X(x),Y(y)]);if(abs(dy)<=3.6)dpts.push([X(x),Y(dy)])}
  g+=poly(pts,blue,2.6)+poly(dpts,green,1.8)
  // Tangent line & Secant line
  const xL=-3.5,xR=3.5
  g+=line([X(xL),Y(y0+kTan*(xL-x0))],[X(xR),Y(y0+kTan*(xR-x0))],red,2)
  g+=line([X(xL),Y(y0+kSec*(xL-x0))],[X(xR),Y(y0+kSec*(xR-x0))],orange,1.8,'6 4')
  g+=dot([X(x0),Y(y0)],red,5.5)+dot([X(x0+h),Y(yh)],orange,5)+dot([X(x0),Y(kTan)],green,4.5)
  const bTan=y0-kTan*x0
  $('dv-view').innerHTML=svg(g,'Đồ thị f(x), f′(x), cát tuyến và tiếp tuyến',310)+
  '<div class="rule"><b style="color:'+blue+'">'+fmt(fn.name)+'</b> · <b style="color:'+green+'">'+fn.label+'</b>\n'+
  'Hệ số góc cát tuyến (vận tốc trung bình trên ['+fixed(x0,1)+', '+fixed(x0+h,2)+']): <b>Δy/Δx = '+fixed(kSec,4)+'</b>\n'+
  'Đạo hàm tại x₀ (hệ số góc tiếp tuyến đỏ / vận tốc tức thời): <b>f′('+fixed(x0,1)+') = '+fixed(kTan,4)+'</b> · Đạo hàm cấp hai (gia tốc): <b>f″('+fixed(x0,1)+') = '+fixed(acc,4)+'</b>\n'+
  'Phương trình tiếp tuyến: <b>y = '+fixed(kTan,3)+'x '+(bTan>=0?'+ ':'− ')+fixed(abs(bTan),3)+'</b>. Kéo h về 0,05 để quan sát cát tuyến cam tiến sát tiếp tuyến đỏ.</div>'
 }
 $('dv-rst').onclick=()=>{$('dv-f').value=0;$('dv-x').value=1;$('dv-h').value=1;draw()}
 ;['dv-f','dv-x','dv-h'].forEach(id=>$(id).oninput=draw);draw()
},2)

if(typeof module!=='undefined')module.exports=math2Calc
})()
