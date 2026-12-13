(()=>{
// 1. Image Editing Lab (HTML5 Canvas API: Sample images, Crop, Resize, Brightness/Contrast/Saturation, Selection, Brush, Undo/Redo, Before/After slider, Layers, Frame animation)
lab('informatics','imgedit','Phòng thực hành Chỉnh sửa ảnh (Canvas API)',el=>{
 el.innerHTML='<div class="row"><label>Ảnh mẫu <select id="im-src"><option value="landscape">Phong cảnh núi & hồ</option><option value="studio">Hình khối & màu sắc</option><option value="poster">Áp phích câu lạc bộ</option></select></label>'+
  '<label>Công cụ <select id="im-tool"><option value="view">Xem / So sánh Trước–Sau</option><option value="select">Chọn vùng (kéo chuột)</option><option value="brush">Bút vẽ (kéo trên ảnh)</option></select></label>'+
  '<label>Màu bút <input type="color" id="im-col" value="#e74c3c"></label>'+
  '<button type="button" id="im-crop">Cắt theo vùng chọn (Crop)</button>'+
  '<button type="button" id="im-undo">Hoàn tác (Undo)</button><button type="button" id="im-redo">Làm lại (Redo)</button><button type="button" id="im-rst">Ảnh gốc</button></div>'+
  '<div class="grid" style="margin:10px 0">'+
  '<label>Độ sáng (Brightness) <input type="range" id="im-br" min="40" max="160" value="100"> <output id="im-bro">100%</output></label>'+
  '<label>Tương phản (Contrast) <input type="range" id="im-ct" min="40" max="170" value="100"> <output id="im-cto">100%</output></label>'+
  '<label>Bão hòa màu (Saturation) <input type="range" id="im-st" min="0" max="200" value="100"> <output id="im-sto">100%</output></label>'+
  '<label>So sánh Trước / Sau <input type="range" id="im-cmp" min="0" max="100" value="100"> <output id="im-cmpo">100% Sau</output></label>'+
  '<label>Resize chiều rộng (px) <select id="im-sz"><option value="520">520 × 320 px (100%)</option><option value="390">390 × 240 px (75%)</option><option value="260">260 × 160 px (50%)</option></select></label>'+
  '</div>'+
  '<div class="row" style="margin-bottom:8px"><b>Lớp ảnh (Layers):</b>'+
  '<label><input type="checkbox" id="im-l1" checked> Nền ảnh</label>'+
  '<label><input type="checkbox" id="im-l2" checked> Lớp hình đồ họa</label>'+
  '<label><input type="checkbox" id="im-l3" checked> Lớp chữ tiêu đề</label>'+
  '<label>Opacity chữ <input type="range" id="im-op" min="10" max="100" value="90"></label></div>'+
  '<div style="text-align:center"><canvas id="im-cv" width="520" height="320" style="border:1px solid var(--line);border-radius:8px;cursor:crosshair;max-width:100%;height:auto"></canvas></div>'+
  '<div id="im-meta" class="rule"></div>'+
  '<details><summary>Minh họa Ảnh động theo khung hình (Frame Animation)</summary>'+
  '<div class="row"><button type="button" id="im-play" class="primary">Phát ảnh động</button><label>Thời lượng mỗi frame (ms) <input type="range" id="im-ms" min="100" max="700" step="50" value="250"> <output id="im-mso">250 ms</output></label><span id="im-finfo" class="muted">Frame 1/4</span></div>'+
  '<canvas id="im-anim" width="420" height="110" style="border:1px solid var(--line);border-radius:8px;margin-top:8px;display:block"></canvas></details>'

 const cv=$('im-cv'),ctx=cv.getContext('2d')
 let state={src:'landscape',br:100,ct:100,st:100,cmp:100,w:520,h:320,crop:null,strokes:[],l1:true,l2:true,l3:true,op:90}
 let selRect=null,undoStack=[],redoStack=[],dragging=false,curStroke=null
 function pushHist(){undoStack.push(structuredClone(state));if(undoStack.length>20)undoStack.shift();redoStack=[]}
 function drawScene(c,W,H,src,withLayers=true,l1=true,l2=true,l3=true,op=90){
  c.clearRect(0,0,W,H)
  if(!withLayers||l1){
   const g=c.createLinearGradient(0,0,0,H)
   if(src==='landscape'){g.addColorStop(0,'#2980b9');g.addColorStop(0.55,'#85c1e9');g.addColorStop(0.56,'#1e8449');g.addColorStop(1,'#145a32')}
   else if(src==='studio'){g.addColorStop(0,'#f4f6f7');g.addColorStop(1,'#d5dbdb')}
   else{g.addColorStop(0,'#1b4f72');g.addColorStop(1,'#117864')}
   c.fillStyle=g;c.fillRect(0,0,W,H)
   if(src==='landscape'){
    c.fillStyle='#f4d03f';c.beginPath();c.arc(W*0.78,H*0.22,H*0.1,0,Math.PI*2);c.fill()
    c.fillStyle='#5d6d7e';c.beginPath();c.moveTo(0,H*0.58);c.lineTo(W*0.28,H*0.2);c.lineTo(W*0.55,H*0.58);c.fill()
    c.fillStyle='#34495e';c.beginPath();c.moveTo(W*0.35,H*0.58);c.lineTo(W*0.66,H*0.15);c.lineTo(W,H*0.58);c.fill()
    c.fillStyle='#2e86c1';c.fillRect(0,H*0.68,W,H*0.32)
   }
  }
  if(!withLayers||l2){
   if(src==='studio'){
    c.fillStyle='#e74c3c';c.fillRect(W*0.12,H*0.25,W*0.24,H*0.48)
    c.fillStyle='#2ecc71';c.beginPath();c.arc(W*0.52,H*0.49,H*0.25,0,Math.PI*2);c.fill()
    c.fillStyle='#f39c12';c.beginPath();c.moveTo(W*0.72,H*0.73);c.lineTo(W*0.84,H*0.25);c.lineTo(W*0.95,H*0.73);c.fill()
   }else if(src==='poster'){
    c.fillStyle='rgba(255,255,255,0.18)';c.beginPath();c.arc(W*0.2,H*0.5,H*0.35,0,Math.PI*2);c.fill()
    c.fillStyle='#f7dc6f';c.beginPath();c.arc(W*0.82,H*0.3,H*0.18,0,Math.PI*2);c.fill()
   }else{
    c.fillStyle='#e67e22';c.beginPath();c.moveTo(W*0.42,H*0.78);c.lineTo(W*0.58,H*0.78);c.lineTo(W*0.54,H*0.85);c.lineTo(W*0.46,H*0.85);c.fill()
    c.fillStyle='#ffffff';c.beginPath();c.moveTo(W*0.5,H*0.77);c.lineTo(W*0.5,H*0.6);c.lineTo(W*0.57,H*0.73);c.fill()
   }
  }
  if(!withLayers||l3){
   c.save();c.globalAlpha=op/100;c.fillStyle='#ffffff';c.font='bold '+Math.max(14,Math.round(H*0.09))+'px Segoe UI,sans-serif';c.textAlign='center'
   c.fillText(src==='poster'?'CLB TIN HỌC 11':src==='studio'?'MÀU SẮC & HÌNH HỌC':'STUDYLAB 11',W/2,H*0.9)
   c.restore()
  }
 }

 function renderCanvas(){
  const W=state.w,H=state.h
  cv.width=W;cv.height=H
  // Prepare offscreen before & after
  const offBefore=document.createElement('canvas');offBefore.width=W;offBefore.height=H
  drawScene(offBefore.getContext('2d'),W,H,state.src,false)
  const offAfter=document.createElement('canvas');offAfter.width=W;offAfter.height=H
  const ac=offAfter.getContext('2d')
  ac.filter='brightness('+state.br+'%) contrast('+state.ct+'%) saturate('+state.st+'%)'
  drawScene(ac,W,H,state.src,true,state.l1,state.l2,state.l3,state.op)
  ac.filter='none'
  for(const s of state.strokes){
   ac.strokeStyle=s.col;ac.lineWidth=4;ac.lineCap='round';ac.beginPath()
   s.pts.forEach(([x,y],i)=>i?ac.lineTo(x*W,y*H):ac.moveTo(x*W,y*H));ac.stroke()
  }
  const drawCropped=(srcCv,dx,dw)=>{
   if(state.crop){
    const {x,y,w,h}=state.crop
    ctx.drawImage(srcCv,x*W,y*H,w*W,h*H,0,0,W,H)
   }else ctx.drawImage(srcCv,0,0,W,H)
  }
  // Draw Before on right, After clipped on left according to cmp slider
  ctx.clearRect(0,0,W,H)
  drawCropped(offBefore)
  const splitX=W*(state.cmp/100)
  ctx.save();ctx.beginPath();ctx.rect(0,0,splitX,H);ctx.clip()
  drawCropped(offAfter)
  ctx.restore()
  if(state.cmp>0&&state.cmp<100){
   ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(splitX,0);ctx.lineTo(splitX,H);ctx.stroke()
  }
  if(selRect){
   ctx.strokeStyle='#f1c40f';ctx.lineWidth=2;ctx.setLineDash([6,4])
   ctx.strokeRect(selRect.x*W,selRect.y*H,selRect.w*W,selRect.h*H);ctx.setLineDash([])
  }
  $('im-bro').textContent=state.br+'%';$('im-cto').textContent=state.ct+'%';$('im-sto').textContent=state.st+'%'
  $('im-cmpo').textContent=state.cmp+'% Sau'
  const rawKB=Math.round(W*H*3/1000)
  $('im-meta').innerHTML='Kích thước hiện tại: <b>'+W+' × '+H+' px</b> ('+(W*H).toLocaleString('vi-VN')+' điểm ảnh · ảnh thô RGB 24-bit ≈ <b>'+rawKB+' KB</b>) · Lịch sử Undo: '+undoStack.length+' bước'+(state.crop?' · Đã cắt (Cropped)':'')+'.'
 }

 const getPos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
 cv.onpointerdown=e=>{
  const tool=$('im-tool').value;if(tool==='view')return
  dragging=true;const [x,y]=getPos(e)
  if(tool==='brush'){pushHist();curStroke={col:$('im-col').value,pts:[[x,y]]};state.strokes.push(curStroke);renderCanvas()}
  else if(tool==='select'){selRect={x,y,w:0,h:0};renderCanvas()}
 }
 cv.onpointermove=e=>{
  if(!dragging)return;const [x,y]=getPos(e),tool=$('im-tool').value
  if(tool==='brush'&&curStroke){curStroke.pts.push([x,y]);renderCanvas()}
  else if(tool==='select'&&selRect){selRect.w=x-selRect.x;selRect.h=y-selRect.y;renderCanvas()}
 }
 cv.onpointerup=()=>{
  dragging=false;curStroke=null
  if(selRect){
   if(selRect.w<0){selRect.x+=selRect.w;selRect.w=-selRect.w}
   if(selRect.h<0){selRect.y+=selRect.h;selRect.h=-selRect.h}
   if(selRect.w<0.04||selRect.h<0.04)selRect=null
   renderCanvas()
  }
 }
 $('im-crop').onclick=()=>{
  if(!selRect){selRect={x:0.15,y:0.15,w:0.7,h:0.7}}
  pushHist();state.crop={...selRect};selRect=null;renderCanvas()
 }
 $('im-undo').onclick=()=>{if(!undoStack.length)return;redoStack.push(structuredClone(state));state=undoStack.pop();syncControls();renderCanvas()}
 $('im-redo').onclick=()=>{if(!redoStack.length)return;undoStack.push(structuredClone(state));state=redoStack.pop();syncControls();renderCanvas()}
 $('im-rst').onclick=()=>{pushHist();state={src:$('im-src').value,br:100,ct:100,st:100,cmp:100,w:520,h:320,crop:null,strokes:[],l1:true,l2:true,l3:true,op:90};selRect=null;syncControls();renderCanvas()}
 function syncControls(){
  $('im-src').value=state.src;$('im-br').value=state.br;$('im-ct').value=state.ct;$('im-st').value=state.st;$('im-cmp').value=state.cmp
  $('im-sz').value=String(state.w);$('im-l1').checked=state.l1;$('im-l2').checked=state.l2;$('im-l3').checked=state.l3;$('im-op').value=state.op
 }
 const bind=(id,fn)=>{$(id).oninput=$(id).onchange=()=>{pushHist();fn();renderCanvas()}}
 bind('im-src',()=>state.src=$('im-src').value)
 bind('im-br',()=>state.br=+$('im-br').value)
 bind('im-ct',()=>state.ct=+$('im-ct').value)
 bind('im-st',()=>state.st=+$('im-st').value)
 $('im-cmp').oninput=()=>{state.cmp=+$('im-cmp').value;renderCanvas()}
 bind('im-sz',()=>{const w=+$('im-sz').value;state.w=w;state.h=Math.round(w*320/520)})
 bind('im-l1',()=>state.l1=$('im-l1').checked)
 bind('im-l2',()=>state.l2=$('im-l2').checked)
 bind('im-l3',()=>state.l3=$('im-l3').checked)
 bind('im-op',()=>state.op=+$('im-op').value)
 renderCanvas()

 // Frame animation mini-demo
 const acv=$('im-anim'),actx=acv.getContext('2d')
 let fIdx=0,timer=null
 function drawFrame(){
  actx.clearRect(0,0,420,110);actx.fillStyle='#eef6f8';actx.fillRect(0,0,420,110)
  const bx=55+fIdx*100,by=55-Math.sin(fIdx*Math.PI/3)*24
  actx.fillStyle='#1f618d';actx.beginPath();actx.arc(bx,by,20,0,Math.PI*2);actx.fill()
  actx.fillStyle='#182734';actx.font='13px Segoe UI';actx.fillText('Frame '+(fIdx+1)+'/4 · vị trí bóng dịch chuyển từng bước',14,98)
  $('im-finfo').textContent='Frame '+(fIdx+1)+'/4 (~'+Math.round(1000/+$('im-ms').value)+' fps)'
 }
 $('im-ms').oninput=()=>{$('im-mso').textContent=$('im-ms').value+' ms';if(timer){clearInterval(timer);timer=setInterval(()=>{fIdx=(fIdx+1)%4;drawFrame()},+$('im-ms').value)}}
 $('im-play').onclick=()=>{
  if(timer){clearInterval(timer);timer=null;$('im-play').textContent='Phát ảnh động'}
  else{timer=setInterval(()=>{fIdx=(fIdx+1)%4;drawFrame()},+$('im-ms').value);$('im-play').textContent='Tạm dừng'}
 }
 drawFrame()
 return ()=>{if(timer)clearInterval(timer)}
},2)

// 2. Video Timeline Simulator (NO fake video export button!)
lab('informatics','video','Video Timeline Simulator · Biên tập phim tương tác',el=>{
 el.innerHTML='<p class="muted"><b>Lưu ý minh bạch:</b> Đây là môi trường mô phỏng nguyên lí biên tập Timeline (Video Track, Title, Transition, Audio Track) trong trình duyệt, không thực hiện render hay xuất tệp video thật.</p>'+
  '<div class="grid"><div style="text-align:center"><canvas id="vd-cv" width="460" height="240" style="border:1px solid var(--line);border-radius:8px;max-width:100%;height:auto;background:#111"></canvas>'+
  '<div class="row" style="justify-content:center;margin-top:8px"><button type="button" id="vd-play" class="primary">▶ Phát xem trước</button><button type="button" id="vd-split">✂ Chia clip tại Playhead</button><button type="button" id="vd-add">+ Thêm clip mẫu</button></div></div>'+
  '<div><label>Tiêu đề / Phụ đề hiển thị <input id="vd-txt" value="Kỉ yếu lớp 11 · StudyLab"></label>'+
  '<label>Chuyển cảnh (Transition) <select id="vd-tr"><option value="cut">Cắt thẳng (Cut)</option><option value="fade">Mờ dần (Fade)</option><option value="slide">Trượt ngang (Slide)</option></select></label>'+
  '<label>Âm lượng nhạc nền <input type="range" id="vd-vol" min="0" max="100" value="35"> <output id="vd-volo">35%</output></label>'+
  '<label>Thông số dự án tham khảo <select id="vd-spec"><option value="1080p|30">Full HD 1920×1080 · 30 fps</option><option value="720p|24">HD 1280×720 · 24 fps</option><option value="1080p|60">Full HD 1920×1080 · 60 fps</option></select></label>'+
  '<div id="vd-info" class="rule"></div></div></div>'+
  '<h3>Trục thời gian (Timeline)</h3><label>Playhead (giây) <input type="range" id="vd-ph" min="0" max="12" step="0.1" value="0" style="width:100%"> <output id="vd-pho">0.0 s</output></label>'+
  '<div id="vd-tracks"></div>'

 const palette=[['Mở đầu · Sân trường','#1f618d'],['Hoạt động nhóm','#1e8449'],['Thí nghiệm Lab','#b9770e'],['Kết thúc · Cảm ơn','#7d3c98']]
 let clips=[{id:1,name:'Cảnh 1 · Sân trường',dur:4,col:'#1f618d'},{id:2,name:'Cảnh 2 · Hoạt động nhóm',dur:4,col:'#1e8449'},{id:3,name:'Cảnh 3 · Kết thúc',dur:4,col:'#7d3c98'}]
 let nextId=4,playT=0,playing=false,raf=null,lastTs=0
 const cv=$('vd-cv'),ctx=cv.getContext('2d')

 const totalDur=()=>clips.reduce((s,c)=>s+c.dur,0)
 function clipAt(t){
  let acc=0
  for(let i=0;i<clips.length;i++){
   if(t<acc+clips[i].dur||i===clips.length-1)return {clip:clips[i],index:i,local:Math.max(0,t-acc)}
   acc+=clips[i].dur
  }
  return null
 }
 function drawPreview(){
  const tot=totalDur(),spec=$('vd-spec').value.split('|'),fps=+spec[1]
  $('vd-ph').max=Math.max(1,tot);$('vd-ph').value=playT.toFixed(1);$('vd-pho').textContent=playT.toFixed(1)+' / '+tot.toFixed(1)+' s'
  $('vd-volo').textContent=$('vd-vol').value+'%'
  $('vd-info').innerHTML='Tổng thời lượng: <b>'+tot.toFixed(1)+' s</b> · Số clip: <b>'+clips.length+'</b> · Tổng số khung hình ở '+fps+' fps: <b>'+Math.round(tot*fps)+' frames</b> · Âm lượng nhạc nền: '+$('vd-vol').value+'%.'
  const hit=clipAt(playT)
  ctx.clearRect(0,0,460,240)
  if(!hit){ctx.fillStyle='#111';ctx.fillRect(0,0,460,240);return}
  const tr=$('vd-tr').value,alpha=tr==='fade'&&hit.local<0.6?hit.local/0.6:1,dx=tr==='slide'&&hit.local<0.5?(1-hit.local/0.5)*160:0
  ctx.save();ctx.globalAlpha=Math.max(0.1,alpha)
  ctx.fillStyle=hit.clip.col;ctx.fillRect(dx,0,460,240)
  // Animated visual element showing playback progress
  const prog=hit.local/Math.max(0.1,hit.clip.dur)
  ctx.fillStyle='rgba(255,255,255,0.2)';ctx.beginPath();ctx.arc(60+prog*340,95,38,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#ffffff';ctx.font='bold 20px Segoe UI,sans-serif';ctx.textAlign='center'
  ctx.fillText(hit.clip.name,230+dx,92)
  ctx.font='13px Segoe UI,sans-serif';ctx.fillText('Clip '+(hit.index+1)+'/'+clips.length+' · '+hit.local.toFixed(1)+'s / '+hit.clip.dur+'s',230+dx,118)
  ctx.restore()
  // Title/Subtitle bar
  const sub=$('vd-txt').value.trim()
  if(sub){
   ctx.fillStyle='rgba(0,0,0,0.62)';ctx.fillRect(24,182,412,38)
   ctx.fillStyle='#ffffff';ctx.font='600 15px Segoe UI,sans-serif';ctx.textAlign='center';ctx.fillText(sub,230,206)
  }
  // Audio level bar indicator
  const vol=+$('vd-vol').value
  ctx.fillStyle='rgba(255,255,255,0.8)';ctx.font='11px Consolas';ctx.textAlign='left';ctx.fillText('AUDIO '+vol+'% | '+spec[0]+' '+fps+'fps',12,20)
 }
 function drawTracks(){
  const tot=Math.max(1,totalDur())
  $('vd-tracks').innerHTML=
   '<div style="margin:8px 0"><small>Video Track 1 (bấm nút để đổi thứ tự / thời lượng / xóa)</small><div style="display:flex;gap:4px;margin-top:4px;overflow-x:auto">'+
   clips.map((c,i)=>'<div style="flex:'+c.dur+';min-width:120px;background:'+c.col+';color:white;padding:8px;border-radius:6px;font-size:12px"><b>'+esc(c.name)+'</b> ('+c.dur+'s)<div class="row" style="gap:4px;margin-top:6px"><button type="button" data-mv="'+(i)+',-1" style="padding:2px 6px;font-size:11px">←</button><button type="button" data-mv="'+(i)+',1" style="padding:2px 6px;font-size:11px">→</button><button type="button" data-dur="'+(i)+',1" style="padding:2px 6px;font-size:11px">+1s</button><button type="button" data-dur="'+(i)+',-1" style="padding:2px 6px;font-size:11px">-1s</button><button type="button" data-del="'+i+'" style="padding:2px 6px;font-size:11px">×</button></div></div>').join('')+
   '</div></div>'+
   '<div style="margin:8px 0"><small>Title / Subtitle Track</small><div style="background:color-mix(in srgb,var(--accent) 18%,var(--paper));border:1px solid var(--accent);padding:6px 10px;border-radius:5px;font-size:12px">'+esc($('vd-txt').value||'(Trống)')+' ('+tot.toFixed(1)+' s)</div></div>'+
   '<div style="margin:8px 0"><small>Audio Track (Nhạc nền mô phỏng · Âm lượng '+$('vd-vol').value+'%)</small><div style="background:#145a3233;border:1px solid #159481;padding:6px 10px;border-radius:5px;font-size:12px">♪ Nhạc nền dịu nhẹ · Fade in 0,5s · Fade out 0,5s ('+tot.toFixed(1)+' s)</div></div>'
  $('vd-tracks').querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{
   const [i,d]=b.dataset.mv.split(',').map(Number),j=i+d
   if(j<0||j>=clips.length)return;[clips[i],clips[j]]=[clips[j],clips[i]];drawTracks();drawPreview()
  })
  $('vd-tracks').querySelectorAll('[data-dur]').forEach(b=>b.onclick=()=>{
   const [i,d]=b.dataset.dur.split(',').map(Number)
   clips[i].dur=Math.max(1,Math.min(15,clips[i].dur+d));drawTracks();drawPreview()
  })
  $('vd-tracks').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
   if(clips.length<=1)return;clips.splice(+b.dataset.del,1);playT=Math.min(playT,totalDur());drawTracks();drawPreview()
  })
 }
 $('vd-add').onclick=()=>{const p=palette[nextId%palette.length];clips.push({id:nextId++,name:'Cảnh '+nextId+' · '+p[0].split(' · ')[1],dur:3,col:p[1]});drawTracks();drawPreview()}
 $('vd-split').onclick=()=>{
  const hit=clipAt(playT);if(!hit||hit.local<0.5||hit.clip.dur-hit.local<0.5)return
  const d1=+hit.local.toFixed(1),d2=+(hit.clip.dur-d1).toFixed(1)
  clips.splice(hit.index,1,{...hit.clip,dur:d1,name:hit.clip.name+' (A)'},{id:nextId++,dur:d2,col:hit.clip.col,name:hit.clip.name+' (B)'})
  drawTracks();drawPreview()
 }
 $('vd-ph').oninput=()=>{playT=+$('vd-ph').value;drawPreview()}
 ;['vd-txt','vd-tr','vd-vol','vd-spec'].forEach(id=>$(id).oninput=()=>{drawTracks();drawPreview()})
 function step(ts){
  if(!playing)return
  if(lastTs){playT+=(ts-lastTs)/1000;if(playT>=totalDur())playT=0}
  lastTs=ts;drawPreview();raf=requestAnimationFrame(step)
 }
 $('vd-play').onclick=()=>{
  playing=!playing;$('vd-play').textContent=playing?'⏸ Tạm dừng':'▶ Phát xem trước'
  if(playing){lastTs=0;raf=requestAnimationFrame(step)}else if(raf)cancelAnimationFrame(raf)
 }
 drawTracks();drawPreview()
 return ()=>{playing=false;if(raf)cancelAnimationFrame(raf)}
},2)
})()
