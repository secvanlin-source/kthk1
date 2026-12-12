const {chromium}=require('playwright'), assert=require('node:assert/strict')
;(async()=>{
let b=await chromium.launch({channel:'chrome',headless:true})
try{
let p=await b.newPage({offline:true,viewport:{width:360,height:800}}),errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('dist/index.html')).href)
let count=await p.evaluate(()=>{
let modes=0,nodes=0
for(let lab of labs.filter(x=>x.s==='biology')){
 let el=document.getElementById('page');lab.run(el)
 const get=k=>el.querySelector('[data-bio-'+k+']')
 for(let i=0;i<get('modes').children.length;i++){
 get('modes').children[i].click();modes++
 for(let j=0;j<get('flow').children.length;j++){
 get('flow').children[j].click();nodes++
 if(!get('detail').innerText.includes((j+1)+'/')||/undefined|NaN/.test(el.innerHTML))throw Error(lab.key+' '+i+' '+j)
 }
 get('prev').click();get('next').click()
 }
 get('reset').click()
}
return {modes,nodes}
})
assert.deepEqual(errors,[]);console.log(count)
}finally{await b.close()}
})()
