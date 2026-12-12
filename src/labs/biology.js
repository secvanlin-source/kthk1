;(()=>{
const blue='#2683cb',red='#d65f34',green='#219575'
function curve(points,color,width=3){return '<polyline fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" points="'+points+'"/>'}
function label(x,y,t){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" fill="currentColor">'+esc(t)+'</text>'}
function box(x,y,w,h,color){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" stroke="'+color+'" fill="'+color+'" fill-opacity=".17"/>'}
function dot(x,y,c,r=5){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
function svg(content,caption){return '<svg role="img" aria-label="'+esc(caption)+'" viewBox="0 0 350 170" style="display:block;width:100%;max-width:520px;margin:auto">'+content+'</svg>'}
function bio(key,title,variants,chart){
 lab('biology',key,title,el=>{
  const data=variants.map(x=>{let [heading,summary,...nodes]=x.split('|');return {heading,summary,nodes:nodes.map(y=>y.split('~'))}})
  let v=0,i=0
  el.innerHTML='<div class="row" data-bio-modes></div><p style="margin:12px 0" data-bio-summary></p><div data-bio-chart></div><small>Chọn từng mắt xích để xem cơ chế</small><div data-bio-flow class="row" style="margin:12px 0;gap:6px"></div><div aria-live="polite" class="rule" data-bio-detail></div><div class="row"><button data-bio-prev>← Trước</button><button data-bio-next>Tiếp →</button><button data-bio-reset>Đặt lại</button></div>'
  const get=k=>el.querySelector('[data-bio-'+k+']')
  function button(parent,t,j,active,fn){
   const b=document.createElement('button')
   b.type='button';b.textContent=t;b.className=active?'primary':''
   b.setAttribute('aria-pressed',active)
   b.onclick=()=>{fn(j);draw();get(parent).querySelectorAll('button')[j].focus({preventScroll:true})}
   get(parent).appendChild(b)
  }
  function draw(){
   const {summary,nodes}=data[v], n=nodes.length
   get('modes').replaceChildren()
   data.forEach((d,j)=>button('modes',d.heading,j,v===j,k=>{v=k;i=0}))
   get('summary').textContent=summary
   get('flow').replaceChildren()
   nodes.forEach(([t],j)=>{if(j)get('flow').append(' → ');button('flow',t,j,i===j,k=>i=k)})
   get('detail').innerHTML='<strong>'+ (i+1)+'/'+n+' · '+esc(nodes[i][0])+'</strong><br>'+esc(nodes[i][1])
   get('prev').disabled=!i;get('next').disabled=i===n-1
   if(chart)chart(get('chart'),v,i,n)
  }
  get('prev').onclick=()=>{if(i){i--;draw()}}
  get('next').onclick=()=>{if(i<data[v].nodes.length-1){i++;draw()}}
  get('reset').onclick=()=>{v=i=0;draw()}
  draw()
 })
}
bio('energy','Theo dấu carbon và năng lượng',[
'Carbon|Lần theo nguyên tử carbon qua cây, động vật rồi trở về không khí.|CO₂~Carbon vô cơ đi vào lá qua khí khổng.|Lá~Chu trình Calvin đưa carbon vào chất hữu cơ nhờ sản phẩm pha sáng.|Động vật~Động vật ăn lá, tiêu hóa và hấp thụ các phân tử hữu cơ.|CO₂ trở lại~Hô hấp tế bào phân giải chất hữu cơ, giải phóng CO₂ ra môi trường.',
'Năng lượng|Theo một phần năng lượng được cây hấp thụ và chuyển cho động vật.|Ánh sáng~Sắc tố hấp thụ một phần năng lượng chiếu tới.|Đường~Năng lượng được tích lũy dưới dạng hóa năng trong sản phẩm quang hợp.|ATP~Dị hóa chất hữu cơ cung cấp năng lượng để tổng hợp ATP, đồng thời tỏa nhiệt.|Hoạt động~Thủy phân ATP cung cấp năng lượng cho co cơ và vận chuyển chủ động. Năng lượng phân tán dần thành nhiệt.'
])
bio('water','Rễ, lá và hai dòng vận chuyển',[
'Mạch gỗ|Theo nước và ion khoáng từ đất tới khí quyển. Chỉ nước đi tiếp ở hai bước cuối.|Lông hút~Tăng diện tích tiếp xúc. Nước đi theo chênh lệch thế nước, ion khoáng có thể đi thụ động hoặc chủ động.|Nội bì~Đai Caspary chặn đường gian bào, buộc nước và ion đến từ đường này vượt qua màng chọn lọc.|Mạch gỗ~Lực hút từ lá và liên kết giữa các phân tử nước duy trì cột nước liên tục đi lên.|Thịt lá~Nước bốc hơi từ thành tế bào ẩm vào khoảng gian bào. Ion khoáng được giữ lại trong cây.|Khí khổng~Hơi nước khuếch tán ra ngoài khi không khí bên ngoài khô hơn. Mức mở làm đổi tốc độ thoát.',
'Mạch rây|Lá trưởng thành đang cung cấp đường cho rễ dự trữ.|Lá nguồn~Sản phẩm quang hợp được chuyển thành sucrose để vận chuyển.|Nạp đường~Sucrose tích lũy trong ống rây làm thế nước giảm. Nước từ mạch gỗ đi vào, tăng áp suất.|Ống rây~Dịch chuyển từ nơi áp suất cao tới nơi áp suất thấp.|Rễ nhận~Đường được sử dụng hoặc dự trữ, nước có thể trở lại mạch gỗ.',
'Khô hạn|Cây đối diện sự đánh đổi giữa giữ nước và thu nhận CO₂.|Đất khô~Thế nước đất giảm, rễ khó hút bù nước.|Tế bào khí khổng~Tín hiệu thiếu nước làm tế bào bảo vệ mất bớt ion và nước, giảm sức trương.|Khe hẹp~Khí khổng khép làm giảm mất nước nhưng đồng thời hạn chế CO₂ vào lá.|Quang hợp~Nếu thiếu CO₂ kéo dài, lượng chất hữu cơ cây tạo được sẽ giảm.'
],(el,v,i)=>{
 let path=v===1?[[250,44],[205,60],[187,103],[160,141]]:v===0?[[109,146],[148,133],[164,92],[230,41],[273,18]]:[[109,146],[230,41],[252,31],[183,69]]
 el.innerHTML=svg(curve('20,121 330,121','currentColor',1)+curve('106,147 175,124 238,151',green,5)+curve('175,125 175,34',green,9)+'<ellipse cx="221" cy="49" rx="57" ry="18" transform="rotate(-20 221 49)" fill="'+green+'" fill-opacity=".25"/>'+curve('109,146 148,133 164,108 164,63 230,41 273,18',blue)+curve('250,44 205,60 187,72 187,120 160,141',red)+label(91,83,'Mạch gỗ ↑')+label(269,95,'Mạch rây ↓')+label(65,151,'Đất')+label(145,27,'Lá')+dot(...path[i],'currentColor',8)+dot(...path[i],v===1?red:blue,5),'Hai dòng dẫn trong cây. Chấm viền đậm là vị trí đang xét.')
})
bio('photo','Quang hợp · C3, C4 và CAM',[
'Hai pha|Theo dõi vật chất đi vào và chất mang năng lượng được tái sử dụng.|Màng thylakoid~Sắc tố thu ánh sáng. Phân li nước cung cấp electron và giải phóng O₂.|ATP và NADPH~ATP cung cấp năng lượng, NADPH cung cấp sức khử cho quá trình tạo chất hữu cơ.|Calvin~Ở chất nền, CO₂ kết hợp với RuBP nhờ Rubisco. Sản phẩm 3C được khử thành G3P.|G3P~Một phần G3P được dùng tạo đường, phần còn lại tái sinh RuBP. ADP và NADP⁺ được tái sử dụng trong pha sáng.',
'C3 · lúa|Cố định trực tiếp ở tế bào thịt lá.|CO₂ ban ngày~CO₂ đi qua khí khổng đến tế bào thịt lá.|Rubisco~CO₂ kết hợp với RuBP tạo sản phẩm ổn định đầu tiên 3C.|Calvin~Tổng hợp G3P và tái sinh chất nhận CO₂. Nóng và ít CO₂ làm tăng nguy cơ quang hô hấp.',
'C4 · ngô|Phân tách theo không gian giữa hai loại tế bào.|Thịt lá~PEP carboxylase xúc tác cố định carbon vô cơ tạo hợp chất 4C.|Chất 4C~Hợp chất 4C được chuyển đến tế bào bao bó mạch.|Bao bó mạch~Chất 4C giải phóng CO₂ làm tăng nồng độ CO₂ gần Rubisco.|Calvin~Rubisco cố định CO₂ ở tế bào bao bó mạch. Hợp chất 3C trở lại thịt lá để tái tạo PEP.',
'CAM · dứa|Phân tách theo thời gian trong cùng tế bào.|Đêm~Khí khổng thường mở khi mát để hạn chế mất nước. CO₂ đi vào và được cố định thành hợp chất 4C.|Không bào~Acid hữu cơ tích lũy qua đêm trong không bào.|Ngày~Khí khổng thường đóng. Acid hữu cơ được huy động để giải phóng CO₂.|Calvin~CO₂ nội sinh đi vào Calvin nhờ năng lượng và sức khử từ pha sáng.'
])
bio('resp','Các ngả đường hô hấp tế bào',[
'Đủ O₂|Lần theo glucose ở tế bào thực vật.|Đường phân~Trong tế bào chất, một glucose tạo hai pyruvate, thu ròng 2 ATP và 2 NADH.|Oxy hóa pyruvate~Hai pyruvate chuyển thành hai acetyl-CoA trong chất nền ti thể và giải phóng tổng cộng 2 CO₂.|Krebs~Qua hai vòng, hai acetyl-CoA được oxy hóa, giải phóng thêm 4 CO₂, tạo chất mang electron và một ít ATP.|Chuỗi truyền electron~Dòng electron tới O₂ giúp hình thành gradient H⁺ qua màng trong ti thể. H⁺ trở về qua ATP synthase thúc đẩy tổng hợp phần lớn ATP.',
'Thiếu O₂|Ví dụ lên men ở một số mô thực vật khi thiếu oxygen.|Đường phân~Mỗi glucose tạo hai pyruvate và thu ròng 2 ATP. Muốn duy trì quá trình cần tái tạo NAD⁺.|Mất CO₂~Pyruvate được chuyển thành hợp chất 2C, giải phóng CO₂.|Tái tạo NAD⁺~Hợp chất 2C nhận electron từ NADH. NAD⁺ được tái tạo giúp đường phân tiếp tục, nhưng không có thêm ATP ở bước này.'
])
bio('digest','Hành trình của thức ăn',[
'Ống tiêu hóa|Theo dõi bữa ăn hỗn hợp ở người.|Miệng~Răng nghiền nhỏ, nước bọt làm ẩm và amylase bắt đầu tiêu hóa tinh bột.|Thực quản~Nhu động chuyển viên thức ăn xuống dạ dày.|Dạ dày~Co bóp đảo trộn. Acid tạo điều kiện cho pepsin phân cắt protein thành peptide ngắn hơn.|Ruột non~Mật nhũ tương hóa lipid. Enzyme hoàn tất tiêu hóa. Lông ruột và vi nhung mao tăng diện tích hấp thụ.|Ruột già~Hấp thụ thêm nước và ion, góp phần tạo phân.|Trực tràng~Phân được giữ tạm thời trước khi thải qua hậu môn.',
'Túi tiêu hóa|Ở thủy tức, thức ăn và bã đi qua cùng một lỗ.|Miệng~Đưa thức ăn vào khoang tiêu hóa.|Ngoại bào~Enzyme trong khoang phân cắt thức ăn thành mảnh nhỏ.|Nội bào~Tế bào lót khoang thu các mảnh nhỏ và tiếp tục phân giải trong không bào.|Thải bã~Phần không tiêu hóa đi ra qua lỗ miệng.',
'Nội bào|Ở bọt biển, tiêu hóa diễn ra trong tế bào.|Bắt hạt~Tế bào thu các hạt thức ăn nhỏ từ dòng nước.|Không bào~Enzyme phân giải thức ăn trong không bào tiêu hóa.|Sử dụng~Chất dinh dưỡng chuyển vào tế bào chất và được phân phối.'
])
bio('gas','Bề mặt trao đổi khí',[
'Da giun đất|Bề mặt ẩm cho phép khí hòa tan trước khi khuếch tán.|Không khí~O₂ bên ngoài có phân áp cao hơn trong máu đến da.|Da ẩm~Da mỏng, ẩm giúp đường khuếch tán ngắn.|Mao mạch~Máu vận chuyển O₂ đến mô, CO₂ đi theo chiều ngược lại.',
'Ống khí côn trùng|Đường dẫn khí phân nhánh tới gần từng tế bào.|Lỗ thở~Không khí đi vào qua các lỗ ở bề mặt cơ thể.|Ống khí~Mạng ống phân nhiều nhánh giúp phân phối khí.|Ống khí nhỏ~O₂ khuếch tán tới tế bào, ít phụ thuộc dịch tuần hoàn.',
'Mang cá|Nước và máu qua phiến mang ngược chiều.|Nước~Nước mới liên tục được đưa qua bề mặt trao đổi khí.|Phiến mang~Nhiều phiến mỏng tạo diện tích lớn. Dòng ngược chiều duy trì chênh lệch phân áp.|Máu~O₂ khuếch tán vào máu rồi theo động mạch tới các mô ở cá xương.',
'Phổi người|Theo O₂ từ khí quyển vào máu.|Hít vào~Cơ hoành co, thể tích lồng ngực tăng, áp suất trong phế nang giảm khiến không khí đi vào.|Phế nang~Bề mặt ẩm và thành mỏng giúp O₂ khuếch tán từ phế nang sang mao mạch.|Máu~Phần lớn O₂ gắn hemoglobin trong hồng cầu, được chuyển về tim trái để phân phối.'
])
bio('heart','Vòng tuần hoàn và chu kì tim',[
'Dòng máu|Lần theo một vòng tuần hoàn kép ở người từ mô tới phổi rồi về mô.|Mô cơ thể~Máu nhận CO₂ và nhường O₂ cho mô, trở về tim theo tĩnh mạch chủ.|Nhĩ phải~Nhận máu nghèo O₂ từ tĩnh mạch chủ, đưa qua van ba lá.|Thất phải~Tống máu qua van động mạch phổi đến phổi.|Phổi~Máu thải CO₂, nhận O₂ rồi về nhĩ trái theo tĩnh mạch phổi.|Nhĩ trái~Nhận máu giàu O₂ và đưa qua van hai lá.|Thất trái~Thành cơ dày giúp tạo áp suất cao để tống máu qua van động mạch chủ.|Mô cơ thể~Máu theo động mạch chủ tới các mô. Hai vòng nối tiếp nhau nên cung lượng trung bình hai thất bằng nhau.',
'Chu kì|Mô hình 75 nhịp/phút. Mỗi chu kì kéo dài 0,8 giây.|Nhĩ co~0 đến 0,1 s. Hai nhĩ co bổ sung máu vào hai thất qua van nhĩ thất đang mở.|Thất co~0,1 đến 0,4 s. Van nhĩ thất đóng. Khi áp suất thất vượt áp suất động mạch, van bán nguyệt mở cho máu ra.|Dãn chung~0,4 đến 0,8 s. Van bán nguyệt đóng. Khi áp suất thất thấp hơn áp suất nhĩ, van nhĩ thất mở và máu đổ vào thất.',
'Tuần hoàn đơn|Ví dụ cá xương. Một vòng chỉ đi qua tim một lần.|Tim~Tim bơm máu nghèo O₂ tới mang.|Mang~Máu nhận O₂, áp suất giảm sau khi đi qua mao mạch mang.|Mô~Máu cung cấp O₂ cho tế bào rồi trở lại tim.',
'Hệ hở|Ví dụ châu chấu. Dịch tuần hoàn không ở trọn trong mạch.|Tim~Tim đẩy dịch vào mạch.|Xoang cơ thể~Dịch rời mạch, tiếp xúc trực tiếp với mô để trao đổi chất.|Về tim~Dịch trở về tim qua các lỗ tim.',
'Hệ kín|Ví dụ giun đất. Máu luôn lưu thông trong mạch.|Mạch co bóp~Tạo chênh lệch áp suất giúp máu chuyển động.|Mao mạch~Chất được trao đổi qua thành mạch với dịch mô.|Mạch trở về~Máu tiếp tục lưu thông trong mạch, không tràn vào xoang cơ thể.'
],(el,v,i)=>{
 let c=''
 if(v===0){
 const xy=[[175,150],[82,63],[82,106],[175,19],[265,63],[265,106],[175,150]]
 c=curve('175,150 14,150 14,63 82,63 82,106 138,106 138,19 175,19',blue)+curve('175,19 323,19 323,63 265,63 265,106 212,106 212,150 175,150',red)
 ;['Mô','Nhĩ phải','Thất phải','Phổi','Nhĩ trái','Thất trái'].forEach((t,j)=>{let [x,y]=xy[j];c+='<rect x="'+(x-39)+'" y="'+(y-14)+'" width="78" height="28" rx="5" fill="var(--paper)" stroke="'+((i%6===j)?'currentColor':j<3?blue:red)+'" stroke-width="'+(i%6===j?4:1)+'"/>'+label(x,y+5,t)})
 c+=label(82,42,'Nghèo O₂')+label(265,42,'Giàu O₂')+label(33,92,'↑')+label(151,68,'↑')+label(310,40,'↓')+label(226,135,'↓')
 }else if(v===1){
 c=label(175,28,'Thời gian của một chu kì ở 75 nhịp/phút')
 ;[0,1,4,8].forEach((x,j)=>{c+=label(15+x*40,117,(x/10).toString().replace('.',','));if(j<3)c+=box(15+x*40,55,[40,120,160][j],40,j===i?green:'currentColor')+label(15+x*40+[20,60,80][j],80,['Nhĩ','Thất','Dãn chung'][j])})
 c+=label(175,145,'Thời gian (s)')+dot([35,115,255][i],45,green)
 }
 el.innerHTML=c?svg(c,v?'Độ dài ba pha theo thời gian':'Hai vòng tuần hoàn ở người, ô đậm là vị trí đang xét'):''
})
bio('immune','Đáp ứng miễn dịch',[
'Dịch thể|Theo dõi mô hình đơn giản của đáp ứng phụ thuộc T hỗ trợ.|Nhận diện~Tế bào trình diện kháng nguyên góp phần hoạt hóa T hỗ trợ. B nhận kháng nguyên phù hợp bằng thụ thể đặc hiệu.|Hoạt hóa B~Tín hiệu từ T hỗ trợ giúp B đặc hiệu tăng sinh và biệt hóa.|Tương bào~Một số B trở thành tương bào tiết kháng thể liên kết với kháng nguyên.|Đáp ứng lại~B nhớ tồn tại sau đáp ứng ban đầu và có thể phản ứng nhanh khi gặp lại kháng nguyên.',
'Tế bào|Theo dõi nhánh T gây độc.|Hoạt hóa~T phù hợp được hoạt hóa nhờ trình diện kháng nguyên và các tín hiệu phối hợp.|Nhận diện tế bào đích~T gây độc nhận diện dấu hiệu kháng nguyên phù hợp được trình diện trên tế bào đích.|Đáp ứng~T gây độc có thể kích hoạt sự chết có chương trình của tế bào đích. Một số tế bào T trở thành tế bào nhớ.',
'Bẩm sinh|Ví dụ các hàng rào tại mô. Các bước có thể chồng lấp theo thời gian.|Da và niêm mạc~Lớp tế bào và chất tiết cản trở nhiều tác nhân xâm nhập.|Viêm~Tín hiệu tại mô làm thay đổi mạch máu và huy động tế bào bảo vệ.|Thực bào~Một số bạch cầu bao lấy và phân giải vật lạ. Các cơ chế bẩm sinh còn hỗ trợ khởi động đáp ứng đặc hiệu.'
])
bio('balance','Phản hồi âm và bài tiết',[
'Thiếu nước|Theo dõi cách điều hòa áp suất thẩm thấu.|Máu cô đặc~Mất nước làm áp suất thẩm thấu máu tăng.|Vùng dưới đồi~Các thụ thể thẩm thấu nhận ra thay đổi, thúc đẩy cảm giác khát và tăng giải phóng ADH từ thùy sau tuyến yên.|Ống góp~ADH tăng tính thấm nước, giúp nhiều nước từ dịch ống trở lại môi trường trong.|Phản hồi~Nước được giữ lại, nước tiểu ít và cô đặc. Áp suất thẩm thấu dần trở về mức ban đầu làm giảm kích thích tiết ADH.',
'Sau bữa ăn|Ví dụ điều hòa glucose trong máu.|Glucose tăng~Glucose được hấp thụ từ ruột vào máu.|Tụy~Tế bào beta của đảo tụy tăng tiết insulin.|Mô đích~Insulin thúc đẩy thu nhận glucose ở cơ và mô mỡ, hỗ trợ tổng hợp glycogen ở gan và cơ.|Phản hồi~Đường huyết giảm về khoảng thích hợp, tín hiệu kích thích tiết insulin yếu đi.',
'Nephron|Theo đường dịch lọc qua một đơn vị chức năng thận. Tái hấp thu và bài tiết có thể xảy ra đồng thời.|Cầu thận~Nước và chất nhỏ đi qua hàng rào lọc. Tế bào máu và hầu hết protein lớn ở lại trong máu.|Tái hấp thu~Nước, ion và dưỡng chất cần giữ được lấy từ lòng ống trở lại máu.|Bài tiết thêm~Một số ion và chất thải được vận chuyển từ máu vào lòng ống.|Nước tiểu~Dịch sau điều chỉnh đi qua hệ ống góp tới bể thận, tiếp tục xuống niệu quản.'
])
bio('plant','Hướng động và ứng động',[
'Sáng từ trái|Chồi non điển hình. Độ cong vẽ phóng đại, không phải dữ liệu đo.|Chiếu sáng~Phía trái chồi nhận nhiều ánh sáng hơn.|Auxin~Auxin phân bố nhiều hơn ở phía bên phải bị che tối.|Sinh trưởng lệch~Tế bào bên phải kéo dài mạnh hơn, làm chồi cong trái về phía sáng.',
'Sáng từ phải|Đảo phía chiếu sáng và đối chiếu với trường hợp trước.|Chiếu sáng~Phía phải chồi nhận nhiều ánh sáng hơn.|Auxin~Phía bên trái tối hơn tích lũy nhiều auxin hơn.|Sinh trưởng lệch~Phía trái kéo dài nhanh hơn nên chồi cong về bên phải.',
'Chạm lá|Ở trinh nữ, hướng cụp do cấu tạo lá quy định.|Kích thích~Tác động cơ học lên lá tạo tín hiệu lan đến bộ phận vận động.|Đổi sức trương~Tái phân bố ion kéo theo nước, làm thay đổi sức trương ở các nhóm tế bào thể gối.|Cụp lá~Lá cụp nhanh mà không cần tế bào hai phía tăng trưởng lệch. Đây là ứng động không sinh trưởng.'
],(el,v,i)=>{
 let d=v?1:-1,x=175+(i===2?d*80:0)
 let c=curve('35,144 315,144','currentColor',1)
 if(v<2){
 c+=dot(175+140*d,30,'#d29720',14)+label(175+d*140,65,'Sáng')+'<path d="M175 144 Q175 78 '+x+' 25" fill="none" stroke="'+green+'" stroke-width="12"/>'+dot(x,25,green,10)
 if(i===1)for(let j=0;j<6;j++)c+=dot(175-10*d,38+j*11,red,4)
 c+=label(175,165,['Trước khi cong','Chấm cam · phía nhiều auxin','Sau khi cong'][i])
 }else{
 c+=curve('175,144 175,65',green,7)
 for(let sign of [-1,1])c+=curve('175,65 '+(175+sign*(i===2?33:94))+','+(i===2?133:29),green,12)
 c+=label(175,165,['Lá mở','Thay đổi sức trương','Lá cụp'][i])
 }
 el.innerHTML=svg(c,'Sơ đồ hướng chồi hoặc trạng thái lá')
})
bio('reflex','Cung phản xạ rút tay',[
'Đường nguyên vẹn|Ví dụ rút tay khi tiếp xúc bề mặt nóng.|Thụ thể~Đầu tận cùng cảm giác ở da tiếp nhận kích thích có khả năng gây tổn thương.|Cảm giác~Tín hiệu hướng tâm được dẫn về tủy sống.|Tủy sống~Neuron trung gian chuyển thông tin đến neuron vận động phù hợp. Tín hiệu cũng được truyền lên não.|Vận động~Xung ly tâm đi từ tủy sống tới cơ.|Cơ~Cơ gấp co, tay rút lại. Đáp ứng có thể khởi phát trước khi nhận biết rõ cảm giác đau.',
'Thiếu đầu vào|Mô hình giả định đường cảm giác của cung không dẫn được xung.|Thụ thể~Thụ thể vẫn nhận tín hiệu tại chỗ.|Đường cảm giác~Xung không đến trung ương theo đường này.|Kết quả~Thiếu đầu vào nên không khởi phát phản xạ qua cung đang xét dù cơ còn khả năng co.',
'Thiếu đầu ra|Mô hình giả định đường vận động của cung không dẫn được xung.|Thụ thể~Kích thích được chuyển thành tín hiệu.|Trung ương~Tín hiệu cảm giác vẫn đến tủy và có thể lên não.|Đường vận động~Lệnh không tới cơ đích theo đường vận động bị gián đoạn.|Kết quả~Vẫn có thể nhận biết kích thích nhưng không tạo được phản ứng co cơ qua cung này.'
])
bio('nerve','Neuron, xung và synapse',[
'Neuron|Sơ đồ chức năng của một neuron nhiều cực.|Sợi nhánh~Tiếp nhận nhiều tín hiệu đầu vào từ các tế bào khác.|Thân~Chứa nhân và bào quan, tích hợp các tín hiệu cùng với phần đầu sợi trục.|Sợi trục~Điện thế hoạt động lan dọc màng. Bao myelin cách điện giúp tái sinh xung chủ yếu ở các eo Ranvier.|Cúc tận cùng~Khi xung đến đầu tận cùng, tín hiệu có thể được chuyển sang tế bào khác qua synapse.',
'Điện thế|Mô hình định tính của một xung. Đường vẽ minh họa hình dạng, không thể hiện số đo.|Nghỉ~Mặt trong âm hơn bên ngoài. Phân bố ion không đều và tính thấm chọn lọc tạo điện thế nghỉ.|Khử cực~Đạt ngưỡng khiến nhiều kênh Na⁺ phụ thuộc điện thế mở. Na⁺ vào làm điện thế màng tăng nhanh.|Tái phân cực~Kênh Na⁺ bất hoạt, K⁺ đi ra qua các kênh vừa mở làm điện thế giảm.|Sau xung~Một số kênh K⁺ đóng chậm có thể gây quá phân cực ngắn. Điện thế sau đó trở về mức nghỉ.',
'Synapse hóa học|Theo tín hiệu từ cúc tận cùng đến màng sau.|Xung đến~Điện thế màng cúc thay đổi làm kênh Ca²⁺ mở.|Ca²⁺ vào~Tăng Ca²⁺ trong cúc kích thích túi chứa chất truyền tin hòa với màng trước.|Khe synapse~Chất truyền tin được giải phóng và khuếch tán qua khe.|Màng sau~Thụ thể gắn chất truyền tin, tạo đáp ứng kích thích hoặc ức chế. Không phải mọi tín hiệu đều tạo xung mới.'
],(el,v,i)=>{
 let c=''
 if(!v){
 c=curve('20,22 61,82 18,134',green,4)+curve('10,81 270,81',green,5)+dot(65,81,green,25)+dot(65,81,'var(--paper)',9)
 for(let j=0;j<4;j++)c+=box(100+j*42,70,33,22,blue)
 for(let j of [33,81,132])c+=curve('267,81 322,'+j,green,3)+dot(322,j,green,6)
 c+=dot([27,65,180,322][i],[32,81,81,81][i],red,7)+label(175,159,'Sợi nhánh → thân → sợi trục → cúc')
 }else if(v===1){
 c=curve('27,12 27,135 332,135','currentColor',1)+curve('27,105 82,105 107,86 145,15 178,78 215,120 265,105 332,105',blue)+label(78,23,'Điện thế')+label(280,156,'Thời gian →')+dot([55,126,178,215][i],[105,51,78,120][i],red,6)
 }else{
 c=box(15,21,118,128,blue)+box(219,21,116,128,green)+label(75,40,'Cúc trước')+label(275,40,'Tế bào sau')+label(175,163,'Khe')
 for(let y of [62,90,118])c+=dot(i<2?108:i===2?169:212,y,red,5)+curve('205,'+(y-7)+' 219,'+y+' 205,'+(y+7),green,3)
 c+=label(57,94,i===0?'Xung →':'Ca²⁺')+label(279,94,i===3?'Đáp ứng':'Thụ thể')
 }
 el.innerHTML=svg(c,'Sơ đồ '+['neuron','điện thế hoạt động','synapse hóa học'][v])
})
bio('behavior','Phân loại tập tính qua tình huống',[
'Giăng tơ|Nhện non giăng lưới đặc trưng trước khi có cơ hội quan sát đồng loại.|Bằng chứng~Mẫu hành vi xuất hiện khi chưa có trải nghiệm học tương ứng.|Phân loại~Thành phần bẩm sinh rõ rệt. Kinh nghiệm vẫn có thể giúp điều chỉnh vị trí giăng tơ.',
'Tiếng quen|Động vật bớt giật mình khi âm thanh vô hại lặp lại.|Bằng chứng~Nó vẫn phản ứng với âm mới, nên giảm đáp ứng không đơn thuần do mệt.|Phân loại~Quen nhờn giúp tiết kiệm năng lượng cho những tín hiệu quan trọng.',
'Âm báo|Con vật nghe âm báo trước bữa ăn, rồi tiết nước bọt khi chỉ nghe âm.|Bằng chứng~Thức ăn xuất hiện sau âm, không phụ thuộc hành động của con vật.|Phân loại~Điều kiện hóa đáp ứng liên kết hai kích thích.',
'Chạm nút|Chạm nút thì nhận phần thưởng. Sau đó tần suất chạm tăng.|Bằng chứng~Phần thưởng tùy thuộc hành động trước đó.|Phân loại~Điều kiện hóa hành động. Hệ quả có lợi củng cố hành vi.',
'Quan sát|Một con non học cách lấy thức ăn khi nhìn đồng loại thực hiện.|Bằng chứng~Kĩ năng mới xuất hiện sau quan sát.|Phân loại~Học xã hội cho phép lan truyền kinh nghiệm trong đàn.'
])
})()
