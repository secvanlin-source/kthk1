const {strict:assert}=require('node:assert')
const path=require('node:path')
const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
 const page=await browser.newPage({viewport:{width:340,height:740}})
 page.setDefaultTimeout(4000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(require('node:url').pathToFileURL(path.resolve('src/index.html')).href)
 for(const file of ['data/english.js','labs/english.js']) await page.addScriptTag({path:path.resolve('src',file)})
 const check=await page.evaluate(()=>[lessons.length,questions.length,labs.length,new Set(questions.map(q=>q.key)).size,...levels.map((x,i)=>questions.filter(q=>q.level===i+1).length),questions.every(q=>q.solution&&q.hint&&q.answer&&L(q.lid)&&(!q.options||q.options.includes(q.answer))),lessons.flatMap(l=>l.words).length])
 assert.deepEqual(check,[6,70,6,70,20,20,20,10,true,60])
 const click=k=>page.locator('[data-en="'+k+'"]').click()
 for(let i=0;i<6;i++){
 await page.evaluate(i=>{document.body.innerHTML='<div id="mount"></div>';labs[i].run(document.getElementById('mount'))},i)
 await click('flip');await click('next');await click('prev');await click('save');await click('word')
 await click('tab3');assert.equal(await page.locator('[data-note]').count(),i+1)
 await click('tab1');await click('listen');await click('stop')
 await page.locator('form input').fill(['Thursday','call','pavements','10','notebooks','east'][i])
 await page.locator('form button').click()
 assert.match(await page.locator('#en-feedback').innerText(),/Chính xác/)
 await click('tab2');await page.locator('#en-draft').fill('An example')
 await click('tab0');await click('tab2');assert.equal(await page.locator('#en-draft').inputValue(),'An example')
 assert.ok(await page.evaluate(()=>document.body.scrollWidth<=340))
 }
 assert.deepEqual(errors,[])
 console.log('English lessons, bank and lab checks passed.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
