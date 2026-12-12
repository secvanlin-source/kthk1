;(()=>{
// Transcript, listening check, correction, speaking prompt, model, writing task and model
const activities=[
['I used to play badminton on Mondays. Since September, the sports hall has only been free on Thursdays, so we meet then. On Tuesdays, I walk home with my cousin.','When does the group play badminton now?','Thursdays|Thursday|on Thursday|on Thursdays','Mondays là lịch cũ, Tuesdays là ngày đi bộ. Since September báo hiệu lịch hiện tại, then thay cho Thursdays.','What routine has changed for you this year?','I started walking home in August. Since then, I have spent more time talking to my friends. I enjoy the walk because we can share stories from our day.','Viết thư ngắn kể một thói quen mới cho bạn.','Hi Alex,\nLast month, I joined the school badminton club. I have met several new friends since my first session. We usually play together after class on Thursdays. Would you like to come along next week?\nMinh'],
['Dad said I could stay at the library until six. I have to call him before I leave, but I do not have to take the bus. My sister has offered me a lift.','What must the speaker do before leaving? Complete “I have to ___ him.”','call','Have to đánh dấu yêu cầu gọi điện. Đi xe buýt là lựa chọn vì người nói dùng do not have to.','Which family rule would you change, and why?','I think we should put our phones away during dinner. We all have different schedules, so dinner is a good time to listen to each other.','Viết lời nhắn đề nghị thay đổi một quy tắc trong gia đình.','Hi Mum,\nI know I have to finish my homework before going out. Could I study at the library on Fridays instead of at home? I can work with my classmates there. I will call you before I leave.'],
['The city tested two ideas. New lamps made the street look brighter. However, residents chose wider pavements as their favourite improvement because walking felt safer. A cycle path is still being planned.','What did residents prefer? Complete “wider ___”.','pavements','Chú ý however. Đèn sáng là thay đổi thứ nhất. Favourite improvement đề cập vỉa hè rộng hơn. Đường xe đạp vẫn đang được lên kế hoạch.','How could your hometown become more liveable?','I would add trees near bus stops. The pavement feels hot at midday, and I think people would enjoy waiting in the shade.','Viết đoạn mô tả một thay đổi trong đô thị và nêu tác động.','Our town is building a bus station near the market. The design looks simple, but the roof offers shade and the entrance is wide enough for wheelchairs. I believe these features will make public transport more convenient.'],
['Our guests from Malaysia will arrive at nine. The sports event is at eleven. Before that, we plan to start the language workshop at ten, one hour after our guests arrive.','What time does the language workshop start?','ten|10|10:00|ten o’clock|ten o\'clock|10 am','Nine là giờ đón khách. Eleven là giờ chơi thể thao. Workshop diễn ra sau giờ đón khách một tiếng, tức 10 giờ.','What activity would you suggest for an exchange programme?','I suggest making a bilingual map of the school. Working in pairs would give visitors a chance to practise useful phrases and meet local students.','Viết đề xuất giao lưu và nêu hai lợi ích.','We suggest organising an online reading circle with a partner school in Malaysia. Each group could choose a short story and prepare three questions. Discussing the stories would help us practise English. We could also learn how our peers see everyday life.'],
['Our class first suggested planting trees. Then we found that the school had no space for a garden. We decided to reduce waste by collecting used paper and making notebooks.','What did the class make from used paper?','notebooks|notebook','First suggested nêu ý tưởng ban đầu. Sau decided mới là kế hoạch được chọn, và making notebooks cho biết sản phẩm.','What can a class do to reduce waste?','We could set up a shelf for used books. By sharing textbooks, students would save money and reduce the demand for new copies.','Viết báo cáo ngắn về một sáng kiến môi trường có dùng cụm phân từ.','Concerned about waste, our class started a book exchange in March. We collected books and sorted them by subject. Working together, we found a new reader for every book. Next term, we hope to involve more classes.'],
['The museum opens at eight, but our group will arrive at nine. The guide will meet us at the east gate, not at the main entrance. We will record folk songs after lunch.','Complete the meeting point. The ___ gate.','east','Sau meet us at là địa điểm east gate. Not at the main entrance loại trừ lối vào chính.','Which local tradition would you like to preserve?','I would like to preserve the songs my grandparents sing. With their permission, I could record the songs and write down the stories behind them.','Viết lời giới thiệu di sản địa phương cho khách tham quan.','Welcome to our village. To discover our weaving tradition, start at the community hall. The first person to greet you there will be a local artist. Please ask for permission before taking pictures and leave the tools where you found them.']
]
activities.forEach(([script,q,answer,why,speak,model,task,sample],i)=>{
 const id='u'+(i+1)
 lab('english',id,'Flashcards · Unit '+(i+1),el=>{
 const l=lessons.find(x=>x.s==='english'&&x.id===id)
 const book=db.enBook??={},notes=db.enNotes??={},draft=db.enDraft??={}
 let pos=0,flip=false,tab=0,rate=0.9
 const audio=window.speechSynthesis
 const find=k=>el.querySelector('#en-'+k)
 const b=(key,label,active=false)=>'<button type="button" data-en="'+key+'" class="'+(active?'primary':'')+'">'+label+'</button>'
 const disclosure=(name,value)=>'<details><summary>'+name+'</summary><p class="copy" lang="en">'+esc(value)+'</p></details>'
 function say(t){
   const status=find('status')
   if(!audio||!window.SpeechSynthesisUtterance){status.textContent='Máy chưa hỗ trợ giọng đọc. Xem IPA hoặc bản chép lời.';return}
   audio.cancel()
   const voices=audio.getVoices().filter(v=>/^en[-_]/i.test(v.lang)&&v.localService)
   const v=voices.find(v=>v.lang==='en-GB')||voices[0]
   if(!v){status.textContent='Chưa thấy giọng tiếng Anh cục bộ. Thử lại sau khi tải giọng trên máy, hoặc xem IPA và bản chép lời.';return}
   const utterance=new SpeechSynthesisUtterance(t)
   utterance.voice=v;utterance.lang=v.lang;utterance.rate=rate
   status.textContent='Đang đọc · '+v.name
   utterance.onend=()=>status.textContent='Đã đọc xong.'
   utterance.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))status.textContent='Không phát được. Dùng phiên âm hoặc mở bản chép lời.'}
   audio.speak(utterance)
 }
 function renderLab(){
   const [w,ipa,p,vi,col,fam,ex]=l.words[pos]
   const saved=lessons.filter(x=>x.s==='english').flatMap(x=>x.words).filter(a=>book[a[0]])
   let content=''
   if(tab===0)content='<div class="rule" style="text-align:center"><small>Thẻ '+(pos+1)+' / '+l.words.length+' · '+(flip?'Nghĩa':'Từ')+'</small><div lang="en" style="font:600 clamp(24px,4vw,44px) Georgia;margin:16px 0">'+esc(flip?vi:w)+'</div><div>/'+ipa+'/ · '+p+'</div>'+(flip?'<p lang="en">'+ex+'</p><strong>'+col+'</strong><br>Từ liên quan · '+fam:'<p class="muted">Thử nhớ nghĩa và đặt một câu trước khi lật.</p>')+'<div class="row" style="justify-content:center">'+b('word','Nghe từ')+b('example','Nghe câu')+b('flip',flip?'Xem từ':'Lật thẻ',true)+'</div></div><div class="row spread">'+b('prev','← Trước')+b('save',book[w]?'Bỏ khỏi sổ':'Lưu vào sổ')+b('next','Sau →')+'</div><h3>'+l.phon+'</h3>'+l.guide
   if(tab===1)content='<h3>Nghe lấy thông tin</h3><p lang="en">'+q+'</p><div class="row">'+b('listen','Nghe đoạn thoại',true)+b('stop','Dừng')+'</div><form style="margin:16px 0" class="row"><input aria-label="Đáp án nghe" placeholder="Điền đáp án" required><button>Kiểm tra</button></form><div role="status" id="en-feedback"></div>'+disclosure('Bản chép lời · dùng khi máy thiếu giọng đọc',script)+'<details><summary>Đáp án và giải thích</summary><p>'+esc(answer.split('|')[0])+' · '+why+'</p></details>'
   if(tab===2)content='<h3 lang="en">'+speak+'</h3><p>Nói khoảng 30–45 giây, lần lượt nêu ý chính, lí do và một ví dụ của bản thân.</p>'+b('prompt','Nghe câu hỏi')+disclosure('Gợi ý trả lời',model)+b('model','Nghe gợi ý')+'<h3>'+task+'</h3><textarea aria-label="Bài viết tiếng Anh" lang="en" id="en-draft">'+esc(draft[id])+'</textarea><div id="en-count" class="muted"></div>'+disclosure('Bài viết tham khảo',sample)+'<h3>Tự đánh giá</h3>'+['Trả lời đúng yêu cầu và có ví dụ cụ thể.','Dùng đúng cấu trúc của Unit.','Các ý có liên kết và dễ theo dõi.','Đã đọc lại để sửa phát âm hoặc chính tả.'].map(x=>'<label class="line"><input type="checkbox"> '+x+'</label>').join('')
   if(tab===3)content='<h3>Sổ cá nhân · '+saved.length+' từ trên 6 Unit</h3>'+(saved.map(([word,ph,part,meaning,c,f,e],j)=>'<div class="line"><div class="row"><strong>'+word+'</strong> /'+ph+'/ · '+meaning+b('read'+j,'Nghe')+b('del'+j,'Bỏ lưu')+'</div><p lang="en">'+e+'</p><input style="width:100%" aria-label="Ghi chú cho '+word+'" data-note="'+word+'" placeholder="Ghi chú hoặc câu của bạn" value="'+esc(notes[word])+'"></div>').join('')||'<p>Lật thẻ ở mục Thẻ từ và chọn Lưu vào sổ để xem lại từ tại đây.</p>')
   el.innerHTML='<small>'+l.chapter+'</small><div class="row" style="margin:12px 0">'+['Thẻ từ','Nghe và điền','Nói và viết','Sổ từ'].map((x,j)=>b('tab'+j,x,j===tab)).join('')+'</div><div class="row"><label>Tốc độ đọc <select id="en-speed">'+[0.6,0.75,0.9,1,1.2].map(x=>'<option value="'+x+'" '+(x===rate?'selected':'')+'>'+x+'×</option>').join('')+'</select></label><span class="muted" role="status" id="en-status">Dùng giọng tiếng Anh cài trên máy.</span></div>'+content
   find('speed').onchange=e=>rate=+e.target.value
   if(tab===1)el.querySelector('form').onsubmit=e=>{e.preventDefault();const a=e.target.querySelector('input').value.trim().toLowerCase().replace(/[.!?]$/,'');find('feedback').textContent=answer.toLowerCase().split('|').includes(a)?'Chính xác. '+why:'Chưa khớp đáp án mẫu. Nghe lại hoặc mở lời giải để đối chiếu.'}
   if(tab===2){const box=find('draft'),count=()=>find('count').textContent=(box.value.match(/\S+/g)||[]).length+' từ · Bản nháp lưu cục bộ nếu trình duyệt cho phép.';count();box.oninput=()=>{draft[id]=box.value;save();count()}}
   el.querySelectorAll('[data-note]').forEach(input=>input.oninput=()=>{notes[input.dataset.note]=input.value;save()})
   el.querySelectorAll('[data-en]').forEach(button=>button.onclick=()=>{
     const k=button.dataset.en,t={word:w,example:ex,listen:script,prompt:speak,model}[k]
     if(t)return say(t)
     if(k.startsWith('read'))return say(saved[+k.slice(4)][0])
     audio?.cancel()
     if(k==='stop'){find('status').textContent='Đã dừng.';return}
     if(k==='prev'||k==='next'){pos=(pos+(k==='next'?1:-1)+l.words.length)%l.words.length;flip=false}
     if(k==='flip')flip=!flip
     if(k==='save'){book[w]=!book[w];save()}
     if(k.startsWith('del')){delete book[saved[+k.slice(3)][0]];save()}
     if(k.startsWith('tab'))tab=+k.slice(3)
     renderLab();el.querySelector('[data-en="'+k+'"]')?.focus({preventScroll:true})
   })
 }
 renderLab()
 return ()=>audio?.cancel()
 })
})
})()
