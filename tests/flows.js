const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('node:url').pathToFileURL(require('node:path').resolve('dist/index.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage({offline:true,viewport:{width:900,height:960}})
let errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('dialog',d=>d.accept())
p.setDefaultTimeout(4000)
// Test localStorage v1 -> v2 migration
await p.goto(url+'#home')
await p.evaluate(()=>{localStorage.study11=JSON.stringify({done:{'math-b1':true},mist:{'math-q1':{fixed:false}},stats:{'math-q1':{n:1,v:0}}})})
await p.reload()
assert.equal(await p.evaluate(()=>db.ver===2&&db.done['math-b1']===true&&db.stats['math-q1'].n===1),true)
// Test 5 exam modes scope purity
await p.goto(url+'#exam/math')
for(const mode of ['mid1','end1','mid2','end2','year']){
 await p.selectOption('#scope',mode)
 await p.waitForTimeout(40)
 assert.match(await p.innerText('#available'),/câu phù hợp/)
}
await p.selectOption('#scope','end1')
await p.fill('#qty','1')
await p.selectOption('#kind',{label:'Tự luận'})
await p.click('#start')
await p.fill('textarea','Lời giải tự kiểm tra')
await p.getByText('Đánh dấu',{exact:true}).click()
await p.evaluate(()=>{db.session.end=Date.now()+300;save()})
await p.waitForSelector('text=Kết quả bài làm')
assert.equal(await p.evaluate(()=>db.history.length),1)
assert.equal(await p.evaluate(()=>score(db.history[0])),'Tự chấm')
await p.locator('summary').first().click()
await p.fill('input[type=number]','2');await p.keyboard.press('Tab')
await p.reload()
assert.equal(await p.evaluate(()=>Object.values(db.history[0].self)[0]),'2')
await p.goto(url+'#practice/math')
await p.selectOption('#source',{label:'Đã lưu'});assert.match(await p.innerText('#available'),/^1 /)
await p.goto(url+'#book/math');await p.waitForSelector('#entries .panel');await p.locator('#entries button').first().click();await p.check('#saved');assert.equal(await p.locator('#entries .panel').count(),1)
for(let s of ['math','physics','chemistry','english','biology','informatics']){
 await p.goto(url+'#book/'+s);await p.waitForTimeout(90)
 await p.goto(url+'#practice/'+s);await p.waitForSelector('#qty');await p.fill('#qty','1');await p.selectOption('#kind',{label:'Trắc nghiệm'});await p.click('#start');await p.waitForSelector('.answer')
 let correct=await p.evaluate(()=>{let q=Q(db.session.keys[0]);return q.options.indexOf(q.answer)})
 await p.locator('.answer').nth(correct).click();await p.getByText('Nộp bài',{exact:true}).last().click();await p.waitForSelector('text=Kết quả bài làm')
 assert.equal(await p.evaluate(()=>score(db.history[0])),'10.00/10')
}
await p.goto(url+'#lab/english-u7');await p.waitForSelector('#mount button')
await p.getByText('Lật thẻ',{exact:true}).click()
await p.goto(url+'#lab/informatics-graph');await p.waitForSelector('#algo')
for(let i=0;i<8;i++){await p.selectOption('#algo',{index:i});await p.click('#next');await p.click('#back')}
await p.goto(url+'#home');await p.click('#menu');await p.locator('aside a[href="#progress"]').click();await p.waitForSelector('text=Lịch sử làm bài')
assert.deepEqual(errors,[]);console.log('Migration, 5 exam modes, expiry, essay, bookmark, 6 subjects, flashcards, graph controls, menu OK')
}finally{await b.close()}
})()
