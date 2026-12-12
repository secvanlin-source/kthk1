const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process'),assert=require('node:assert/strict')
let L,Q
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/data/informatics.js'),'utf8'),{register:(s,l,q)=>{L=l;Q=q},esc:s=>s})
const gcc=process.env.CXX||(['C:/Program Files/CodeBlocks/MinGW/bin/g++.exe','C:/Program Files (x86)/Themis/GCC/bin/g++.exe'].find(x=>fs.existsSync(x))||'g++')
if(path.isAbsolute(gcc))process.env.PATH=path.dirname(gcc)+path.delimiter+process.env.PATH
let dir=fs.mkdtempSync(path.join(os.tmpdir(),'study11cpp-'))
const cases={
bfs:[['4 4 1 4 1 2 1 3 2 4 3 4','2 1 2 4'],['1 0 1 1','0 1'],['2 0 1 2','NO']],
dfs:[['5 3 1 2 1 3 2 4','2 0 1 1 2 0'],['1 0','1 0']],
dijkstra:[['3 3 1 2 1 2 7 1 3 2 3 2 1','3 1 3 2'],['2 1 1 2 1 2 -2','INVALID'],['2 0 1 2','NO']],
bellman:[['3 3 1 1 2 4 2 3 -6 1 3 1','0 4 -2'],['3 2 1 2 3 -2 3 2 1','0 INF INF'],['3 3 1 1 2 0 2 3 -2 3 2 1','NEGATIVE']],
floyd:[['3 3 1 3 9 1 2 4 2 3 2','0 4 6 INF 0 2 INF INF 0'],['3 2 2 3 -2 3 2 1','NEGATIVE'],['2 2 1 2 1 1 2 7','0 1 INF 0']],
dsu:[['4 5 1 1 2 2 2 3 1 3 4 1 1 3 2 2 4','NO YES']],
prim:[['3 3 1 2 3 1 3 4 2 3 2','5'],['4 4 1 2 1 2 3 2 1 3 3 3 4 6','9'],['1 0','0'],['3 1 1 2 2','NO'],['2 2 1 2 -2 1 2 -1','-2']]
}
cases.kruskal=cases.prim
let count=0
for(const [id,tests] of Object.entries(cases)){
const src=L.find(l=>l.id===id).html.split('<code>')[2].split('</code>')[0]
let file=path.join(dir,id+'.cpp'),exe=path.join(dir,id+'.exe')
fs.writeFileSync(file,src)
cp.execFileSync(gcc,['-std=c++11','-Wall','-Wextra',file,'-o',exe])
for(const [input,output] of tests){
assert.equal(cp.execFileSync(exe,[],{input,encoding:'utf8',timeout:5000}).trim().replace(/\s+/g,' '),output)
count++
}
console.log(id+' passed')
fs.unlinkSync(file);fs.unlinkSync(exe)
}
fs.rmdirSync(dir)
console.log('C++ checks: '+count)
assert.equal(Q.length,70)
for(let q of Q){
assert(L.some(l=>l.id===q.lesson))
if(q.options) assert(q.options.includes(q.answer)&&new Set(q.options).size===q.options.length)
assert(q.hint&&q.solution&&q.answer)
}
console.log('Levels', [1,2,3,4].map(i=>Q.filter(q=>q.level===i).length))

