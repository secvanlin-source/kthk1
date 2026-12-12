(()=>{
const {sin,cos,tan,PI:p,abs,sqrt}=Math
const fixed=x=>Number.isFinite(x)?String(+x.toFixed(5)):'—'
const ink='var(--ink)',blue='var(--accent)',orange='#c46b24',green='#159481'
const range=(label,id,min,max,v,step=1)=>'<label>'+label+' <input type="range" data-m="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"> <output></output></label>'
const select=(label,id,a)=>'<label>'+label+' <select data-m="'+id+'">'+a.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label>'
const line=([x,y],[u,v],col=ink,w=1,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'
const dot=([x,y],col=blue,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
const tag=([x,y],t,col=ink,anc='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anc+'" font-size="16" fill="'+col+'">'+t+'</text>'
const poly=(pts,c=blue,w=2.3)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const svg=(s,t,h=300,w=620)=>'<svg role="img" aria-label="'+t+'" viewBox="0 0 '+w+' '+h+'" style="display:block;margin:10px auto;width:100%;max-width:'+Math.round(w*1.3)+'px">'+s+'</svg>'
function mount(el,controls,draw){
 el.innerHTML='<div class="row">'+controls+'<button type="button" data-reset>Đặt lại</button></div><div data-view aria-live="polite"></div>'
 const inputs=[...el.querySelectorAll('[data-m]')],initial=inputs.map(i=>i.value)
 const view=el.querySelector('[data-view]')
 function run(){
  const state={}
  for(const i of inputs){state[i.dataset.m]=+i.value;if(i.nextElementSibling?.tagName==='OUTPUT')i.nextElementSibling.textContent=i.value}
  view.innerHTML=draw(state)
 }
 el.querySelector('[data-reset]').onclick=()=>{inputs.forEach((i,k)=>i.value=initial[k]);run()}
 inputs.forEach(i=>i.oninput=run);run()
 return {run,view,get:id=>inputs.find(i=>i.dataset.m===id)}
}
lab('math','trig','Đường tròn, đồ thị và nghiệm lượng giác',el=>{
 const names=['sin','cos','tan','cot']
 mount(el,select('Hàm','f',names)+range('Góc x (°)','a',-360,360,45)+range('Mức m','m',-2,2,.1,.05),({f,a,m})=>{
  const x=a*p/180,fx=[sin,cos,t=>tan(t),t=>1/tan(t)][f],fn=names[f],cx=cos(x),sy=sin(x)
  const o=[145,146],pt=[145+104*cx,146-104*sy],val=abs(fx(x))>1e10?'Không xác định':fixed(fx(x))
  let ring='<circle cx="145" cy="146" r="104" fill="none" stroke="'+blue+'" stroke-width="2"/>'+line([15,146],[273,146])+line([145,16],[145,274])+tag([265,135],'x')+tag([158,18],'y')
  ring+=line(o,pt,ink,2)+line(o,[pt[0],146],orange,4)+line([pt[0],146],pt,green,4)+dot(pt)+tag([pt[0],pt[1]-10],'M')
  let chart=line([22,150],[598,150])+line([310,13],[310,287])
  const map=(t,y)=>[310+44*t,150-54*y]
  for(let k=-2;k<=2;k++)chart+=tag([map(k*p,0)[0],172],['−2π','−π','0','π','2π'][k+2])
  for(let k=-2;k<=2;k++)if(k)chart+=line([23,150-k*54],[597,150-k*54],'var(--line)')+tag([11,155-k*54],k)
  let pts=[]
  for(let i=-360;i<=360;i++){
   const t=i*p/180,v=fx(t)
   if(abs(v)>2.45){if(pts.length)chart+=poly(pts);pts=[]}else pts.push(map(t,v))
  }
  chart+=poly(pts)+line(map(-2*p,m),map(2*p,m),orange,2,'5 4')+line(map(x,-2.5),map(x,2.5),green,1,'4 4')
  if(abs(fx(x))<2.5)chart+=dot(map(x,fx(x)),green)
  const roots=[]
  if(f>=2||abs(m)<=1){
   const alpha=[Math.asin(m),Math.acos(m),Math.atan(m),Math.atan2(1,m)][f]
   const bases=[[alpha,p-alpha],[alpha,-alpha],[alpha],[alpha]][f]
   for(const b of bases) for(let k=-4;k<=4;k++){
    const r=b+k*(f<2?2*p:p)
    if(abs(r)<=2*p+1e-10&&!roots.some(t=>abs(t-r)<1e-7)){roots.push(r);chart+=dot(map(r,m),orange,4)}
   }
  }
  return '<div class="grid"><div>'+svg(ring,'M trên đường tròn đơn vị',290,290)+'</div><div style="align-self:center"><b>x = '+fixed(x)+' rad</b><p>Hoành độ cos x = '+fixed(cx)+'<br>Tung độ sin x = '+fixed(sy)+'<br>'+fn+' x = '+val+'</p>Đổi góc x để di chuyển M. Đường đứng nét đứt bên dưới chỉ góc đang xét. Phần |y| > 2,45 nằm ngoài khung vẽ.</div></div>'+svg(chart,'Giao điểm đồ thị '+fn+' và đường ngang y = '+m)+'<b>'+fn+' x = '+m+' trên [−2π, 2π]</b><p>'+(roots.length?roots.sort((a,b)=>a-b).map(r=>fixed(r*180/p)+'°').join(' · '):'Vô nghiệm vì |m| > 1.')+'</p>Đổi m để quan sát các nghiệm tại chấm cam. Các số đo làm tròn đến 5 chữ số thập phân.'
 })
})
lab('math','seq','So sánh cấp số cộng và cấp số nhân',el=>{
 mount(el,range('u₁','a',1,10,3)+range('d','d',-5,5,2)+range('q','q',-1.5,1.5,1.3,.1)+range('Số hạng','n',2,15,9),({a,d,q,n})=>{
  const seq=Array.from({length:n},(_,i)=>[a+i*d,a*q**i]),hi=Math.max(0,...seq.flat()),lo=Math.min(0,...seq.flat())
  const X=i=>58+i*518/(n-1),Y=v=>240-(v-lo)*210/(hi-lo)
  let chart=line([50,Y(0)],[591,Y(0)])+line([50,18],[50,250])+tag([47,31],fixed(hi),ink,'end')+tag([47,244],fixed(lo),ink,'end')
  for(let j=0;j<2;j++){const pts=seq.map((s,i)=>[X(i),Y(s[j])]),c=j?orange:blue;chart+=poly(pts,c)+pts.map(t=>dot(t,c,4)).join('')}
  chart+=seq.map((s,i)=>tag([X(i),267],i+1)).join('')
  const row=(j,c,l)=>'<b style="color:'+c+'">'+l+'</b> · uₙ = '+fixed(seq.at(-1)[j])+' · Sₙ = '+fixed(seq.reduce((s,x)=>s+x[j],0))+'<br>'
  return svg(chart,'Số hạng theo chỉ số n',280)+row(0,blue,'Cộng d')+row(1,orange,'Nhân q')+'<p>Mỗi chấm là một số hạng, đường nối chỉ để theo dõi. Thử q âm để thấy sự đổi dấu, hoặc q = 1 để xem dãy hằng.</p><details><summary>Bảng số hạng</summary><table><tr><th>n</th><th>Cộng</th><th>Nhân</th></tr>'+seq.map(([x,y],i)=>'<tr><td>'+(i+1)+'</td><td>'+fixed(x)+'</td><td>'+fixed(y)+'</td></tr>').join('')+'</table></details>'
 })
})
function grouped(f){
 const N=f.reduce((x,y)=>x+y,0),max=Math.max(...f)
 const mean=f.reduce((s,v,i)=>s+(5+10*i)*v,0)/N
 const quart=[1,2,3].map(k=>{let F=0;for(let i=0;i<f.length;i++){if(f[i]>0&&F+f[i]>=N*k/4)return i*10+10*(N*k/4-F)/f[i];F+=f[i]}})
 const i=f.indexOf(max),a=max-(f[i-1]||0),b=max-(f[i+1]||0)
 const mode=f.filter(x=>x===max).length===1?10*i+10*a/(a+b):null
 return {N,mean,quart,mode}
}
lab('math','stat','Bảng ghép nhóm, trung bình và tứ phân vị',el=>{
 mount(el,Array.from({length:5},(_,i)=>range('['+10*i+', '+10*(i+1)+')','f'+i,0,30,[4,7,12,8,3][i])).join(''),state=>{
  const f=Object.values(state),{N,mean,quart,mode}=grouped(f)
  if(!N)return '<p>Mẫu trống. Tăng ít nhất một tần số để tính.</p>'
  const scaled=180/Math.max(...f),X=t=>40+10.8*t
  let chart=line([40,220],[580,220])
  f.forEach((v,i)=>{const x=X(i*10),h=v*scaled;chart+='<rect x="'+x+'" y="'+(220-h)+'" width="107" height="'+h+'" fill="'+blue+'" opacity=".28"/>'+tag([x+54,210-h],v)+tag([x,244],i*10)})
  chart+=tag([580,244],50)+line([X(mean),12],[X(mean),221],orange,3)
  quart.forEach((v,i)=>chart+=line([X(v),220],[X(v),255+12*i],green,2)+tag([X(v),270+12*i],'Q'+(i+1),green))
  let sum=0
  return svg(chart,'Tần số từng nhóm, trục ngang là giá trị đo')+'<p>N = '+N+' · <b>Trung bình (vạch cam) ≈ '+fixed(mean)+'</b><br>Q₁, Me, Q₃ ≈ '+quart.map(fixed).join(' · ')+'<br>'+(mode==null?'Nhiều nhóm cùng đạt đỉnh, không chọn mốt duy nhất.':'Mốt ≈ '+fixed(mode))+'</p><table><tr><th>Nhóm</th><th>f</th><th>Tích lũy</th><th>f × c</th></tr>'+f.map((v,i)=>'<tr><td>['+10*i+', '+10*(i+1)+')</td><td>'+v+'</td><td>'+(sum+=v)+'</td><td>'+v*(5+10*i)+'</td></tr>').join('')+'</table><p>Khi tích lũy đạt đúng vị trí tứ phân vị tại cận chung, công cụ dùng cận trên của nhóm vừa đạt. Thử tăng tần số nhóm cuối rồi so sánh mức dịch chuyển của trung bình và trung vị.</p>'
 })
})
lab('math','lim','Giới hạn hai phía và điểm gián đoạn',el=>{
 mount(el,select('Hai nhánh f(x) khi x ≠ 1','f',['(x²−1)/(x−1)','|x−1|/(x−1)','1/(x−1)'])+range('f(1)','v',-2,3,1,.5)+range('Độ gần k','k',1,6,2),({f,v,k})=>{
  const fn=[x=>x+1,x=>Math.sign(x-1),x=>1/(x-1)][f],pt=(x,y)=>[210+x*100,155-y*40],h=10**-k
  let chart=line([20,155],[600,155])+line([210,10],[210,295])+tag([310,175],'1')+tag([600,145],'x')+tag([225,20],'y')+line([310,15],[310,295],ink,1,'3 6')
  for(let i=-3;i<=3;i++)if(i)chart+=tag([190,160-40*i],i)
  for(const sign of [-1,1]){
   const pts=[],c=sign<0?blue:orange
   for(let j=1;j<285;j++){let x=1+sign*j/100;if(abs(fn(x))<=3.5)pts.push(pt(x,fn(x)))}
   chart+=poly(pts,c,3)
   if(f!==2)chart+=dot(pt(1,f?sign:2),c,7)+dot(pt(1,f?sign:2),'var(--paper)',5)+dot(pt(1+sign*h,fn(1+sign*h)),c,3)
  }
  chart+=dot(pt(1,v),ink,5)
  const row=j=>{let d=10**-j;return '<tr><td>10⁻'+j+'</td><td>'+[2-d,-1,-(10**j)][f]+'</td><td>'+[2+d,1,10**j][f]+'</td></tr>'}
  return svg(chart,'Đồ thị với điểm x = 1 và hai nhánh')+'<p>Chấm đặc là giá trị gán tại 1. Vòng rỗng đánh dấu đầu nhánh bị loại. Bảng dưới lấy h = 10 mũ −k.</p><table><tr><th>h</th><th>f(1−h)</th><th>f(1+h)</th></tr>'+Array.from({length:k},(_,i)=>row(i+1)).join('')+'</table><p>'+['Hai phía cùng tiến tới 2. '+(v===2?'Hàm liên tục vì f(1) = 2.':'Gián đoạn có thể khử. Đặt f(1) = 2 để lấp lỗ.'),'Bên trái là −1, bên phải là 1. Không giá trị f(1) nào nối được hai nhánh.','Trái tiến tới −∞, phải tới +∞. Tiệm cận đứng x = 1 vẫn tồn tại khi gán thêm một điểm.'][f]+'</p>'
 })
})

const diff=(a,b)=>a.map((v,i)=>v-b[i]),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],prod=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),len=a=>Math.hypot(...a)
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const solid={A:[-1,-1,0],B:[1,-1,0],C:[1,1,0],D:[-1,1,0],S:[0,0,2]}
const faces=['ADCB','ABS','BCS','CDS','DAS']
const edges=['AB','BC','CD','DA','SA','SB','SC','SD']
function normal([A,B,C]){return cross(diff(B,A),diff(C,A))}
// Intersect an arbitrary plane through three points with each pyramid edge, deduplicate and order cyclically.
function cut(points){
 const n=normal(points)
 if(len(n)<1e-7)return []
 const dist=t=>prod(n,diff(t,points[0]))
 let vertices=[]
 function push(point){if(!vertices.some(x=>len(diff(x,point))<1e-7))vertices.push(point)}
 for(const [a,b] of edges){
  const A=solid[a],B=solid[b],l=dist(A),r=dist(B)
  if(abs(l)<1e-8)push(A)
  if(abs(r)<1e-8)push(B)
  if(l*r<0)push(mix(A,B,l/(l-r)))
 }
 if(vertices.length<3)return vertices
 const mid=[0,1,2].map(i=>vertices.reduce((s,x)=>s+x[i],0)/vertices.length)
 const u=diff(vertices[0],mid),v=cross(n,u)
 const angle=x=>Math.atan2(prod(diff(x,mid),v),prod(diff(x,mid),u))
 return vertices.sort((a,b)=>angle(a)-angle(b))
}
lab('math','space','Hình học không gian 3D · Dựng thiết diện',el=>{
 const modes=['Thiết diện MNP','Hai đường chéo nhau','Giao tuyến và giao điểm','Song song với đáy','Chiếu song song','Mặt phẳng qua ba điểm']
 const controls=select('Bài toán','mode',modes)+range('Xoay (°)','yaw',0,360,324)+range('Nâng (°)','tilt',-85,85,22)+range('Thu phóng (%)','zoom',55,165,97)+select('Hiển thị','show',['Cả khối','Bỏ cạnh khuất','Chỉ đối tượng xét','Ẩn mặt tô'])+range('SM/SA (%)','m',0,100,50)+range('SN/SB (%)','n',0,100,65)+range('SP/SC (%)','p',0,100,42)+range('Độ xiên tia','d',-1,1,.35,.05)+['U','V','W'].map((k,i)=>select(k,k,['A','B','C','D','S','O'].slice(i).concat(['A','B','C','D','S','O'].slice(0,i)))).join('')+range('Bước','step',1,3,3)
 let gui
 const choices=Array.from({length:3},(_,i)=>'ABCDSO'.slice(i)+'ABCDSO'.slice(0,i))
 function render(st){
  let {mode,yaw,tilt,zoom,show,step,d}=st
  for(const [key,modes] of Object.entries({m:[0,3],n:[0],p:[0],d:[4],U:[5],V:[5],W:[5]}))el.querySelector('[data-m="'+key+'"]').parentElement.hidden=!modes.includes(mode)
  let u=yaw*p/180,v=tilt*p/180
  const right=[cos(u),sin(u),0],up=[-sin(u)*sin(v),cos(u)*sin(v),cos(v)],eye=cross(right,up)
  const points={...solid,O:[0,0,0]}
  const t=st.m/100
  points.M=mix(points.S,points.A,t)
  points.N=mix(points.S,points.B,mode===3?t:st.n/100)
  points.P=mix(points.S,points.C,mode===3?t:st.p/100)
  points.Q=mix(points.S,points.D,t)
  points.H=[2*d,0,0]
  const mobile=el.clientWidth<460, center=mobile?227:310
  const project=P=>[center+zoom*prod(right,P),211-zoom*prod(up,diff(P,[0,0,.85]))]
  const pos=i=>project(points[i])
  const vis=faces.filter(f=>prod(normal([...f].map(k=>points[k])),eye)>1e-7)
  let s='',planes='',over='',back='',top='',labels=new Set(show===2?[]:'ABCDS'),notes=[],warn=''
  for(let e of edges){
   const [a,b]=e
   const visible=vis.some(f=>f.includes(a)&&f.includes(b))
   if(show!==2){
    if(visible)top+=line(pos(a),pos(b),ink,1.9)
    else if(show!==1)back+=line(pos(a),pos(b),'var(--muted)',1.5,'6 6')
   }
  }
  function plane(ps,c){
   if(show!==3)planes+='<polygon points="'+ps.map(project).join(' ')+'" fill="'+c+'" fill-opacity=".19" stroke="'+c+'" stroke-width="1.5"/>'
  }
  function mark(str,c=blue,dash=''){
   for(let i=0;i<str.length;i++){
    const b=str[i];labels.add(b)
    if(i)over+=line(pos(str[i-1]),pos(b),c,3,dash)
    over+=dot(pos(b),c,4)
   }
  }
  if(mode===0||mode===3){
   const ps=[points.M,points.N,points.P],section=cut(ps)
   const valid=mode===0?[st.m,st.n,st.p].every(a=>a>0&&a<100):t>0&&t<1
   notes=mode===0?['Đặt M, N, P trên SA, SB, SC theo các tỉ số đã chọn. Ba điểm không thẳng hàng xác định mặt phẳng.','Nối MN trong (SAB), NP trong (SBC). Muốn tìm vết cắt còn lại, xét giao của mặt phẳng với các cạnh SD, DA, DC.','Đặt O = AC ∩ BD và I = MP ∩ SO. Khi đó (MNP) ∩ (SBD) = NI. Kéo dài NI gặp SD tại Q nếu hai đường không song song. Nếu Q nằm trên đoạn SD, nối MQ, PQ. Nếu không, hai đường qua M, P theo vết cắt trên (SAD), (SCD) sẽ gặp AD và CD. Khi NI ∥ SD, hai vết này cùng song song SD.']:['Đặt M, N, P ở cùng tỉ lệ trên SA, SB, SC.','Theo Thalès trong tam giác SAB và SBC, MN ∥ AB, NP ∥ BC. Hai đường cắt nhau và đều nằm ngoài mặt đáy nên (MNP) ∥ (ABCD).','Lấy Q trên SD cùng tỉ lệ. Thiết diện MNPQ là hình vuông có tỉ số diện tích so với đáy bằng (SM/SA)² = '+fixed(t*t)+'.']
   if(!valid){
    warn='Tỉ lệ ở đầu mút có thể làm trùng đỉnh hoặc trùng mặt. Hãy đặt các tỉ lệ trong khoảng mở (0%, 100%) để dùng phép dựng này.'
    notes=['Điểm ở đầu mút của một cạnh.','Kiểm tra các điểm phân biệt trước khi nối.','Mô hình dừng phép dựng ở trường hợp biên.']
   }
   mark('M');mark('N');mark('P')
   if(valid&&step>=2)mark('MNP')
   if(valid&&step===3){
    plane(section,green)
    over+=poly([...section,section[0]].map(project),green,3)
    for(const pt of section)over+=dot(project(pt),green,5)
    if(mode===3)mark('Q',green)
    else{
     points.I=mix(points.M,points.P,st.m/(st.m+st.p))
     mark('MP',blue,'5 4')
     mark('SO',blue,'5 4')
     mark('NI',orange,'5 4')
     const onSD=section.find(z=>abs(z[0]+z[1])<1e-6&&z[0]<0&&abs(z[2]-2*(1+z[0]))<1e-6)
     if(onSD){points.Q=onSD;mark('IQ',orange,'5 4');mark('Q',green)}
     else{
      points.E=section.find(z=>abs(z[0]+1)<1e-6&&abs(z[2])<1e-6)
      points.F=section.find(z=>abs(z[1]-1)<1e-6&&abs(z[2])<1e-6)
      if(points.E&&points.F){mark('E',green);mark('F',green)}
     }
     notes[2]+=' Với dữ liệu này, thiết diện có '+section.length+' cạnh.'
    }
   }
  }else if(mode===1){
   notes=['Xét cạnh SA và cạnh BC của đáy.','Mặt phẳng qua BC và A chính là mặt đáy vì A không nằm trên BC.','Nếu SA và BC đồng phẳng, mặt đó phải là mặt đáy, kéo theo S thuộc đáy. Điều này vô lí nên SA và BC chéo nhau. Xoay để thấy điểm cắt biểu kiến biến mất.']
   mark('SA');mark('BC',orange)
   if(step>=2)plane([solid.A,solid.B,solid.C,solid.D],orange)
   if(step===3)mark('AB','var(--muted)','5 5')
  }else if(mode===2){
   notes=['Mặt (SAC) đi qua S và đường chéo AC.','Mặt (SBD) chứa BD. Lấy O là giao điểm hai đường chéo. Vì O thuộc BD nên O chính là giao điểm AC với (SBD).','S, O cùng thuộc cả hai mặt và S ≠ O. Giao tuyến của (SAC) và (SBD) là đường SO.']
   plane([solid.S,solid.A,solid.C],blue);mark('AC')
   if(step>=2){plane([solid.S,solid.B,solid.D],orange);mark('BD',orange);mark('O',green)}
   if(step===3)mark('SO',green)
  }else if(mode===4){
   notes=['Chọn (ABCD) làm mặt phẳng chiếu. Bốn đỉnh đáy giữ nguyên.','Qua S kẻ đường theo phương đã chọn cắt (ABCD) ở H. Thay độ xiên tia để di chuyển H.','S chiếu thành H, mỗi cạnh bên thành đoạn nối H với ảnh của đỉnh đáy tương ứng. H có thể nằm ngoài hình vuông vì mặt phẳng chiếu kéo dài vô hạn.']
   plane([solid.A,solid.B,solid.C,solid.D],blue);mark('ABCDA')
   if(step>=2)mark('SH',orange,'5 4')
   if(step===3)for(const k of 'ABCD')mark('H'+k,green)
  }else{
   const ks=['U','V','W'].map((k,i)=>choices[i][st[k]]),ps=ks.map(k=>points[k]),section=cut(ps)
   notes=['Chọn ba điểm, O là tâm đáy. Hai điểm đầu phân biệt xác định một đường thẳng.','Kiểm tra điểm thứ ba có nằm trên đường đó hay không.','Ba điểm không thẳng hàng xác định mặt phẳng duy nhất. Vùng tô là phần chung của mặt phẳng và khối chóp.']
   mark(ks.slice(0,step).join(''),orange)
   if(len(normal(ps))<1e-7){
    warn='Các điểm trùng nhau hoặc thẳng hàng. Chưa có mặt phẳng duy nhất.'
    notes[2]='Đổi ít nhất một điểm để xác định mặt phẳng.'
   }else if(step===3){plane(section,blue);over+=poly([...section,section[0]].map(project),blue)}
  }
  s=back+planes+top+over
  const used=[]
  for(const k of labels){
   let [x,y]=pos(k)
   if(!Number.isFinite(x)||!Number.isFinite(y))continue
   x=Math.max(12,Math.min(2*center-12,x+(x<center?-15:15)));y=Math.max(18,Math.min(408,y+(y<210?-9:18)))
   for(let j=0;j<8&&used.some(([a,b])=>abs(a-x)<17&&abs(b-y)<17);j++)y+=y>380?-18:18
   used.push([x,y])
   s+=tag([x,y],k).replace('font-size="16"','font-size="'+(mobile?22:17)+'" font-weight="600" paint-order="stroke" stroke="var(--paper)" stroke-width="3"')
  }
  return '<div style="touch-action:none;cursor:grab" data-model>'+svg(s,'Hình chóp S.ABCD với đáy vuông, nét đứt biểu diễn cạnh khuất.',420,center*2)+'</div><div class="row"><button data-back '+(step===1?'disabled':'')+'>Lùi bước</button><b>'+step+' / 3</b><button data-next '+(step===3?'disabled':'')+'>Tiếp theo</button><button data-front>Nhìn chính diện</button><button data-top>Nhìn từ trên</button></div><p class="muted">Kéo hình để xoay hoặc dùng thanh trượt. Nét đứt mảnh là cạnh khuất. Nét đậm là đối tượng đang xét, kể cả khi nằm phía sau. Nét đứt đậm chỉ đường dựng phụ. O là tâm đáy.</p>'+(warn?'<p class="tip">'+warn+'</p>':'')+'<ol>'+notes.slice(0,step).map(x=>'<li>'+x+'</li>').join('')+'</ol>'
 }
 gui=mount(el,controls,render)
 gui.get('mode').oninput=()=>{gui.get('step').value=1;gui.run()}
 const set=(k,v)=>gui.get(k).value=v
 const read=k=>+gui.get(k).value
 gui.view.onclick=e=>{
  const b=e.target.dataset
  if('next'in b||'back'in b)set('step',read('step')+('next'in b?1:-1))
  else if('front'in b||'top'in b){set('yaw',0);set('tilt','front'in b?0:85)}
  else return
  gui.run()
 }
 let drag
 gui.view.onpointerdown=e=>{if(e.target.closest('[data-model]')){gui.view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,read('yaw'),read('tilt')]}}
 gui.view.onpointermove=e=>{if(!drag)return;set('yaw',((drag[2]+drag[0]-e.clientX)%360+360)%360);set('tilt',drag[3]+e.clientY-drag[1]);gui.run()}
 gui.view.onlostpointercapture=gui.view.onpointerup=gui.view.onpointercancel=()=>drag=null
})
})()
