const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
global.lab=()=>{}
const trace=require('../src/labs/informatics.js'),{sample,query}=require('../src/labs/sql.js')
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
 let d=run('Floyd-Warshall',a,dir).D[0];assert.deepEqual(run('Dijkstra',a,dir).d,d);assert.deepEqual(run('Bellman-Ford',a,dir).d,d)}
 assert.equal(run('Prim',a).cost,run('Kruskal',a).cost)
}
let db=sample()
assert.equal(query(db,'SELECT COUNT(*) FROM HocSinh WHERE maLop = 1')[0]['count(*)'],2)
assert.equal(query(db,'SELECT hoTen, tenLop FROM HocSinh h JOIN Lop l ON h.maLop = l.maLop ORDER BY diem DESC')[0]['h.hoten'],'Bình')
assert.throws(()=>query(db,'DELETE FROM Lop WHERE maLop=1'));assert.equal(db.lop.length,2)
query(db,"INSERT INTO HocSinh VALUES (4,'Lan',1,9)");query(db,'UPDATE HocSinh SET diem=6 WHERE maHS=4');assert.equal(db.hocsinh[3].diem,6)
assert.throws(()=>query(db,'UPDATE HocSinh SET maLop=5'));assert.throws(()=>query(db,'DELETE FROM HocSinh; DELETE FROM Lop'))
query(db,'DELETE FROM HocSinh WHERE maHS=4');assert.equal(db.hocsinh.length,3)
console.log('Graph & SQL OK')
let ctx=vm.createContext({console}),load=f=>vm.runInContext(fs.readFileSync('src/'+f+'.js','utf8'),ctx)
load('core');load('quiz')
for(let dir of ['data','labs'])for(let file of fs.readdirSync('src/'+dir))if(file.endsWith('.js'))load(dir+'/'+file.slice(0,-3))
let {lessons,questions,labs,ids,grade,selectQs}=vm.runInContext('({lessons,questions,labs,ids,grade,selectQs})',ctx)
for(let a of [questions,lessons,labs])assert.equal(new Set(a.map(x=>x.key)).size,a.length)
let lines=['# Ma trận nội dung','','Trạng thái kiểm tra tự động gồm liên kết bài, dữ liệu lời giải, mã câu và phòng thực hành. Kiểm tra học thuật xem báo cáo từng môn.','','| Môn | Chương | Bài | Ví dụ | Lab | Câu |','|---|---|---|---|---|---|']
for(let s of ids){
 let a=questions.filter(q=>q.s===s),ls=lessons.filter(l=>l.s===s)
 console.log(s,ls.length,a.length,[1,2,3,4].map(i=>a.filter(q=>q.level===i).length),labs.filter(l=>l.s===s).map(l=>l.id))
 assert.equal(a.length,70)
 for(let l of ls){let m=labs.find(x=>x.key===s+'-'+l.lab);if(!m)console.log('Missing lab',l.key,l.lab)
 lines.push('| '+[s,l.chapter,l.title,l.example?'Có':'—',m?.title||'—',a.filter(q=>q.lid===l.key).length].map(v=>String(v).replaceAll('|','/')).join(' | ')+' |')}
 for(let q of a){assert(ls.some(l=>l.key===q.lid)&&q.solution&&q.q&&q.type&&q.level>=1&&q.level<=4,q.key)
 if(q.options?.length)assert.equal(q.options.filter(v=>v===q.answer).length,1,q.key)
 if(q.type!=='Tự luận')assert(grade(q,q.options?.length?q.answer:String(q.answer).split('|')[0]),q.key)}
 let r=selectQs(a,20,[3,3,3,1],true);assert.equal(new Set(r).size,20)
}
fs.writeFileSync('CURRICULUM_MATRIX.md',lines.join('\n'))
console.log('OK',lessons.length,questions.length,labs.length)
