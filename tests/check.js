const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
global.lab=()=>{}
const trace=require('../src/labs/informatics.js'),{sample,query}=require('../src/labs/sql.js')
const math2Calc=require('../src/labs/math2.js'),physics2Calc=require('../src/labs/physics2.js')

// 1. Graph algorithms regression checks
let e=[[0,1,3],[0,2,1],[2,1,1],[1,3,4]],run=(algo,a=e,dir=false)=>trace(4,a,dir,0,3,algo).at(-1)
assert.equal(run('BFS').d[3],2);assert.equal(run('DFS').seen.length,4)
assert.equal(run('DSU').tree.length,3)
assert.throws(()=>run('Prim',e,true));assert.throws(()=>run('Dijkstra',[[0,1,-1]]))
assert.match(run('Bellman-Ford',[[0,1,1],[1,2,-1],[2,1,0]],true).msg,/âm/)
assert.equal(run('Bellman-Ford',[[0,1,1],[3,2,-1],[2,3,0]],true).d[2],Infinity)
assert.equal(run('Bellman-Ford',[[0,1,1],[1,3,-3]],true).d[3],-2)
assert.match(run('Prim',[]).msg,/rời/)
for(let i=0;i<80;i++){
 let a=e.map(([u,v,w],j)=>[u,v,(i*13+j*7)%11]);if(i%2)a.push([0,3,i%9])
 for(let dir of [false,true]){
  let d=run('Floyd-Warshall',a,dir).D[0];assert.deepEqual(run('Dijkstra',a,dir).d,d);assert.deepEqual(run('Bellman-Ford',a,dir).d,d)
 }
 assert.equal(run('Prim',a).cost,run('Kruskal',a).cost)
}

// 2. SQL Sandbox v1 compatibility + v2 unit tests (4 datasets, CREATE TABLE, FK, GROUP BY)
let db=sample()
assert.equal(query(db,'SELECT COUNT(*) FROM HocSinh WHERE maLop = 1')[0]['count(*)'],2)
assert.equal(query(db,'SELECT hoTen, tenLop FROM HocSinh h JOIN Lop l ON h.maLop = l.maLop ORDER BY diem DESC')[0]['h.hoten'],'Bình')
assert.throws(()=>query(db,'DELETE FROM Lop WHERE maLop=1'));assert.equal(db.lop.length,2)
query(db,"INSERT INTO HocSinh VALUES (4,'Lan',1,9)");query(db,'UPDATE HocSinh SET diem=6 WHERE maHS=4');assert.equal(db.hocsinh[3].diem,6)
assert.throws(()=>query(db,'UPDATE HocSinh SET maLop=5'));assert.throws(()=>query(db,'DELETE FROM HocSinh; DELETE FROM Lop'))
query(db,'DELETE FROM HocSinh WHERE maHS=4');assert.equal(db.hocsinh.length,3)
// SQL v2 extensions: GROUP BY + AVG/MAX/SUM + CREATE TABLE + FK across 4 datasets
const grp=query(db,'SELECT maLop, COUNT(*), AVG(diem) FROM HocSinh GROUP BY maLop ORDER BY maLop ASC')
assert.equal(grp.length,2);assert.equal(grp[0]['avg(diem)'],7.5)
query(db,'CREATE TABLE CauLacBo (maCLB INT PRIMARY KEY, tenCLB TEXT, truongNhom INT REFERENCES HocSinh(maHS))')
query(db,"INSERT INTO CauLacBo VALUES (1, 'Tin hoc', 2)")
assert.throws(()=>query(db,"INSERT INTO CauLacBo VALUES (2, 'Toan', 99)"))
const libDb=sample('library')
assert.equal(query(libDb,'SELECT d.tenDG, s.tenSach FROM MuonTra m JOIN DocGia d ON m.maDG = d.maDG JOIN Sach s ON m.maSach = s.maSach').length,3)
assert.throws(()=>query(libDb,'DELETE FROM DocGia WHERE maDG = 1'))
const musDb=sample('music')
assert.equal(query(musDb,'SELECT COUNT(*) FROM BanNhac WHERE nam >= 2000')[0]['count(*)'],2)
const prodDb=sample('product')
assert.equal(query(prodDb,'SELECT SUM(tonKho) FROM SanPham WHERE maDM = 1')[0]['sum(tonkho)'],170)

// 3. Physics Circuit Simulator & Math HK2 unit tests
const ckS=physics2Calc.circuit(12,1,'series',2,3,0,true)
assert(Math.abs(ckS.I-2)<1e-9&&Math.abs(ckS.Un-10)<1e-9,'Series Ohm law')
const ckP=physics2Calc.circuit(9,1,'parallel',4,4,0,true)
assert(Math.abs(ckP.Rn-2)<1e-9&&Math.abs(ckP.I-3)<1e-9&&Math.abs(ckP.Un-6)<1e-9,'Parallel Ohm law')
const ckM=physics2Calc.circuit(18,0,'mixed',4,6,3,true)
assert(Math.abs(ckM.Rn-6)<1e-9&&Math.abs(ckM.I-3)<1e-9&&Math.abs(ckM.I3-2)<1e-9,'Mixed circuit')
const ckO=physics2Calc.circuit(9,1,'series',4,6,0,false)
assert.equal(ckO.I,0);assert.equal(ckO.Un,9)
assert(Math.abs(math2Calc.expSolve(2,8)-3)<1e-9)
assert(Math.abs(math2Calc.growth(100,0.1,2)-121)<1e-9)
assert(Math.abs(math2Calc.probUnion(0.5,0.4,0.15)-0.75)<1e-9)
assert(Math.abs(math2Calc.derivNum(x=>x*x*x,2)-12)<1e-5)
assert.equal(math2Calc.pyramidVol(12,5),20)
console.log('Graph, SQL v2, Circuit & Math2 OK')

