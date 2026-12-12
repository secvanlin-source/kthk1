// Run from project root with Node. Pass --ui to exercise all models in Chrome via Playwright.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const labs={},ctx={register:(s,l,q)=>Object.assign(ctx,{s,l,q}),lab:(s,id,t,fn)=>labs[id]=fn}
vm.runInNewContext(fs.readFileSync('src/data/chemistry.js','utf8'),ctx)
vm.runInNewContext(fs.readFileSync('src/labs/chemistry.js','utf8'),ctx)
const {s,l,q}=ctx
assert.equal(s,'chemistry')
assert.equal(l.length,13)
assert.equal(Object.keys(labs).length,7)
assert.equal(new Set(q.map(v=>v.id)).size,70)
assert.deepEqual([1,2,3,4].map(i=>q.filter(v=>v.level===i).length),[20,20,20,10])
for(const a of l)assert(labs[a.lab],a.id)
for(const a of q){
 assert(l.find(z=>z.id===a.lesson))
 assert(a.hint&&a.answer&&a.solution.length>35,a.q)
 if(a.options){assert.equal(new Set(a.options).size,a.options.length);assert(a.options.includes(a.answer))}
}
const near=(id,val,tol=1e-6)=>assert(Math.abs(Number(q.find(x=>x.id===id).answer.split('|')[0].replace(',','.'))-val)<tol,id)
near('c3-1',.3/(.2*.5))
near('c3-10',28*100/132,.05)
near('c3-14',233*Math.min(.015,.01))
near('c4-1',1-(-2+Math.sqrt(4+32))/8)
near('c4-3',-Math.log10((.04*.04-.06*.01)/.10))
near('c4-5',100*10**(-3.2)/.02,.05)
near('c4-6',(.36-.2)/2)
near('c4-7',.16-.1)
near('c4-8',40-80*.15)
console.log('Chemistry schema, coverage and selected calculations OK')
async function ui(){
 const browser=await require('playwright').chromium.launch({channel:'chrome',headless:true})
 try{
 const page=await browser.newPage({viewport:{width:360,height:800}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.setContent('<html lang="vi"><body><div id="labbox" class="panel"></div></body></html>')
 await page.addStyleTag({path:'src/style.css'})
 await page.addScriptTag({content:'window.reg={};function lab(s,id,t,f){reg[id]=f}'})
 await page.addScriptTag({path:'src/labs/chemistry.js'})
 for(const id of Object.keys(labs)){
 await page.evaluate(k=>{window.clean?.();window.clean=reg[k](document.querySelector('#labbox'))},id)
 const result=page.locator('[data-result]')
 const validate=async()=>{
 const html=await result.innerHTML()
 assert(html.includes('<svg'),id)
 assert(!/NaN|undefined|Infinity/.test(html),id)
 assert(await page.locator('#labbox').evaluate(n=>n.scrollWidth<=n.clientWidth+1),id+' overflow')
 }
 await validate()
 for(const field of await page.locator('form input, form select').all()){
 const vals=await field.evaluate(f=>f.tagName==='SELECT'?Array.from(f.options,v=>v.value):[f.min,f.max])
 for(const val of vals){
 await field.evaluate((f,v)=>{f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}))},val)
 if(id==='sep')await page.locator('[data-param]').fill('100')
 await validate()
 }
 }
 await page.click('[data-reset]')
 if(id==='acid'){
 await page.locator('[name=f0]').fill('25')
 assert((await result.innerText()).includes('7.000'))
 }
 if(id==='eq'){
 await page.locator('[name=f0]').fill('12')
 assert((await result.innerText()).includes('0.667'))
 }
 if(id==='weak')assert((await result.innerText()).includes('3.35'))
 console.log(id,'OK')
 }
 assert.deepEqual(errors,[])
 } finally {await browser.close()}
}
if(process.argv.includes('--ui'))ui().catch(e=>{console.error(e);process.exitCode=1})

