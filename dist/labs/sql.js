(()=>{
const sample=()=>({lop:[{malop:1,tenlop:'11A'},{malop:2,tenlop:'11B'}],hocsinh:[{mahs:1,hoten:'An',malop:1,diem:8},{mahs:2,hoten:'Bình',malop:2,diem:9},{mahs:3,hoten:'Chi',malop:1,diem:7}]})
const cols={lop:['malop','tenlop'],hocsinh:['mahs','hoten','malop','diem']}
function query(db,sql){
 let data=structuredClone(db)
 let a=sql.trim().replace(/;$/,'').match(/'(?:''|[^'])*'|[a-zA-Z_][\w.]*|-?\d+(?:\.\d+)?|>=|<=|<>|!=|\S/g)?.map(x=>x.startsWith("'")?x:x.toLowerCase())||[]
 function need(ok,msg){if(!ok)throw Error(msg)}
 function take(x){if(a[0]===x){a.shift();return true}return false}
 function must(x){need(take(x),'Cần '+x.toUpperCase())}
 function name(){let t=a.shift();need(['lop','hocsinh'].includes(t),'Chỉ có Lop và HocSinh');return t}
 function literal(){let x=a.shift();if(/^'.*'$/s.test(x))return x.slice(1,-1).replaceAll("''","'");need(Number.isFinite(Number(x)),'Dùng số hoặc văn bản trong dấu nháy đơn');return Number(x)}
 function list(f){let r=[f()];while(take(','))r.push(f());return r}
 function cmp(l,o,r){need(['=','!=','<>','<','>','<=','>='].includes(o),'Thiếu phép so sánh');return {'=':l===r,'!=':l!==r,'<>':l!==r,'<':l<r,'>':l>r,'<=':l<=r,'>=':l>=r}[o]}
 let tables={},keys=[]
 function addTable(t){let alias=take('as')?a.shift():a[0]&&/^[a-z]/.test(a[0])&&!['inner','join','where','order','on','set'].includes(a[0])?a.shift():t
 need(/^[a-z]\w*$/.test(alias)&&!Object.hasOwn(tables,alias),'Bí danh không hợp lệ');tables[alias]=t;keys.push(...cols[t].map(c=>alias+'.'+c));return data[t].map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[alias+'.'+k,v])))}
 function field(k){let m=keys.filter(c=>c===k||c.endsWith('.'+k));need(m.length===1,'Cột thiếu hoặc chưa rõ bảng · '+k);return m[0]}
 function where(simple=false){if(!take('where'))return ()=>true
 let k=field(a.shift()),o=a.shift(),v=literal();if(simple)k=k.split('.')[1];return r=>cmp(r[k],o,v)}
 function end(){need(!a.length,'Cú pháp chưa hỗ trợ tại '+a[0]+'. Mỗi lần chỉ chạy một lệnh.')}
 if(take('select')){
 let count=take('count'),out
 if(count){must('(');must('*');must(')')}else if(!take('*'))out=list(()=>a.shift())
 must('from');let r=addTable(name())
 if(take('inner'))must('join'),a.unshift('join')
 if(take('join')){let b=addTable(name());must('on');let x=field(a.shift());must('=');let y=field(a.shift());r=r.flatMap(i=>b.map(j=>({...i,...j}))).filter(v=>v[x]===v[y])}
 r=r.filter(where())
 if(take('order')){must('by');let k=field(a.shift()),dir=take('desc')?-1:1; if(dir===1)take('asc');r.sort((x,y)=>dir*(x[k]<y[k]?-1:x[k]>y[k]?1:0))}
 end();if(count)return [{'count(*)':r.length}]
 let fields=out?out.map(field):keys;return r.map(v=>Object.fromEntries(fields.map(k=>[k,v[k]])))
 }
 let op=a.shift();need(['update','insert','delete'].includes(op),'Chọn SELECT, INSERT, UPDATE hoặc DELETE')
 if(op==='insert')must('into');if(op==='delete')must('from')
 let t=name(),fields=cols[t];keys=fields.map(c=>t+'.'+c)
 if(op==='insert'){
 if(take('(')){fields=list(()=>field(a.shift()).split('.')[1]);must(')')}
 must('values');must('(');let vals=list(literal);must(')');need(vals.length===fields.length,'Sai số giá trị');data[t].push(Object.fromEntries(fields.map((c,i)=>[c,vals[i]])))
 }else if(op==='update'){
 must('set');let k=field(a.shift()).split('.')[1];must('=');let v=literal(),f=where(true);data[t].filter(f).forEach(r=>r[k]=v)
 }else{let f=where(true);data[t]=data[t].filter(r=>!f(r))}
 end()
 for(let table of ['lop','hocsinh']){
 let pk=cols[table][0];need(new Set(data[table].map(r=>r[pk])).size===data[table].length,'Trùng khóa chính '+pk)
 for(let r of data[table])for(let k of cols[table])need(k==='diem'?typeof r[k]==='number'&&r[k]>=0&&r[k]<=10:k.startsWith('ma')?Number.isInteger(r[k]):typeof r[k]==='string','Sai kiểu hoặc thiếu giá trị '+k)}
 need(data.hocsinh.every(h=>data.lop.some(l=>l.malop===h.malop)),'Khóa ngoài maLop phải trỏ tới lớp có thật')
 Object.assign(db,data);return data[t]
}
lab('informatics','sql','SQL · Liên kết bảng',el=>{
 let db=sample(),examples=['SELECT * FROM HocSinh','SELECT hoTen, tenLop, diem FROM HocSinh h JOIN Lop l ON h.maLop = l.maLop WHERE diem >= 8 ORDER BY diem DESC','SELECT COUNT(*) FROM HocSinh WHERE maLop = 1',"INSERT INTO HocSinh VALUES (4, 'Mai', 2, 8.5)",'UPDATE HocSinh SET diem = 10 WHERE maHS = 1','DELETE FROM Lop WHERE maLop = 1']
 function table(a){return !a.length?'0 dòng':'<div class="scroll"><table><tr>'+Object.keys(a[0]).map(k=>'<th>'+esc(k)+'</th>').join('')+'</tr>'+a.map(r=>'<tr>'+Object.values(r).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table></div>'}
 el.innerHTML='<p>HocSinh.maHS là khóa chính. Nhiều học sinh có thể dùng cùng khóa ngoài maLop trỏ đến một dòng Lop. Thử xóa lớp 1 để xem ràng buộc.</p><div id="tables" class="grid"></div><h3>Truy vấn trên dữ liệu tạm</h3><p>Tập con SQL · một lệnh, một JOIN bằng nhau, một điều kiện WHERE, ORDER BY một cột và COUNT(*). Thay đổi được xóa khi rời phòng.</p><select aria-label="Lệnh mẫu" id="examples">'+opt(examples)+'</select><textarea aria-label="SQL" id="sql"></textarea><div class="row"><button id="execute" class="primary">Chạy SQL</button><button id="fresh">Khôi phục mẫu</button></div><div id="response" role="status"></div>'
 function show(){$('tables').innerHTML='<div><b>HocSinh</b>'+table(db.hocsinh)+'</div><div><b>Lop</b>'+table(db.lop)+'</div>'}
 $('examples').onchange=()=>{$('sql').value=$('examples').value};$('examples').onchange()
 $('fresh').onclick=()=>{db=sample();show();$('response').textContent='Đã khôi phục.'}
 $('execute').onclick=()=>{try{$('response').innerHTML='<h3>Kết quả</h3>'+table(query(db,$('sql').value));show()}catch(e){$('response').textContent=e.message}}
 show()
})
lab('informatics','hardware','Bên trong máy tính',el=>{
 const data={'SSD':'Lưu chương trình và tệp khi tắt máy. Khi mở ứng dụng, hệ điều hành nạp dữ liệu cần dùng vào RAM.','RAM':'Vùng làm việc tạm. CPU truy cập lệnh và dữ liệu đang dùng ở đây qua hệ thống bộ nhớ. Mất điện sẽ mất nội dung RAM thông thường.','CPU':'Đọc, giải mã rồi thực hiện lệnh. CPU điều phối tác vụ và chuyển công việc đồ họa cho GPU.','GPU':'Xử lí nhiều phép tính song song và dựng khung hình. GPU có thể tích hợp trong bộ xử lí hoặc nằm trên card riêng.','Màn hình':'Nhận tín hiệu hình ảnh và hiển thị các điểm ảnh. Đây là thiết bị ra.'}
 el.innerHTML='<p>Chọn từng khối để lần theo quá trình mở một ứng dụng đồ họa.</p><div class="row">'+Object.keys(data).map(x=>'<button>'+x+'</button>').join(' → ')+'</div><div class="rule"></div>';el.querySelectorAll('button').forEach(b=>b.onclick=()=>el.querySelector('.rule').textContent=data[b.textContent]);el.querySelector('button').click()
})
if(typeof module!=='undefined')module.exports={query,sample}
})()