// 4. Full Year Curriculum & Migration Verification
let ctx=vm.createContext({console}),load=f=>vm.runInContext(fs.readFileSync('src/'+f+'.js','utf8'),ctx)
load('core');load('quiz')
for(let dir of ['data','labs'])for(let file of fs.readdirSync('src/'+dir).sort())if(file.endsWith('.js'))load(dir+'/'+file.slice(0,-3))
let {lessons,questions,labs,ids,grade,selectQs,migrateDB,semTag,fmt}=vm.runInContext('({lessons,questions,labs,ids,grade,selectQs,migrateDB,semTag,fmt})',ctx)
assert.equal(fmt('a^b + a^(3/4) + a^(f(x))'),'a<sup>b</sup> + a<sup><span class="frac"><span class="num">3</span><span class="den">4</span></span></sup> + a<sup>f(x)</sup>')
assert.equal(fmt('log_(1/2)(x) + U_MN + AUTO_INCREMENT + ten_csdl'),'log<sub><span class="frac"><span class="num">1</span><span class="den">2</span></span></sub>(x) + U<sub>MN</sub> + AUTO_INCREMENT + ten_csdl')
assert(fmt('I = ℰ / (R_N + r)').includes('<span class="frac"><span class="num">ℰ</span><span class="den">R<sub>N</sub> + r</span></span>'))
assert.equal(fmt('10 m/s và 200 V/m và Đúng/sai'),'10 m/s và 200 V/m và Đúng/sai')

// Verify v1 -> v2 localStorage migration preserves all old data
const v1={done:{'math-b1':true},star:{'physics-p1':true},mist:{'math-q1':{fixed:false,why:'Nhầm dấu'}},history:[{id:123}],stats:{'math-q1':{n:2,v:1}},tier:2}
const migrated=migrateDB(v1)
assert.equal(migrated.ver,2);assert.equal(migrated.sem,0)
assert.equal(migrated.done['math-b1'],true);assert.equal(migrated.star['physics-p1'],true)
assert.equal(migrated.mist['math-q1'].why,'Nhầm dấu');assert.equal(migrated.stats['math-q1'].n,2);assert.equal(migrated.history.length,1)

for(let a of [questions,lessons,labs])assert.equal(new Set(a.map(x=>x.key)).size,a.length)
let lines=['# Ma trận nội dung STUDYLAB 11 v2.0 (Cả năm)','','Trạng thái kiểm tra tự động gồm phân kì (HK1 / HK2 / Bổ sung), liên kết bài, dữ liệu lời giải, mã câu và phòng thực hành.','','| Môn | Học kì | Chương | Bài | Ví dụ | Lab | Câu |','|---|---|---|---|---|---|---|']
for(let s of ids){
 let a=questions.filter(q=>q.s===s),a1=a.filter(q=>q.sem!==2),a2=a.filter(q=>q.sem===2),ls=lessons.filter(l=>l.s===s)
 console.log(s,'lessons:',ls.length,'HK1:',a1.length,'HK2:',a2.length,'total:',a.length,'HK2-levels:',[1,2,3,4].map(i=>a2.filter(q=>q.level===i).length))
 assert.equal(a1.length,70,'HK1 regression count for '+s)
 assert.equal(a2.length,70,'HK2 count for '+s)
 assert.equal(a.length,140,'Full-year count for '+s)
 for(let l of ls){
  let m=labs.find(x=>x.key===s+'-'+l.lab);assert(m,'Missing lab '+l.key+' -> '+l.lab)
  lines.push('| '+[s,semTag(l.sem),l.chapter,l.title,l.example?'Có':'—',m?.title||'—',a.filter(q=>q.lid===l.key).length].map(v=>String(v).replaceAll('|','/')).join(' | ')+' |')
 }
 for(let q of a){
  assert(ls.some(l=>l.key===q.lid)&&q.solution&&q.q&&q.type&&q.level>=1&&q.level<=4,q.key)
  if(q.options?.length)assert.equal(q.options.filter(v=>v===q.answer).length,1,q.key)
  if(q.type!=='Tự luận')assert(grade(q,q.options?.length?q.answer:String(q.answer).split('|')[0]),q.key)
 }
 let r=selectQs(a2,20,[3,3,3,1],true);assert.equal(new Set(r).size,20)
}
fs.writeFileSync('CURRICULUM_MATRIX.md',lines.join('\n'))
console.log('OK',lessons.length,'lessons,',questions.length,'questions,',labs.length,'labs')
