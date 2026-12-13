(()=>{
// SQL Sandbox v2: 4 simulated datasets, CREATE TABLE, PRIMARY/FOREIGN KEY, JOIN, WHERE (AND/OR), GROUP BY & aggregates (extension)
const PRESETS={
 student:{
  label:'Quản lí học sinh',
  schema:{
   lop:{pk:'malop',cols:[['malop','int'],['tenlop','text']],fks:[]},
   hocsinh:{pk:'mahs',cols:[['mahs','int'],['hoten','text'],['malop','int'],['diem','num']],fks:[{col:'malop',ref:'lop',refCol:'malop'}]}
  },
  data:{
   lop:[{malop:1,tenlop:'11A'},{malop:2,tenlop:'11B'}],
   hocsinh:[{mahs:1,hoten:'An',malop:1,diem:8},{mahs:2,hoten:'Bình',malop:2,diem:9},{mahs:3,hoten:'Chi',malop:1,diem:7}]
  },
  examples:[
   'SELECT * FROM HocSinh',
   'SELECT hoTen, tenLop, diem FROM HocSinh h JOIN Lop l ON h.maLop = l.maLop WHERE diem >= 8 ORDER BY diem DESC',
   'SELECT COUNT(*) FROM HocSinh WHERE maLop = 1',
   'SELECT maLop, COUNT(*), AVG(diem), MAX(diem) FROM HocSinh GROUP BY maLop',
   "INSERT INTO HocSinh VALUES (4, 'Mai', 2, 8.5)",
   'UPDATE HocSinh SET diem = 10 WHERE maHS = 1',
   'DELETE FROM Lop WHERE maLop = 1',
   'CREATE TABLE CauLacBo (maCLB INT PRIMARY KEY, tenCLB TEXT, truongNhom INT REFERENCES HocSinh(maHS))'
  ]
 },
 library:{
  label:'Quản lí thư viện',
  schema:{
   docgia:{pk:'madg',cols:[['madg','int'],['tendg','text'],['lop','text']],fks:[]},
   sach:{pk:'masach',cols:[['masach','int'],['tensach','text'],['theloai','text'],['gia','num']],fks:[]},
   muontra:{pk:'mamuon',cols:[['mamuon','int'],['madg','int'],['masach','int'],['songay','int']],fks:[{col:'madg',ref:'docgia',refCol:'madg'},{col:'masach',ref:'sach',refCol:'masach'}]}
  },
  data:{
   docgia:[{madg:1,tendg:'Huy',lop:'11A1'},{madg:2,tendg:'Lan',lop:'11A2'},{madg:3,tendg:'Minh',lop:'11A1'}],
   sach:[{masach:101,tensach:'Giải tích 11',theloai:'Toán',gia:45},{masach:102,tensach:'Cơ sở dữ liệu',theloai:'Tin học',gia:60},{masach:103,tensach:'Hóa hữu cơ',theloai:'Hóa học',gia:50}],
   muontra:[{mamuon:1,madg:1,masach:101,songay:7},{mamuon:2,madg:2,masach:102,songay:14},{mamuon:3,madg:1,masach:103,songay:5}]
  },
  examples:[
   'SELECT d.tenDG, s.tenSach, m.soNgay FROM MuonTra m JOIN DocGia d ON m.maDG = d.maDG JOIN Sach s ON m.maSach = s.maSach ORDER BY m.soNgay DESC',
   'SELECT theLoai, COUNT(*), AVG(gia) FROM Sach GROUP BY theLoai',
   'INSERT INTO MuonTra VALUES (4, 3, 102, 10)',
   'DELETE FROM DocGia WHERE maDG = 1'
  ]
 },
 music:{
  label:'Quản lí âm nhạc',
  schema:{
   nhacsi:{pk:'mans',cols:[['mans','int'],['tenns','text']],fks:[]},
   bannhac:{pk:'mabn',cols:[['mabn','int'],['tenbn','text'],['mans','int'],['nam','int']],fks:[{col:'mans',ref:'nhacsi',refCol:'mans'}]}
  },
  data:{
   nhacsi:[{mans:1,tenns:'Tác giả A'},{mans:2,tenns:'Tác giả B'}],
   bannhac:[{mabn:1,tenbn:'Mùa thu',mans:1,nam:1998},{mabn:2,tenbn:'Sóng biển',mans:2,nam:2005},{mabn:3,tenbn:'Khúc hát trẻ',mans:1,nam:2012}]
  },
  examples:[
   'SELECT b.tenBN, n.tenNS, b.nam FROM BanNhac b JOIN NhacSi n ON b.maNS = n.maNS WHERE b.nam >= 2000 ORDER BY b.nam ASC',
   'SELECT maNS, COUNT(*), MIN(nam), MAX(nam) FROM BanNhac GROUP BY maNS',
   "INSERT INTO BanNhac VALUES (4, 'Bình minh', 2, 2020)",
   'UPDATE BanNhac SET nam = 2001 WHERE maBN = 1'
  ]
 },
 product:{
  label:'Quản lí sản phẩm',
  schema:{
   danhmuc:{pk:'madm',cols:[['madm','int'],['tendm','text']],fks:[]},
   sanpham:{pk:'masp',cols:[['masp','int'],['tensp','text'],['madm','int'],['gia','num'],['tonkho','int']],fks:[{col:'madm',ref:'danhmuc',refCol:'madm'}]}
  },
  data:{
   danhmuc:[{madm:1,tendm:'Văn phòng phẩm'},{madm:2,tendm:'Thiết bị học tập'}],
   sanpham:[{masp:1,tensp:'Vở kẻ ngang',madm:1,gia:12,tonkho:50},{masp:2,tensp:'Bút bi xanh',madm:1,gia:5,tonkho:120},{masp:3,tensp:'Máy tính khoa học',madm:2,gia:450,tonkho:15}]
  },
  examples:[
   'SELECT s.tenSP, d.tenDM, s.gia, s.tonKho FROM SanPham s JOIN DanhMuc d ON s.maDM = d.maDM ORDER BY s.gia DESC',
   'SELECT maDM, COUNT(*), SUM(tonKho), AVG(gia) FROM SanPham GROUP BY maDM',
   'UPDATE SanPham SET tonKho = 40 WHERE maSP = 1',
   'DELETE FROM DanhMuc WHERE maDM = 1'
  ]
 }
}

const schemaStore=new WeakMap()
function getSchema(db){
 if(schemaStore.has(db))return schemaStore.get(db)
 // Infer preset schema for plain objects (ensuring 100% compatibility with HK1 sample())
 const sc={}
 if(db.lop&&db.hocsinh)Object.assign(sc,structuredClone(PRESETS.student.schema))
 else{
  for(const k of Object.keys(db)){
   const first=db[k]?.[0]||{}
   const cols=Object.keys(first).map(c=>[c,typeof first[c]==='number'?'num':'text'])
   sc[k]={pk:cols[0]?.[0]||null,cols,fks:[]}
  }
 }
 schemaStore.set(db,sc);return sc
}

function sample(preset='student'){
 const p=PRESETS[preset]||PRESETS.student
 const d=structuredClone(p.data)
 schemaStore.set(d,structuredClone(p.schema))
 return d
}

function query(db,sql){
 const origSchema=getSchema(db)
 const data=structuredClone(db),schema=structuredClone(origSchema)
 const rawTokens=sql.trim().replace(/;$/,'').match(/'(?:''|[^'])*'|[a-zA-Z_][\w.]*|-?\d+(?:\.\d+)?|>=|<=|<>|!=|\S/g)||[]
 const a=rawTokens.map(x=>x.startsWith("'")?x:x.toLowerCase())
 function need(ok,msg){if(!ok)throw Error(msg)}
 function take(x){if(a[0]===x){a.shift();return true}return false}
 function must(x){need(take(x),'Cần '+x.toUpperCase())}
 function tableName(){const t=a.shift();need(Object.hasOwn(schema,t),'Không tìm thấy bảng '+t+' (các bảng hiện có: '+Object.keys(schema).join(', ')+')');return t}
 function literal(){const x=a.shift();need(x!==undefined,'Thiếu giá trị');if(/^'.*'$/s.test(x))return x.slice(1,-1).replaceAll("''","'");need(Number.isFinite(Number(x)),'Dùng số hoặc văn bản trong dấu nháy đơn');return Number(x)}
 function list(f){const r=[f()];while(take(','))r.push(f());return r}
 function cmp(l,o,r){need(['=','!=','<>','<','>','<=','>='].includes(o),'Thiếu phép so sánh');return {'=':l===r,'!=':l!==r,'<>':l!==r,'<':l<r,'>':l>r,'<=':l<=r,'>=':l>=r}[o]}
 function end(){need(!a.length,'Cú pháp chưa hỗ trợ tại '+a[0]+'. Mỗi lần chỉ chạy một lệnh.')}

 let tables={},keys=[]
 function addTable(t){
  const stop=['inner','join','where','order','group','on','set','values']
  const alias=take('as')?a.shift():(a[0]&&/^[a-z]/.test(a[0])&&!stop.includes(a[0])?a.shift():t)
  need(/^[a-z]\w*$/.test(alias)&&!Object.hasOwn(tables,alias),'Bí danh không hợp lệ: '+alias)
  tables[alias]=t
  const tcols=schema[t].cols.map(c=>c[0])
  keys.push(...tcols.map(c=>alias+'.'+c))
  return data[t].map(r=>Object.fromEntries(tcols.map(c=>[alias+'.'+c,r[c]])))
 }
 function field(k){
  const m=keys.filter(c=>c===k||c.endsWith('.'+k))
  need(m.length===1,'Cột thiếu hoặc chưa rõ bảng · '+k)
  return m[0]
 }
 function parseWhere(simple=false){
  if(!take('where'))return ()=>true
  function clause(){
   const k0=field(a.shift()),o=a.shift(),v=literal()
   const k=simple?k0.split('.')[1]:k0
   return r=>cmp(r[k],o,v)
  }
  const terms=[clause()],ops=[]
  while(a[0]==='and'||a[0]==='or'){ops.push(a.shift());terms.push(clause())}
  return r=>{let acc=terms[0](r);for(let i=0;i<ops.length;i++)acc=ops[i]==='and'?(acc&&terms[i+1](r)):(acc||terms[i+1](r));return acc}
 }

 // 1. CREATE TABLE
 if(take('create')){
  must('table')
  const t=a.shift()
  need(/^[a-z_]\w*$/.test(t),'Tên bảng không hợp lệ')
  need(!Object.hasOwn(schema,t),'Bảng '+t+' đã tồn tại')
  must('(')
  const cols=[],fks=[];let pk=null
  while(!take(')')){
   if(take('primary')){must('key');must('(');pk=a.shift();must(')')}
   else if(take('foreign')){
    must('key');must('(');const col=a.shift();must(')');must('references')
    const ref=tableName();must('(');const refCol=a.shift();must(')')
    fks.push({col,ref,refCol})
   }else{
    const col=a.shift();need(/^[a-z_]\w*$/.test(col),'Tên cột không hợp lệ')
    const rawType=a.shift()||'text'
    const type=/int/.test(rawType)?'int':/(real|num|dec|float|double)/.test(rawType)?'num':'text'
    cols.push([col,type])
    if(take('primary')){must('key');pk=col}
    if(take('references')){const ref=tableName();must('(');const refCol=a.shift();must(')');fks.push({col,ref,refCol})}
   }
   take(',')
  }
  end()
  need(cols.length>0,'Bảng phải có ít nhất một cột')
  for(const fk of fks){
   need(cols.some(c=>c[0]===fk.col),'Cột khóa ngoài không tồn tại: '+fk.col)
   need(schema[fk.ref].cols.some(c=>c[0]===fk.refCol),'Cột tham chiếu không tồn tại: '+fk.ref+'.'+fk.refCol)
  }
  schema[t]={pk:pk||cols[0][0],cols,fks};data[t]=[]
  Object.assign(db,data);schemaStore.set(db,schema)
  return [{thong_bao:'Đã tạo bảng '+t+' ('+cols.map(c=>c[0]).join(', ')+')'}]
 }

 // 2. SELECT (with multi-JOIN, WHERE AND/OR, GROUP BY, aggregates COUNT/SUM/AVG/MIN/MAX, ORDER BY)
 if(take('select')){
  const selItems=[]
  let star=false
  if(take('*'))star=true
  else{
   const parseItem=()=>{
    if(['count','sum','avg','min','max'].includes(a[0])&&a[1]==='('){
     const fn=a.shift();must('(');const arg=a.shift();must(')')
     const alias=take('as')?a.shift():fn+'('+arg+')'
     return {agg:fn,arg,label:alias}
    }
    const col=a.shift(),alias=take('as')?a.shift():null
    return {col,label:alias}
   }
   selItems.push(...list(parseItem))
  }
  must('from')
  let rows=addTable(tableName())
  while(a[0]==='inner'||a[0]==='join'){
   if(take('inner'))must('join');else must('join')
   const right=addTable(tableName());must('on')
   const x=field(a.shift());must('=');const y=field(a.shift())
   rows=rows.flatMap(i=>right.map(j=>({...i,...j}))).filter(v=>v[x]===v[y])
  }
  rows=rows.filter(parseWhere(false))
  let groupCol=null
  if(take('group')){must('by');groupCol=field(a.shift())}
  let orderSpec=null
  if(take('order')){must('by');const k=a.shift(),dir=take('desc')?-1:1;if(dir===1)take('asc');orderSpec={k,dir}}
  end()

  const hasAgg=selItems.some(x=>x.agg)
  if(groupCol||hasAgg){
   const groups=new Map()
   if(groupCol){for(const r of rows){const gv=r[groupCol];if(!groups.has(gv))groups.set(gv,[]);groups.get(gv).push(r)}}
   else groups.set('__all__',rows)
   const calcAgg=(fn,arg,grp)=>{
    if(fn==='count')return arg==='*'?grp.length:grp.filter(r=>r[field(arg)]!==undefined&&r[field(arg)]!==null).length
    const f=field(arg),nums=grp.map(r=>r[f]).filter(v=>typeof v==='number')
    if(!nums.length)return 0
    if(fn==='sum')return +nums.reduce((s,v)=>s+v,0).toFixed(4)
    if(fn==='avg')return +(nums.reduce((s,v)=>s+v,0)/nums.length).toFixed(4)
    if(fn==='min')return Math.min(...nums)
    if(fn==='max')return Math.max(...nums)
   }
   let res=[...groups.entries()].map(([,grp])=>{
    const obj={}
    for(const it of selItems){
     if(it.agg)obj[it.label]=calcAgg(it.agg,it.arg,grp)
     else{const f=field(it.col);obj[it.label||f]=grp[0]?.[f]}
    }
    return obj
   })
   if(orderSpec){
    const k=Object.hasOwn(res[0]||{},orderSpec.k)?orderSpec.k:Object.keys(res[0]||{}).find(x=>x.endsWith('.'+orderSpec.k)||x===orderSpec.k)
    if(k)res.sort((x,y)=>orderSpec.dir*(x[k]<y[k]?-1:x[k]>y[k]?1:0))
   }
   return res
  }
  if(orderSpec){
   const ok=field(orderSpec.k)
   rows.sort((x,y)=>orderSpec.dir*(x[ok]<y[ok]?-1:x[ok]>y[ok]?1:0))
  }
  const fields=star?keys:selItems.map(it=>({f:field(it.col),lbl:it.label||field(it.col)}))
  return rows.map(v=>star?Object.fromEntries(keys.map(k=>[k,v[k]])):Object.fromEntries(fields.map(({f,lbl})=>[lbl,v[f]])))
 }

 // 3. INSERT / UPDATE / DELETE
 const op=a.shift()
 need(['update','insert','delete'].includes(op),'Chọn SELECT, INSERT, UPDATE, DELETE hoặc CREATE TABLE')
 if(op==='insert')must('into')
 if(op==='delete')must('from')
 const t=tableName(),tSchema=schema[t]
 let fields=tSchema.cols.map(c=>c[0]);keys=fields.map(c=>t+'.'+c)
 if(op==='insert'){
  if(take('(')){fields=list(()=>field(a.shift()).split('.')[1]);must(')')}
  must('values');must('(');const vals=list(literal);must(')')
  need(vals.length===fields.length,'Sai số giá trị cần chèn')
  data[t].push(Object.fromEntries(fields.map((c,i)=>[c,vals[i]])))
 }else if(op==='update'){
  must('set')
  const assigns=list(()=>{const col=field(a.shift()).split('.')[1];must('=');return [col,literal()]})
  const f=parseWhere(true)
  data[t].filter(f).forEach(r=>{for(const [c,v] of assigns)r[c]=v})
 }else{
  const f=parseWhere(true)
  data[t]=data[t].filter(r=>!f(r))
 }
 end()

 // Integrity validation across ALL tables in schema
 for(const [tbl,sc] of Object.entries(schema)){
  const rows=data[tbl]||[]
  if(sc.pk){
   need(new Set(rows.map(r=>r[sc.pk])).size===rows.length,'Vi phạm khóa chính: trùng giá trị '+tbl+'.'+sc.pk)
  }
  for(const r of rows){
   for(const [col,type] of sc.cols){
    const val=r[col]
    if(tbl==='hocsinh'&&col==='diem')need(typeof val==='number'&&val>=0&&val<=10,'Điểm học sinh phải là số từ 0 đến 10')
    else if(type==='int')need(Number.isInteger(val),'Sai kiểu hoặc thiếu số nguyên tại '+tbl+'.'+col)
    else if(type==='num')need(typeof val==='number'&&Number.isFinite(val),'Sai kiểu số tại '+tbl+'.'+col)
    else need(typeof val==='string','Sai kiểu chuỗi tại '+tbl+'.'+col)
   }
  }
  for(const fk of sc.fks){
   const refRows=data[fk.ref]||[]
   need(rows.every(r=>refRows.some(p=>p[fk.refCol]===r[fk.col])),'Vi phạm khóa ngoài: '+tbl+'.'+fk.col+' phải trỏ tới giá trị tồn tại trong '+fk.ref+'.'+fk.refCol)
  }
 }
 Object.assign(db,data);schemaStore.set(db,schema)
 return data[t]
}

lab('informatics','sql','SQL Sandbox v2 · 4 bộ dữ liệu & Khóa ngoài',el=>{
 let preset='student',db=sample(preset),prevSnap=null
 function renderTable(a){return !a||!a.length?'<p class="muted">0 dòng</p>':'<div class="scroll"><table><tr>'+Object.keys(a[0]).map(k=>'<th>'+esc(k)+'</th>').join('')+'</tr>'+a.map(r=>'<tr>'+Object.values(r).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table></div>'}
 function renderSchemaDiagram(){
  const sc=getSchema(db),rels=[]
  for(const [t,info] of Object.entries(sc))for(const fk of info.fks)rels.push(t+'.'+fk.col+' (FK) → '+fk.ref+'.'+fk.refCol+' (PK)')
  return '<div class="rule"><b>Sơ đồ cấu trúc & Quan hệ bảng ('+PRESETS[preset].label+'):</b>\n'+
   Object.entries(sc).map(([t,info])=>'• <b>'+t+'</b> ('+info.cols.map(([c,ty])=>c+(c===info.pk?' [PK]':'')+':'+ty).join(', ')+')').join('\n')+
   (rels.length?'\n<b>Liên kết khóa ngoài:</b> '+rels.join(' · '):'')+'</div>'
 }
 el.innerHTML='<p class="muted">Tập con SQL mô phỏng học tập (không phải hệ quản trị CSDL đầy đủ). Hỗ trợ: <b>SELECT, FROM, WHERE (AND/OR), ORDER BY, INSERT, UPDATE, DELETE, JOIN / INNER JOIN, CREATE TABLE (PRIMARY KEY, FOREIGN KEY)</b> và phần mở rộng ôn tập <b>GROUP BY + COUNT(*), SUM, AVG, MIN, MAX</b>. Mọi dữ liệu đều là dữ liệu giả lập.</p>'+
  '<div class="row"><label>Bộ dữ liệu mẫu <select id="sql-preset">'+Object.entries(PRESETS).map(([k,v])=>'<option value="'+k+'">'+v.label+'</option>').join('')+'</select></label>'+
  '<label style="flex:1;min-width:220px">Lệnh mẫu <select id="examples"></select></label></div>'+
  '<div id="schema-box"></div><div id="tables" class="grid"></div>'+
  '<h3>Thực thi truy vấn</h3><textarea aria-label="SQL" id="sql"></textarea>'+
  '<div class="row"><button id="execute" class="primary">Chạy SQL</button><button id="fresh">Khôi phục dữ liệu mẫu</button></div>'+
  '<div id="response" role="status"></div><div id="diff-box"></div>'
 function showTables(){
  $('schema-box').innerHTML=renderSchemaDiagram()
  $('tables').innerHTML=Object.entries(db).map(([k,rows])=>'<div><b>'+esc(k)+'</b> ('+rows.length+' dòng)'+renderTable(rows)+'</div>').join('')
 }
 function loadPreset(){
  preset=$('sql-preset').value;db=sample(preset);prevSnap=null
  $('examples').innerHTML=opt(PRESETS[preset].examples)
  $('sql').value=PRESETS[preset].examples[0]
  $('response').innerHTML='';$('diff-box').innerHTML=''
  showTables()
 }
 $('sql-preset').onchange=loadPreset
 $('examples').onchange=()=>{$('sql').value=$('examples').value}
 $('fresh').onclick=()=>{db=sample(preset);prevSnap=null;showTables();$('response').textContent='Đã khôi phục dữ liệu mẫu.';$('diff-box').innerHTML=''}
 $('execute').onclick=()=>{
  const sql=$('sql').value,before=structuredClone(db)
  try{
   const res=query(db,sql)
   $('response').innerHTML='<h3>Kết quả truy vấn ('+res.length+' dòng)</h3>'+renderTable(res)
   const isMut=/^\s*(insert|update|delete|create)\b/i.test(sql)
   if(isMut){
    $('diff-box').innerHTML='<details open><summary>Đối chiếu trạng thái Trước / Sau cập nhật</summary><div class="grid"><div><b>Trước cập nhật</b>'+Object.entries(before).map(([k,v])=>'<p>'+esc(k)+': '+v.length+' dòng</p>'+renderTable(v)).join('')+'</div><div><b>Sau cập nhật</b>'+Object.entries(db).map(([k,v])=>'<p>'+esc(k)+': '+v.length+' dòng</p>'+renderTable(v)).join('')+'</div></div></details>'
   }else $('diff-box').innerHTML=''
   showTables()
  }catch(e){
   $('response').innerHTML='<div class="tip"><b>Lỗi thực thi / Ràng buộc dữ liệu:</b> '+esc(e.message)+'</div>'
   $('diff-box').innerHTML=''
  }
 }
 loadPreset()
},0)

lab('informatics','hardware','Bên trong máy tính',el=>{
 const data={'SSD':'Lưu chương trình và tệp khi tắt máy. Khi mở ứng dụng, hệ điều hành nạp dữ liệu cần dùng vào RAM.','RAM':'Vùng làm việc tạm. CPU truy cập lệnh và dữ liệu đang dùng ở đây qua hệ thống bộ nhớ. Mất điện sẽ mất nội dung RAM thông thường.','CPU':'Đọc, giải mã rồi thực hiện lệnh. CPU điều phối tác vụ và chuyển công việc đồ họa cho GPU.','GPU':'Xử lí nhiều phép tính song song và dựng khung hình. GPU có thể tích hợp trong bộ xử lí hoặc nằm trên card riêng.','Màn hình':'Nhận tín hiệu hình ảnh và hiển thị các điểm ảnh. Đây là thiết bị ra.'}
 el.innerHTML='<p>Chọn từng khối để lần theo quá trình mở một ứng dụng đồ họa.</p><div class="row">'+Object.keys(data).map(x=>'<button>'+x+'</button>').join(' → ')+'</div><div class="rule"></div>';el.querySelectorAll('button').forEach(b=>b.onclick=()=>el.querySelector('.rule').textContent=data[b.textContent]);el.querySelector('button').click()
},1)

if(typeof module!=='undefined')module.exports={query,sample,PRESETS}
})()
