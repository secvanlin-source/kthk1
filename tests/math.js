const fs = require('node:fs'),vm = require('node:vm'),assert = require('node:assert/strict')
const ctx = {lab(){}, register(s,l,q){
 assert.equal(l.length,17)
 assert.deepEqual(Array.from([1,2,3,4],k=>q.filter(r=>r.level===k).length),[20,20,20,10])
 for(const r of q){
  assert(l.some(t=>t.id===r.lesson))
  if(r.options)assert.equal(r.options.filter(o=>o===r.answer).length,1)
 }
}}
vm.runInNewContext(fs.readFileSync('src/data/math.js','utf8'),ctx)
vm.runInNewContext(fs.readFileSync('src/labs/math.js','utf8').replace(/\}\)\(\)\s*$/, 'Object.assign(globalThis,{grouped,cut,solid,mix,normal,prod,diff})})()'),ctx)
const {grouped,cut,solid,mix,normal,prod,diff}=ctx
assert.equal(grouped([2,5,3]).mean,16)
assert.equal(grouped([4,10,8]).quart[1],17)
assert.equal(grouped([2,8,4]).mode,16)
assert.equal(grouped([4,4,4]).mode,null)
assert.equal(cut([solid.A,solid.B,solid.A]).length,0)
assert.equal(cut([solid.A,solid.B,solid.C]).length,4)
assert.equal(cut([solid.S,solid.A,solid.C]).length,3)
let c=0
for(let i=1;i<20;i++)for(let j=1;j<20;j++)for(let k=1;k<20;k++){
 const ps=[mix(solid.S,solid.A,i/20),mix(solid.S,solid.B,j/20),mix(solid.S,solid.C,k/20)]
 const sec=cut(ps)
 const expected=(1/i+1/k-1/j<1/20-1e-8)?5:4
 assert.equal(sec.length,expected)
 for(const t of sec)assert(Math.abs(prod(normal(ps),diff(t,ps[0])))<1e-7)
 c++
}
console.log('Math OK, '+c+' sections')
