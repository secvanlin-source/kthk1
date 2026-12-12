(()=>{
const algs=['BFS','DFS','Dijkstra','Bellman-Ford','Floyd-Warshall','Prim','Kruskal','DSU']
const fmt=x=>x===Infinity?'∞':x
function trace(n,edges,dir,s,t,algo){
 let mst=['Prim','Kruskal','DSU'].includes(algo)
 if(dir&&mst)throw Error('Hãy chuyển sang vô hướng để xét liên thông hoặc cây khung.')
 if(algo==='Dijkstra'&&edges.some(e=>e[2]<0))throw Error('Dijkstra cần trọng số không âm. Thử Bellman-Ford.')
 const arcs=dir?edges:edges.flatMap(([u,v,w])=>[[u,v,w],[v,u,w]]),g=Array.from({length:n},(_,i)=>arcs.filter(e=>e[0]===i)),steps=[],d=Array(n).fill(Infinity),p=Array(n).fill(-1),seen=new Set(),tree=[],a=[],uf=Array.from({length:n},(_,i)=>i),size=Array(n).fill(1)
 let cost=0,D,negative=false
 d[s]=0
 function snap(msg,e=[],focus=-1){
 steps.push({msg,e,focus,seen:[...seen],d:d.slice(),p:p.slice(),tree:tree.slice(),cost,uf:uf.slice(),queue:a.map(x=>Array.isArray(x)?(x[1]+1)+'('+x[0]+')':x+1),D:D?.map(row=>row.slice())})
 }
 snap('Khởi tạo · nguồn '+(s+1))
 if(algo==='DFS'){
 function visit(u){seen.add(u);a.push(u);snap('push(u) · đánh dấu '+(u+1),[],u)
 for(let e of g[u]){let v=e[1];snap('if !visited[v] → DFS(v)',e,u);if(!seen.has(v)){p[v]=u;d[v]=d[u]+1;tree.push(e);visit(v)}}
 a.pop();snap('pop() · quay lui',[],u)}
 visit(s)
 }else if(algo==='BFS'){
 a.push(s);seen.add(s)
 while(a.length){let u=a.shift();snap('u = queue.front() → pop',[],u)
 for(let e of g[u]){let v=e[1];if(seen.has(v)){snap('visited[v] → bỏ qua',e,u);continue}
 seen.add(v);p[v]=u;d[v]=d[u]+1;a.push(v);tree.push(e);snap('d[v] = d[u] + 1 → enqueue(v)',e,v)}}
 }else if(algo==='Prim'||algo==='Dijkstra'){
 a.push([0,s])
 while(a.length){
 let [w,u]=a.shift()
 if(w!==d[u]||seen.has(u)){snap('pop · bỏ bản ghi cũ',[],u);continue}
 seen.add(u);if(p[u]>=0)tree.push([p[u],u]);if(mst)cost+=w
 snap('extract_min() · chốt '+(u+1),[],u)
 for(let e of g[u]){let [,v,z]=e,b=(mst?0:d[u])+z
 if(!seen.has(v)&&b<d[v]){d[v]=b;p[v]=u;a.push([b,v]);a.sort((x,y)=>x[0]-y[0]);snap(mst?'key[v] = w → push':'d[v] = d[u] + w → push',e,v)}
 else snap('Không cải thiện',e,u)}
 }
 }else if(algo==='Bellman-Ford'){
 for(let i=1;i<=n;i++){
 let change=false
 for(let e of arcs){let [u,v,w]=e
 if(d[u]+w<d[v]){change=true;d[v]=d[u]+w;p[v]=u;seen.add(v);snap('Lượt '+i+' · d[v] = d[u] + w',e,v);if(i===n){negative=true;break}}
 else snap('Lượt '+i+' · giữ nhãn',e,u)}
 if(!change)break
 }
 }else if(algo==='Floyd-Warshall'){
 D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity))
 for(let [u,v,w] of arcs)D[u][v]=Math.min(D[u][v],w)
 for(let k=0;k<n;k++){seen.add(k);snap('Cho phép đi qua k = '+(k+1),[],k)
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]+D[k][j]<D[i][j]){
 D[i][j]=D[i][k]+D[k][j];snap('D['+(i+1)+','+(j+1)+'] giảm qua '+(k+1),[i,j],k)
 }}
 negative=D.some((r,i)=>r[i]<0)
 }else{
 function root(x){return uf[x]===x?x:uf[x]=root(uf[x])}
 for(let e of (algo==='DSU'?edges:edges.slice().sort((a,b)=>a[2]-b[2]))){
 let [u,v,w]=e,i=root(u),j=root(v);snap('find(u), find(v) → '+(i+1)+', '+(j+1),e)
 if(i===j){snap('Cùng gốc · bỏ cạnh',e);continue}
 if(size[i]<size[j])[i,j]=[j,i];uf[j]=i;size[i]+=size[j];tree.push(e);cost+=w;seen.add(u);seen.add(v);snap('union by size · gộp vào '+(i+1),e)
 }
 }
 let path=[],v=t
 while(v>=0&&!path.includes(v)){path.unshift(v);v=p[v]}
 snap(negative?'Có chu trình âm '+(D?'trong đồ thị':'đến được từ nguồn')+'. Không kết luận khoảng cách hữu hạn cho các cặp chịu ảnh hưởng.':mst?tree.length<n-1?'Đồ thị rời rạc · thiếu cạnh để tạo cây khung':algo==='DSU'?'Đã liên thông':'MST · tổng '+cost:D?'D[s,t] = '+fmt(D[s][t]):d[t]===Infinity?'Đích không tới được':(algo==='DFS'?'Đường duyệt':'Đường ngắn nhất')+' · '+path.map(i=>i+1).join(' → ')+' · '+d[t])
 return steps
}
lab('informatics','graph','Đồ thị & thuật toán',el=>{
 let pts=[[70,165],[230,55],[230,270],[422,55],[422,270],[580,165]],edges=[[0,1,3],[0,2,2],[1,3,4],[2,4,2],[1,2,1],[3,5,2],[4,5,6],[4,3,1]],dir=false,algo='BFS',s=0,t=5,idx=0,steps=[],timer,drag=-1
 el.innerHTML='<div class="row"><select aria-label="Thuật toán" id="algo">'+opt(algs)+'</select><label><input type="checkbox" id="dir"> Có hướng</label><label>Nguồn <select id="gs"></select></label><label>Đích <select id="gt"></select></label></div><svg id="net" viewBox="0 0 650 330" style="width:100%;touch-action:none;max-height:400px"></svg><div id="flow" class="rule"></div><div class="row"><button id="back">←</button><button id="go" class="primary">Chạy</button><button id="next">→</button><button id="reset">Về đầu</button><label>Tốc độ <select id="speed">'+opt([0.5,1,2,5],1)+'</select></label><input id="step" type="range" min="0" aria-label="Bước"></div><div id="arr" class="scroll"></div><h3>Chỉnh đồ thị</h3><p>Kéo để di chuyển đỉnh. Viền đậm chỉ đỉnh đang xét, nét đứt chỉ cạnh đang xét. Cạnh xanh lá thuộc cây đã chọn.</p><div class="row"><button id="add">+ Đỉnh</button><select id="del" aria-label="Xóa đỉnh"></select><button id="remove">Xóa đỉnh</button></div><div class="row"><label>Từ <select id="gu"></select></label><label>đến <select id="gv"></select></label><label>Trọng số <input type="number" id="gw" value="1" min="-999" max="999" style="width:90px"></label><button id="edge">Ghi cạnh</button><button id="drop">Xóa cạnh</button></div><p id="warn" role="status"></p>'
 const n=() =>pts.length
 function stop(){clearInterval(timer);timer=null;$('go').textContent='Chạy'}
 function init(){
 stop();idx=0;$('warn').textContent=''
 let vals=pts.map((_,i)=>i+1)
 for(let [k,v] of Object.entries({gs:s+1,gt:t+1,del:n(),gu:1,gv:2}))$(k).innerHTML=opt(vals,v)
 try{steps=trace(n(),edges,dir,s,t,algo)}catch(e){steps=[];$('warn').textContent=e.message}
 $('step').max=Math.max(0,steps.length-1);paint()
 }
 function paint(){
 let z=steps[idx],match=([u,v],i,j)=>u===i&&v===j||!dir&&u===j&&v===i
 $('net').innerHTML='<defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="var(--muted)"/></marker></defs>'+edges.map(([u,v,w])=>{
 let [x,y]=pts[u],[X,Y]=pts[v],h=Math.hypot(X-x,Y-y)||1,dx=(X-x)/h,dy=(Y-y)/h,b=dir&&edges.some(e=>e[0]===v&&e[1]===u)?18:0,c=(x+X)/2-dy*b,r=(y+Y)/2+dx*b
 return '<path d="M'+x+' '+y+' Q'+(c-dy*b)+' '+(r+dx*b)+' '+(X-dx*24-dy*b*.35)+' '+(Y-dy*24+dx*b*.35)+'" stroke="'+(z&&match(z.e,u,v)?'var(--accent)" stroke-dasharray="6 3':z?.tree.some(e=>match(e,u,v))?'#109963':'var(--muted)')+'" stroke-width="'+(z&&match(z.e,u,v)?5:2.5)+'" fill="none" '+(dir?'marker-end="url(#arrow)"':'')+'/><text x="'+c+'" y="'+(r+6)+'" text-anchor="middle" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" paint-order="stroke" font-size="19">'+w+'</text>'
 }).join('')+pts.map(([x,y],i)=>'<g data-i="'+i+'" style="cursor:move"><circle cx="'+x+'" cy="'+y+'" r="22" fill="'+(z?.seen.includes(i)?'var(--accent)':'var(--paper)')+'" stroke="var(--accent)" stroke-width="'+(z?.focus===i?8:2)+'"/><text x="'+x+'" y="'+(y+7)+'" font-size="21" text-anchor="middle" fill="'+(z?.seen.includes(i)?'var(--paper)':'var(--ink)')+'">'+(i+1)+'</text></g>').join('')
 $('step').value=idx
 $('flow').textContent=z?(idx+1)+' / '+steps.length+'   ·   '+z.msg:$('warn').textContent
 let row=(h,a)=>'<tr><th>'+h+'</th>'+a.map(v=>'<td>'+fmt(v)+'</td>').join('')+'</tr>'
 $('arr').innerHTML=!z?'':(algo==='BFS'||algo==='DFS'?'Bỏ qua trọng số. '+(algo==='DFS'?'Stack':'Queue'):algo==='Prim'||algo==='Dijkstra'?'Priority queue':'')+' '+z.queue.join(' → ')+'<table>'+row('Đỉnh',pts.map((_,i)=>i+1))+(z.D?z.D.map((r,i)=>row('D'+(i+1),r)).join(''):['Kruskal','DSU'].includes(algo)?row('DSU',z.uf.map(i=>i+1)):row(algo==='Prim'?'key':algo==='DFS'?'Độ sâu':'d',z.d)+row('parent',z.p.map(i=>i<0?'–':i+1))+(algo==='Bellman-Ford'?'':row('visited',pts.map((_,i)=>+z.seen.includes(i)))))+'</table>'+(['Prim','Kruskal'].includes(algo)?'Tổng tạm thời · '+z.cost:'')
 }
 $('net').onpointerdown=e=>{let g=e.target.closest('g');if(g){drag=+g.dataset.i;$('net').setPointerCapture(e.pointerId)}}
 $('net').onpointermove=e=>{if(drag<0)return;let {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform($('net').getScreenCTM().inverse());pts[drag]=[Math.max(27,Math.min(623,x)),Math.max(27,Math.min(303,y))];paint()}
 $('net').onlostpointercapture=()=>drag=-1
 $('step').oninput=()=>{stop();idx=+$('step').value;paint()}
 $('back').onclick=()=>{stop();idx=Math.max(0,idx-1);paint()}
 function advance(){if(idx<steps.length-1){idx++;paint()}else stop()}
 $('next').onclick=()=>{stop();advance()}
 $('go').onclick=()=>{if(timer)return stop();if(idx===steps.length-1)idx=0;paint();$('go').textContent='Dừng';timer=setInterval(()=>{if(!document.hidden)advance()},900/+$('speed').value)}
 $('speed').onchange=()=>{if(timer){stop();$('go').click()}}
 $('reset').onclick=init
 $('algo').onchange=e=>{algo=e.target.value;init()}
 $('dir').onchange=e=>{dir=e.target.checked;init()}
 $('gs').onchange=e=>{s=e.target.value-1;init()};$('gt').onchange=e=>{t=e.target.value-1;init()}
 $('add').onclick=()=>{if(n()>=12)return $('warn').textContent='Giới hạn 12 đỉnh';pts.push([50+n()*41,150]);init()}
 $('remove').onclick=()=>{if(n()<=1)return $('warn').textContent='Giữ ít nhất một đỉnh';let i=$('del').value-1;pts.splice(i,1);edges=edges.filter(([u,v])=>u!==i&&v!==i).map(([u,v,w])=>[u-(u>i),v-(v>i),w]);s=0;t=n()-1;init()}
 function edit(add){let i=$('gu').value-1,j=$('gv').value-1,w=$('gw').valueAsNumber
 if(i===j||add&&(!Number.isInteger(w)||Math.abs(w)>999))return $('warn').textContent='Chọn hai đỉnh khác nhau và trọng số nguyên từ −999 tới 999.'
 edges=edges.filter(([u,v])=>!(i===u&&j===v||!dir&&i===v&&j===u));if(add)edges.push([i,j,w]);init();$('gu').value=i+1;$('gv').value=j+1}
 $('edge').onclick=()=>edit(true);$('drop').onclick=()=>edit(false);init();return stop
})
if(typeof module!=='undefined')module.exports=trace
})()