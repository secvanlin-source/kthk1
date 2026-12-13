const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('node:url').pathToFileURL(require('node:path').resolve('dist/index.html')).href
;(async()=>{
let browser=await chromium.launch({channel:'chrome',headless:true})
try{
let p=await browser.newPage({viewport:{width:1366,height:860},offline:true}),errs=[]
p.on('pageerror',e=>{errs.push(e.message+e.stack);console.log('ERROR',e.message)})
p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})
p.on('dialog',d=>d.accept())
let go=async h=>{await p.goto(url+'#'+h);await p.waitForTimeout(85)}
let shot=async n=>{await p.screenshot({path:'shots/'+n+'.png',fullPage:true})}
p.setDefaultTimeout(3500)
await go('home');await shot('home')
await p.click('[data-sem="2"]');await p.waitForTimeout(60);await shot('home-hk2')
await p.click('[data-sem="0"]');await p.waitForTimeout(60)
await go('algo');await shot('algo-hub')
await go('lab/informatics-graph');await shot('graph');await p.click('#next');await p.selectOption('#algo','Floyd-Warshall');await p.click('#add');await p.click('#remove')
await go('lab/informatics-sql');await p.selectOption('#examples',{index:1});await p.click('#execute');assert.match(await p.innerText('#response'),/Bình/)
await go('exam/math');await p.selectOption('#scope','end2');await p.fill('#qty','3');await p.selectOption('#kind',{label:'Trắc nghiệm'});await p.click('#start');await p.waitForSelector('.answer');await p.locator('.answer').first().click();await shot('exam');await p.reload();await p.waitForSelector('.answer');assert.equal(await p.locator('input:checked').count(),1)
await p.getByText('Nộp bài',{exact:true}).last().click();await p.waitForSelector('text=Kết quả bài làm');await shot('result')
await go('practice/math');await p.selectOption('#kind',{label:'Trắc nghiệm'});await p.click('#start');await p.waitForSelector('.answer');await shot('practice')
let wrong=await p.evaluate(()=>{let q=Q(db.session.keys[0]);return q.options.findIndex(x=>x!==q.answer)})
await p.locator('.answer').nth(wrong).click();await p.getByText('Kiểm tra & xem lời giải').click();await p.getByText('Nộp bài',{exact:true}).last().click();await p.waitForSelector('text=Kết quả bài làm');await go('errors');await p.waitForSelector('text=Làm lại')
await go('study/math');await p.fill('#search','dao ham');assert((await p.locator('#page a').count())>0)
let data=await p.evaluate(()=>({ls:lessons.map(x=>[x.s,x.key,x.sem]),labs:labs.map(x=>x.key)}))
let seen=new Set()
for(let [s,k,sem] of data.ls){await go('lesson/'+k);if(!seen.has(s+'-'+sem)){await shot('lesson-'+s+(sem===2?'-hk2':''));seen.add(s+'-'+sem)}}
await p.getByText('Đánh dấu đã học',{exact:true}).click();await p.reload();await p.waitForSelector('text=Đã học xong')
for(let size of [1366,390]){
 await p.setViewportSize({width:size,height:850})
 if(size===390){await go('home');await shot('mobile');await p.getByText('Nền tối',{exact:true}).click();await shot('dark');await p.getByText('Nền sáng',{exact:true}).click()}
 for(let h of [...data.labs.map(k=>'lab/'+k),'algo','study','progress','quick','book','map','practice','exam','home',...data.ls.slice(0,1).map(a=>'lesson/'+a[1])]){
  await go(h)
  if(size===1366&&h.startsWith('lab/'))await shot(h.slice(4))
  if(await p.evaluate(()=>document.body.scrollWidth>innerWidth+2))errs.push('Overflow '+size+' '+h)
 }
}
console.log('UI',data.ls.length,'lessons',data.labs.length,'labs',errs.length,'errors');console.log(errs.slice(0,8));assert(!errs.length)
}finally{await browser.close()}
})()
