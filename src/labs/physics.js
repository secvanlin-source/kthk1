(()=>{
const {PI:pi,cos,sin,sqrt,abs,exp,hypot,atan2}=Math, tau=2*pi
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const fmt=(x,p=2)=>Number(x.toFixed(p)).toLocaleString('vi',{maximumFractionDigits:p})
const blue='#67e8f9',gold='#ffcf76',pink='#f998aa',white='#eefaff',grid='#436275'
const text=(x,y,v,c=white,size=17)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'">'+v+'</text>'
const line=(x,y,a,b,c=grid,w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>'
const dot=(x,y,r=5,c=blue)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const path=(x,w,y,f,c=blue,n=220)=>'<polyline points="'+range(n+1,i=>(x+i*w/n).toFixed(2)+','+(y-f(i/n)).toFixed(2)+' ')+'" stroke="'+c+'" fill="none" stroke-width="2.5"/>'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const chart=(y,f,c)=>line(60,y,608,y)+range(9,i=>line(60+68*i,y-32,60+68*i,y+32,grid,1,'3 4'))+path(60,544,y,f,c)
function make(id,name,params,fn,note,dynamic=true){
 lab('physics',id,name,el=>{
 const v={},get=s=>el.querySelector(s)
 el.innerHTML='<div class="grid">'+params.map(([k,label,min,max,step,start])=>{
 v[k]=start??0
 return '<label>'+label+(Array.isArray(min)?'<select data-k="'+k+'">'+min.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select>':' <output></output><input data-k="'+k+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'" style="width:100%;margin-inline:0">')+'</label>'
 }).join('')+'</div><div style="margin:16px auto;max-width:820px"><svg role="img" aria-label="'+name+'" style="display:block;background:#0d293b;width:100%;border-radius:7px" viewBox="0 0 640 400"></svg></div><div class="row">'+(dynamic?'<button data-play class="primary">Chạy</button><button data-back>− 0,05 s</button><button data-next>+ 0,05 s</button><label>Tốc độ <select data-rate><option value=".1">0,1×</option><option value=".25">0,25×</option><option value=".5">0,5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label>':'')+'<button data-reset>Đặt lại</button></div><div class="rule"></div><p class="muted">'+note+'</p>'
 let t=0,play=false,raf,visible=true,prev=0
 const svg=get('svg'),out=get('.rule'),controls=[...el.querySelectorAll('[data-k]')]
 const draw=()=>{
 let [h,image,legend]=fn(v,t)
 svg.setAttribute('viewBox','0 0 640 '+h)
 svg.innerHTML=image
 out.textContent=(dynamic?'t = '+fmt(t)+' s   ·   ':'')+legend
 }
 function read(){
 for(let x of controls){
 v[x.dataset.k]=+x.value
 const o=x.parentNode.querySelector('output')
 if(o)o.textContent=fmt(+x.value,4)
 }
 draw()
 }
 for(let x of controls)x.oninput=read
 function animate(now){
 if(!play||!visible||!el.isConnected)return
 if(!document.hidden&&now-prev>=32){t+=Math.min(.08,(now-prev)/1000)*+get('[data-rate]').value;draw();prev=now}
 raf=requestAnimationFrame(animate)
 }
 function running(b){
 play=b;cancelAnimationFrame(raf)
 if(dynamic)get('[data-play]').textContent=play?'Tạm dừng':'Chạy'
 if(play&&visible){prev=performance.now();raf=requestAnimationFrame(animate)}
 }
 const watcher=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;running(play)})
 watcher.observe(el)
 if(dynamic){
 get('[data-play]').onclick=()=>running(!play)
 for(let [k,step] of [['back',-.05],['next',.05]])get('[data-'+k+']').onclick=()=>{running(false);t=Math.max(0,t+step);draw()}
 }
 get('[data-reset]').onclick=()=>{running(false);t=0;controls.forEach((x,i)=>x.value=params[i][5]??0);if(dynamic)get('[data-rate]').value='1';read()}
 read()
 return ()=>{running(false);watcher.disconnect()}
 })
}
make('motion','Dao động · Pha, li độ và năng lượng',[
 ['A','Biên độ A (cm)',1,10,.5,6],['f','Tần số f (Hz)',.25,3,.25,1],['p','Pha đầu (°)',-180,180,15,30],['m','Khối lượng (kg)',.1,2,.1,.5]
],({A,f,p,m},t)=>{
 const w=tau*f,phase=w*t+p*pi/180,c=cos(phase),s=sin(phase),x=90+63*c,y=92-63*s,E=.5*m*(w*A/100)**2
 let img='<circle cx="90" cy="92" r="63" fill="none" stroke="'+grid+'" stroke-width="2"/>'+line(17,92,163,92)+line(90,19,90,165)+line(90,92,x,y,blue,2)+dot(x,y)+line(x,y,x,177,blue,1,'4 4')+line(27,177,153,177)+dot(x,177,7,gold)
 img+=text(190,32,'x = '+fmt(A*c)+' cm',blue,21)+text(190,62,'v = '+fmt(-w*A*s)+' cm/s',gold,21)+text(190,92,'a = '+fmt(-w*w*A*c)+' cm/s²',pink,21)
 img+=text(190,128,'Thế năng '+fmt(100*c*c,1)+'%',blue)+text(400,128,'Động năng '+fmt(100*s*s,1)+'%',gold)+rect(190,142,410,16,gold)+rect(190,142,410*c*c,16,blue)
 const cursor=60+544*((t*f/2)%1)
 ;[blue,gold,pink].forEach((color,j)=>{
 let yy=236+j*88,g=u=>30*cos(2*tau*u+p*pi/180+j*pi/2)
 img+=text(20,yy+5,['x','v','a'][j],color,21)+chart(yy,g,color)+dot(cursor,yy-g((cursor-60)/544),5,color)
 })
 img+=line(cursor,198,cursor,447,white,1,'5 4')+text(54,468,'0')+text(321,468,'T')+text(557,468,'2T')
 return [482,img,'T = '+fmt(1/f,3)+' s. Cơ năng '+fmt(E,5)+' J. Thế năng '+fmt(E*c*c,5)+' J. Động năng '+fmt(E*s*s,5)+' J.']
},'Ba đường dùng cùng trục thời gian, mỗi đại lượng được chia cho giá trị cực đại của chính nó. Vòng pha có bán kính quy ước bằng 1. Chấm vàng là hình chiếu x/A. Dừng lúc x bằng 0 để xem vận tốc và động năng.')
make('res','Tắt dần và đỉnh cộng hưởng',[
 ['f','Tần số riêng (Hz)',.5,2,.1,1],['r','Tỉ số f kích thích / f riêng',.1,2,.01,1],['z','Hệ số tắt dần tương đối ζ',.04,.6,.02,.14]
],({f,r,z},t)=>{
 const w=tau*f,wd=w*sqrt(1-z*z),env=u=>exp(-z*w*u),free=u=>env(u)*cos(wd*u),amp=r=>1/hypot(1-r*r,2*z*r),lag=atan2(2*z*r,1-r*r),force=u=>amp(r)*cos(r*w*u-lag),peak=sqrt(1-2*z*z),mx=amp(peak)
 const tt=t%(4/f),xx=60+544*tt*f/4,base=t-tt
 let img=text(20,28,'Tự do có cản · đường bao giảm dần',blue)+chart(83,u=>30*free(base+4*u/f),blue)+dot(xx,83-30*free(t))
 for(const k of [-1,1])img+=path(60,544,83,u=>k*30*env(base+4*u/f),grid)
 img+=text(20,155,'Cưỡng bức ổn định · biên độ '+fmt(amp(r))+' lần độ lệch tĩnh',gold)+chart(207,u=>30*force(base+4*u/f)/mx,gold)+dot(xx,207-30*force(t)/mx,5,gold)+text(55,261,fmt(base)+' s')+text(505,261,fmt(base+4/f)+' s')
 img+=text(20,297,'Đáp ứng biên độ theo tỉ số tần số',white)+line(60,425,606,425)+path(60,544,425,u=>105*amp(2*u)/mx,white)+line(60+272*r,425,60+272*r,425-105*amp(r)/mx,gold,2)+dot(60+272*r,425-105*amp(r)/mx,6,gold)+text(54,449,'0')+text(320,449,'1')+text(595,449,'2')
 return [462,img,'Kích thích '+fmt(r*f,3)+' Hz. Đỉnh biên độ ở '+fmt(f*peak,3)+' Hz. Hệ số khuếch đại cực đại '+fmt(mx)+'. Cửa sổ quan sát rộng 4 chu kì riêng.']
},'Mở rộng · Lực cản tỉ lệ vận tốc. Đường trên là nghiệm tự do có pha ban đầu bằng 0 trong biểu thức cos có đường bao mũ. Đường giữa chỉ xét trạng thái ổn định. Hai đồ thị dưới chia cho đỉnh ứng với ζ đang chọn. So sánh độ cao tuyệt đối bằng số lần khuếch đại.')
make('wave','Sóng ngang, sóng dọc và độ trễ',[
 ['f','Tần số (Hz)',.25,3,.25,1],['v','Tốc độ truyền (m/s)',1,6,.5,2],['d','Khoảng cách MN (m)',0,4,.1,1],['dir','Chiều truyền',['Sang phải','Sang trái']]
],({f,v,d,dir},t)=>{
 const lambda=v/f,k=tau/lambda,a=Math.min(.2,lambda/8),u=(x,t0=t)=>cos(tau*f*t0+(dir?1:-1)*k*x),xx=50+135*d
 let img=text(20,30,'Sóng ngang · ảnh theo x (m)     '+(dir?'←':'→'),blue)+line(50,102,590,102)+path(50,540,102,z=>44*u(4*z),blue,540)
 img+=range(5,i=>text(46+135*i,174,i))+dot(50,102-44*u(0),6,white)+dot(xx,102-44*u(d),6,gold)
 img+=text(20,212,'Sóng dọc · theo dõi một phần tử màu vàng',gold)+range(81,i=>dot(50+135*(i/20+a*u(i/20)),267,2.6,blue))+line(xx,227,xx,299,grid,1,'4 3')+dot(xx+135*a*u(d),267,6,gold)
 img+=text(20,330,'Theo thời gian · M tại 0 m',white)+text(347,330,'N tại '+fmt(d)+' m',gold)
 img+=chart(392,z=>30*u(0,2*z/f),white)+path(60,544,392,z=>30*u(d,2*z/f),gold)
 let cur=60+544*((t*f/2)%1)
 img+=line(cur,352,cur,430,blue,2)+text(50,456,'0')+text(320,456,'T')+text(568,456,'2T')
 return [468,img,'λ = '+fmt(lambda,3)+' m. T = '+fmt(1/f,3)+' s. '+(dir?'M trễ hơn N':'N trễ hơn M')+' một khoảng '+fmt(d/v,3)+' s, tương ứng '+fmt(2*d/lambda,3)+'π rad trước khi rút gọn.']
},'Sóng ngang và sóng dọc dùng cùng pha nhưng phương dịch chuyển khác nhau. Biên độ dọc được giới hạn để các hạt không vượt nhau. Khi hai đồ thị trùng, đường vàng phủ đường trắng. Thử đặt MN bằng một bước sóng.')

make('interference','Giao thoa hai nguồn · Bản đồ biên độ',[
 ['l','Bước sóng (cm)',2,10,.25,4],['d','Khoảng cách hai nguồn (cm)',4,18,.5,12],['x','Hoành độ M (cm)',-13,13,.25,2],['y','Tung độ M (cm)',-7,7,.25,3],['offset','Pha hai nguồn',['Cùng pha','Ngược pha']]
],({l,d,x,y,offset})=>{
 let delta=(X,Y)=>hypot(X+d/2,Y)-hypot(X-d/2,Y),amp=(X,Y)=>2*abs(cos(pi*delta(X,Y)/l+offset*pi/2))
 let colors=Array.from({length:24},()=>''),X=320+20*x,Y=190-20*y
 for(let j=30;j<350;j+=4)for(let i=40;i<600;i+=4){
 const index=Math.round(11.5*amp((i+2-320)/20,(190-j-2)/20))
 colors[index]+='M'+i+' '+j+'h4v4h-4Z'
 }
 let img=colors.map((d,i)=>'<path shape-rendering="crispEdges" d="'+d+'" fill="hsl(192 74% '+(11+2.5*i)+'%)"/>').join('')
 img+=line(40,190,600,190,white,1,'4 6')+line(320,30,320,350,white,1,'4 6')
 for(const k of [-1,1])img+=line(320+10*k*d,190,X,Y,gold,2)+dot(320+10*k*d,190,7,white)+text(309+10*k*d,218,k<0?'S₁':'S₂')
 img+=dot(X,Y,7,gold)+text(X+9,Y-8,'M',gold,21)+text(42,378,'Tối · biên độ gần 0')+text(341,378,'Sáng · biên độ gần 2A',blue)
 let b=amp(x,y)
 return [397,img,'|d₁ − d₂| = '+fmt(abs(delta(x,y)),3)+' cm. Biên độ tại M = '+fmt(b,3)+'A. '+(b<1e-6?'Cực tiểu.':b>1.999999?'Cực đại.':'M ở giữa hai mức cực trị.')]
},'Hai sóng cùng biên độ A, bỏ qua suy giảm theo khoảng cách. Hai chấm trắng là nguồn, đường vàng là hai đường đi tới M. Bản đồ thể hiện biên độ ổn định, không phải li độ tức thời. Thử x = 0 rồi đổi pha.',false)
make('young','Khe Young · Vân sáng và vân tối',[
 ['l','Bước sóng (nm)',400,750,10,600],['a','Khoảng cách khe (mm)',.4,2,.1,1],['D','Khoảng cách màn (m)',1,4,.1,2],['x','Vị trí khảo sát (mm)',-5,5,.01,1.2]
],({l,a,D,x})=>{
 const i=l*D/a/1000,light=x=>cos(pi*x/i)**2,hue=l<440?270-(l-400)*.75:l<490?240-(l-440)*1.2:l<510?180-(l-490)*3:l<580?120-(l-510)*6/7:l<645?60-(l-580)*12/13:0
 let img=text(20,32,'Hai khe hẹp · phân bố sáng trên màn')+rect(50,58,540,100,'black')
 img+=range(540,j=>rect(50+j,58,1.8,100,'hsl('+hue+' 96% '+(68*light((j+.5)/54-5))+'%)'))
 img+=range(11,j=>line(50+54*j,161,50+54*j,173,white)+text(44+54*j,195,j-5))
 img+=text(25,236,'Cường độ tương đối')+line(50,357,590,357)+path(50,540,357,z=>97*light(10*z-5),blue,1080)+text(510,388,'x (mm)')
 img+=line(320+54*x,47,320+54*x,359,gold,1.5,'5 3')+dot(320+54*x,357-97*light(x),5,gold)
 return [400,img,'i = '+fmt(i,4)+' mm. x/i = '+fmt(x/i,3)+'. Cường độ tại vạch vàng bằng '+fmt(100*light(x),1)+'% cực đại. Vân tối gần tâm nhất cách tâm '+fmt(i/2,4)+' mm.']
},'Mô hình đơn sắc góc nhỏ, hai khe cùng pha và cường độ bằng nhau, bỏ qua đường bao nhiễu xạ. Màu sắc chỉ biểu thị tương đối. Đổi khoảng cách khe để quan sát số vân trên cùng đoạn màn 10 mm.',false)
make('standing','Sóng dừng · Nút, bụng và cộng hưởng',[
 ['L','Chiều dài (m)',.2,3,.1,1.2],['n','Số bụng',1,8,1,3],['v','Tốc độ sóng (m/s)',.5,10,.5,2],['end','Điều kiện biên',['Hai đầu cố định','Đầu phải tự do']]
],({L,n,v,end},t)=>{
 let count=2*n-end,l=4*L/count,f=v/l,g=z=>sin(count*pi*z/2)
 let img=text(20,32,'Biên độ cực đại của mỗi điểm',blue)+line(40,169,600,169)
 for(let k of [-1,1])img+=path(40,560,169,z=>k*105*abs(g(z)),grid,420)
 img+=path(40,560,169,z=>105*g(z)*cos(tau*f*t),blue,400)
 img+=range(count+1,j=>j%2?line(40+560*j/count,67,40+560*j/count,271,gold,1,'4 5')+dot(40+560*j/count,169-105*g(j/count)*cos(tau*f*t),5,gold):dot(40+560*j/count,169,6,white))
 img+=text(34,312,'0')+text(530,312,fmt(L)+' m')+text(34,358,'● Nút · '+(n+1-end))+text(224,358,'● Bụng · '+n,gold)+text(439,358,'λ/4 = '+fmt(l/4,3)+' m',blue)
 return [380,img,'λ = '+fmt(l,3)+' m. Tần số cộng hưởng f = '+fmt(f,3)+' Hz. Khoảng cách nút kề '+fmt(l/2,3)+' m.']
},'Các đường xám là giới hạn chuyển động. Chấm vàng theo sát các bụng. Tốc độ và chiều dài quyết định tần số ứng với số bụng đã chọn. Với tần số lớn hãy giảm tốc phát để tránh hiệu ứng lấy mẫu.')
make('spectrum','Phổ điện từ · Từ vô tuyến tới gamma',[
 ['e','Số mũ p trong λ = 10ᵖ m',-14,4,.01,-6.3]
],({e})=>{
 let l=10**e,f=3e8/l,px=z=>35+(4-z)*570/18
 const band=[[4,0,'Vô tuyến dài hơn 1 m','Phát thanh'],[0,-3,'Vi ba (thuộc vô tuyến)','Liên lạc vệ tinh'],[-3,Math.log10(760e-9),'Hồng ngoại','Ảnh nhiệt'],[Math.log10(760e-9),Math.log10(380e-9),'Ánh sáng nhìn thấy','Thị giác'],[Math.log10(380e-9),-8,'Tử ngoại','Quan sát huỳnh quang'],[-8,-11,'Tia X','Chụp ảnh cấu trúc'],[-11,-14,'Gamma','Thiên văn năng lượng cao']]
 const k=band.findIndex(([a,b])=>e<=a&&e>=b)
 const colors=['#8dc9f4','#89dbbc','#fa9c8b','#f4eb95','#ca95e0','#a099e7','#809cde']
 let img=text(30,36,'Bước sóng giảm →                       Tần số tăng →')+range(7,j=>rect(px(band[j][0]),72,px(band[j][1])-px(band[j][0]),55,colors[j]))+line(px(e),50,px(e),137,white,3)+dot(px(e),56,6,white)
 img+=range(7,i=>text(px(4-3*i)-12,160,4-3*i))+text(30,197,'Trục p · mỗi 1 đơn vị ứng với hệ số 10')
 img+=range(7,i=>rect(34,220+i*29,18,18,colors[i])+text(70,236+i*29,(i===k?'▸ ':'')+band[i][2],i===k?colors[i]:white))
 return [438,img,band[k][2]+' · '+band[k][3]+'. λ = '+l.toExponential(3)+' m. f ≈ '+f.toExponential(3)+' Hz.']
},'Ranh giới các dải chỉ gần đúng, đặc biệt tia X và gamma có thể chồng lấn. Vùng thấy được rất hẹp trên trục logarit. Thử p = −6,30 để đến gần 500 nm. Kí hiệu 5e−7 nghĩa là 5 × 10⁻⁷.',false)

make('scope','Máy hiện sóng · Đo tần số âm',[
 ['f','Tần số mẫu (Hz)',200,1000,50,500],['scale','Thời gian mỗi ô (ms)',.2,1,.1,.5],['a','Biên độ tín hiệu (ô)',1,3,.25,2],['n','Số chu kì cần đo',1,4,1,2]
],({f,scale,a,n})=>{
 let cells=n*1000/(f*scale),valid=cells<=10+1e-9
 let img=range(11,j=>line(60+52*j,36,60+52*j,348))+range(7,j=>line(60,36+j*52,580,36+j*52))+line(60,192,580,192,white,1.5)
 img+=path(60,520,192,z=>a*52*sin(tau*f*scale*.01*z),blue,650)
 img+=text(60,25,'Điện áp micro · tín hiệu hình sin')+text(60,380,'0')+text(278,380,fmt(5*scale)+' ms')+text(510,380,fmt(10*scale)+' ms')
 img+=dot(60,192,6,gold)+line(60,42,60,340,gold,2,'6 6')
 if(valid)img+=line(60+52*cells,42,60+52*cells,340,gold,2,'6 6')+dot(60+52*cells,192,6,gold)+line(60,55,60+52*cells,55,gold,2)
 return [400,img,valid?'Hai mốc vàng cách nhau '+fmt(cells,3)+' ô, tức '+fmt(n*1000/f,3)+' ms. Đo được '+n+' chu kì, suy ra T = '+fmt(1000/f,3)+' ms và f = '+f+' Hz.':'Mốc sau nằm ngoài màn hình. Hãy tăng thời gian mỗi ô tới ít nhất '+fmt(Math.ceil(n*1000/f)/10,1)+' ms hoặc giảm số chu kì đo.']
},'Thay đổi biên độ tín hiệu để kiểm tra khoảng thời gian giữa hai mốc cùng pha. Đây là dữ liệu mô phỏng, không dùng micro thật.',false)
make('air','Cột khí · Đo vận tốc truyền âm',[
 ['f','Tần số âm (Hz)',400,900,20,500],['v','Tốc độ âm mẫu (m/s)',320,360,2,340],['n','Cộng hưởng thứ',1,4,1,1],['e','Hiệu chỉnh đầu hở (cm)',0,2,.1,.6]
],({f,v,n,e})=>{
 const l=v/f*100,L=(2*n-1)*l/4-e,L2=L+l/2,p=510/(L2+e)
 let img=text(30,32,'Li độ tương đối · đầu kín bên trái, đầu hở bên phải')
 for(const [i,len] of [L,L2].entries()){
 const y=123+167*i
 img+=text(30,y-57,'L'+(i?'₂':'₁')+' = '+fmt(len,2)+' cm',gold)
 img+=line(50,y-47,50,y+47,white,4)+line(50,y-47,50+p*len,y-47,white,2)+line(50,y+47,50+p*len,y+47,white,2)+line(50,y,50+(len+e)*p,y)
 for(let sign of [-1,1])img+=path(50,(len+e)*p,y,s=>sign*40*sin(tau*s*(len+e)/l),blue)
 img+=range(n+i,j=>dot(50+p*j*l/2,y,5,white))+line(50+(len+e)*p,y-48,50+(len+e)*p,y+48,gold,2,'4 5')
 }
 img+=text(36,382,'● Nút li độ',white)+text(225,382,'Vạch vàng · bụng cuối',gold)
 return [405,img,'L₂ − L₁ = '+fmt(l/2,3)+' cm. λ = '+fmt(l,3)+' cm. Tốc độ suy ra là 2 × '+f+' × '+fmt(l/200,5)+' ≈ '+v+' m/s.']
},'Hai đường xanh là hai hình dạng cực biên của sóng dừng tại hai chiều dài cộng hưởng liên tiếp. Đổi hiệu chỉnh đầu hở để thấy hiệu hai chiều dài không đổi. Số liệu là giá trị lí tưởng đã làm tròn.',false)
})()

