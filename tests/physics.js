const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const scripts=['src/data/physics.js','src/labs/physics.js']
const labs=new Map()
let lessons,qs
const context={register:(id,L,Q)=>{lessons=L;qs=Q},lab:(s,id,n,run)=>labs.set(id,run)}
for(let file of scripts) vm.runInNewContext(fs.readFileSync(file,'utf8'),context)
assert.equal(lessons.length,15)
assert.equal(qs.length,70)
assert.equal(labs.size,9)
assert.deepEqual([1,2,3,4].map(x=>qs.filter(q=>q.level===x).length),[20,20,20,10])
for(let l of lessons){
 assert(labs.has(l.lab))
 assert(qs.some(q=>q.lesson===l.id))
}
for(let q of qs){
 assert(q.hint&&q.solution&&q.answer,q.id)
 if(q.options)assert.equal(q.options.filter(a=>a===q.answer).length,1)
}
for(let [i,expected] of [[21,(9-3)/2],[25,Math.sqrt(8/.02)],[34,4/.01],[42,Math.hypot(6,32/4)],[44,3*6],[46,.1*20**2*.04**2*500],[47,12/Math.sqrt(8+1)],[48,6/.5*3.6],[49,Math.sqrt(80/.2)*3],[50,(.55-.15)/.08],[52,16*Math.PI/(4*Math.PI*2**2)],[53,3/(.2e-3*7.5)],[54,3e8/6e14*1e9],[56,(.009/6)*.0008/2*1e9],[57,24/(2*.9/3)],[58,105*4/7],[60,500*(.86-.18)],[62,3*2*8],[66,15/1.5]]){
 let q=qs[i-1]
 assert(Math.abs(Number(q.answer.split('|')[0].replace(',','.'))-expected)<1e-7,q.id+' '+q.q)
}
console.log('Physics · 15 lessons, 70 questions, 20 numerical checks, 9 labs.')
async function browser(){
 const {chromium}=require('playwright')
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
 const p=await b.newPage({viewport:{width:320,height:680}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.setContent('<div id="out"></div><script>window.modules={};function lab(s,id,n,f){modules[id]=f}</script>')
 await p.addStyleTag({path:'src/style.css'})
 await p.addScriptTag({path:scripts[1]})
 const results=await p.evaluate(async()=>{
 const data={}
 for(let [id,f] of Object.entries(modules)){
 let el=document.getElementById('out'),clean=f(el)
 const check=()=>{if(/NaN|undefined|Infinity/.test(el.innerHTML)||document.body.scrollWidth>320)throw Error(id+' '+document.body.scrollWidth)}
 check()
 for(const x of el.querySelectorAll('[data-k]')){
 for(const v of x.tagName==='SELECT'?[1,0]:[x.min,x.max]){x.value=v;x.dispatchEvent(new Event('input'));check()}
 }
 el.querySelector('[data-reset]').click()
 data[id]=el.querySelector('.rule').innerText
 el.querySelector('[data-next]')?.click()
 el.querySelector('[data-play]')?.click()
 await new Promise(r=>setTimeout(r,90))
 check()
 clean()
 }
 return data
 })
 assert.deepEqual(errors,[])
 for(let [key,v] of Object.entries({motion:'0,03553 J',res:'0,98 Hz',wave:'λ = 2 m',interference:'3,544 cm',young:'1,2 mm',standing:'2,5 Hz',spectrum:'Ánh sáng nhìn thấy',scope:'500 Hz',air:'340 m/s'})){
 assert(results[key].includes(v),key)
 }
 console.log('9 labs passed at 320 px')
 }finally{await b.close()}
}
if(process.argv.includes('--browser'))browser().catch(e=>{console.error(e);process.exitCode=1})
