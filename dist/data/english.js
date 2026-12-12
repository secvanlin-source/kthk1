;(()=>{
const units=[
['A Long and Healthy Life','Quá khứ đơn và hiện tại hoàn thành',
'Minh nghỉ bơi tuần trước hay đã nghỉ bơi được một tuần tính đến giờ? Trước khi chia động từ, hãy tìm xem mốc cuối của câu chuyện nằm ở đâu.',
'Quá khứ đơn kể việc ở một thời gian đã khép lại. Dùng S + V2/ed, phủ định did not + V, câu hỏi Did + S + V? Riêng be dùng was/were.\nHiện tại hoàn thành nhìn từ hiện tại về trải nghiệm, kết quả hoặc khoảng thời gian kéo dài đến nay. Dùng S + have/has + V3, thêm not sau trợ động từ để phủ định, đảo have/has lên trước chủ ngữ để hỏi.',
'Mốc đã kết thúc như last week, in 2020 thường dẫn tới quá khứ đơn. Nếu tính đến nay, dùng since + mốc bắt đầu, for + độ dài, hoặc so far. Kiểm tra xem chủ ngữ có cần has hay không.',
'I joined the club in May. → Gia nhập là sự kiện đã xảy ra. I have been a member since May. → Tư cách thành viên vẫn còn.\nHave you ever run a race? – Yes, I ran one last year. Câu hỏi về trải nghiệm, câu đáp kể lần cụ thể.',
'Sai “I have swum yesterday.” → “I swam yesterday.” Yesterday đã kết thúc. Sai “Did he went?” → “Did he go?” Did đã mang dấu quá khứ.',
'For dùng được với cả hai thì. I lived there for two years ngụ ý đã rời đi. I have lived here for two years cho biết vẫn đang ở đây.',
'V2/ed → thời điểm đã khép lại. Have/has + V3 → liên hệ đến hiện tại.',
'Dạng mạnh và yếu của trợ động từ','Trong “I can swim”, can thường đọc nhẹ /kən/. Khi đáp “Yes, I CAN”, can đứng cuối và mang trọng âm /kæn/. Đọc chậm hai lượt, giữ nguyên âm rõ ở lượt đáp. Tương tự, have trong “I have seen it” có thể đọc nhẹ /həv/ hoặc /əv/. Câu đáp “Yes, I have” thường kết thúc bằng /hæv/.'],
['The Generation Gap','Must, have to và should',
'Một quy định bắt buộc, một lời khuyên và một việc được miễn có thể cùng nói về giờ về nhà. Mức bắt buộc quyết định từ cần chọn.',
'Must + V nêu nghĩa vụ mạnh, thường nhấn vào quan điểm người nói hoặc quy định. Have/has to + V thường chỉ yêu cầu do hoàn cảnh đặt ra. Hai cách này có thể trùng nghĩa. Should + V đưa lời khuyên, nên làm nhưng có quyền chọn.',
'Xác định có quyền lựa chọn không. Cấm → must not. Tùy chọn → do/does not have to. Khuyên tránh → should not. Nghĩa vụ trong quá khứ → had to, tương lai có thể dùng will have to.',
'You must respect her privacy. → Phải tôn trọng riêng tư. You should knock first. → Lời khuyên. You do not have to agree with her. → Bạn có thể bất đồng.',
'Sai “She must to call.” → “She must call.” Sau must là động từ nguyên mẫu không to. “You mustn’t go” cấm đi, khác “You don’t have to go” là không bắt buộc đi.',
'Trong “He must be tired”, must diễn đạt suy đoán rất chắc. Thử thay bằng “Tôi tin chắc rằng…” để phân biệt với nghĩa vụ.',
'must / should + V · have/has/had to + V · mustn’t ≠ don’t have to',
'Dạng rút gọn','I am → I’m /aɪm/, they have → they’ve /ðeɪv/, should not → shouldn’t /ˈʃʊd.ənt/. Với “She’s tired”, ’s = is. Với “She’s left already”, ’s = has.'],
['Cities of the Future','Động từ chỉ trạng thái và động từ nối',
'“The city looks quiet” cho biết thành phố thế nào. “She is looking at a map” cho biết cô ấy đang làm gì. Cùng một động từ nhưng vai trò thay đổi.',
'Động từ trạng thái như know, own, believe, prefer thường dùng thì đơn khi diễn tả nhận thức, sở hữu hoặc sở thích. Động từ nối như be, seem, become, feel, look nối chủ ngữ với phần mô tả chủ ngữ, thường là tính từ hoặc cụm danh từ.',
'Hỏi xem từ phía sau mô tả chủ ngữ hay cách làm việc. Nếu mô tả chủ ngữ, dùng tính từ. Khi mô tả cách thực hiện hành động, thường chọn trạng từ. Muốn dùng tiếp diễn, hãy kiểm tra nghĩa cụ thể của động từ.',
'The bus runs quietly. → Quietly mô tả cách xe chạy. The bus sounds quiet. → Quiet mô tả chiếc xe qua âm thanh.\nI think the plan is useful. → Ý kiến. I am thinking about the plan. → Đang cân nhắc.',
'Sai “I am knowing this street.” → “I know this street.” Sai “The park looks beautifully.” → “The park looks beautiful.”',
'Hai nhóm có thể giao nhau. Seem vừa chỉ trạng thái vừa nối chủ ngữ với tính chất. Become là động từ nối nhưng có thể ở thì tiếp diễn khi mô tả thay đổi đang diễn ra, như “The city is becoming greener.”',
'S + linking verb + adjective · trạng thái thường dùng thì đơn',
'Nối phụ âm cuối với nguyên âm đầu','Trong “turn‿off” và “live‿in”, nối /n/ sang /ɒ/ và /v/ sang /ɪ/. Dựa vào âm thực tế, chẳng hạn “an‿hour” có h câm. Không thêm nguyên âm đệm.'],
['ASEAN and Viet Nam','Danh động từ làm chủ ngữ và tân ngữ',
'“Meeting new people” gọi tên cả hoạt động gặp gỡ. Ta có thể lấy chính hoạt động này làm chủ đề của câu hoặc làm điều mà ai đó thích.',
'Gerund có dạng V-ing và hoạt động như danh từ. Một cụm V-ing làm chủ ngữ thường đi với động từ số ít. Dùng V-ing sau enjoy, avoid, mind, suggest, finish và sau giới từ khi cần nêu hoạt động.',
'Khoanh giới từ hoặc động từ ngay trước chỗ trống. Sau look forward to, to là giới từ nên dùng V-ing. Sau want, plan, hope, to mở đầu động từ nguyên mẫu.',
'Learning languages takes time. → Cả cụm là một hoạt động nên dùng takes. We enjoy sharing stories. → Sharing stories là tân ngữ của enjoy. Thank you for helping us. → Sau for dùng helping.',
'Sai “We suggest to invite them.” → “We suggest inviting them.” Có thể dùng “We suggest that you invite them.”',
'Stop talking là ngừng nói, stop to talk là dừng việc khác để nói chuyện. Hãy xem hoạt động nào kết thúc và mục đích của việc dừng là gì.',
'V-ing + động từ số ít · enjoy / avoid / giới từ + V-ing',
'Lược nguyên âm','Âm /ə/ ở âm tiết không nhấn có thể mất trong lời nói tự nhiên. Family từ ba âm tiết /ˈfæm.əl.i/ có thể thành hai /ˈfæm.li/. Đọc cả hai rồi so số nhịp.'],
['Global Warming','Mệnh đề phân từ hiện tại và quá khứ',
'Người dân trồng cây, còn cây được trồng. Muốn rút gọn câu, hãy kiểm tra chủ ngữ sẽ làm hay chịu tác động của hành động phụ.',
'Cụm V-ing thường mang nghĩa chủ động. Cụm V3/ed thường mang nghĩa bị động hoặc trạng thái kết quả. Khi dùng cụm phân từ đầu câu bổ nghĩa cho chủ ngữ, chủ thể ngầm phải khớp với chủ ngữ mệnh đề chính. Thì được thể hiện qua động từ chính.',
'Khôi phục mệnh đề với because hoặc when. Kiểm tra hai chủ thể. Nếu chủ động, chuyển động từ sang V-ing. Nếu là be + V3 bị động, bỏ chủ ngữ và be, giữ V3. Thêm dấu phẩy sau cụm mở đầu.',
'Because they wanted cleaner air, residents cycled more. → Wanting cleaner air, residents cycled more.\nWhen it is heated, ice melts. → When heated, ice melts. Ice nhận nhiệt nên giữ heated.',
'Sai “Walking to school, the air felt cooler.” Không khí không đi bộ. Sửa “Walking to school, I felt cooler.”',
'“Using less energy saves money.” Cả cụm Using less energy là chủ ngữ. “Using less energy, we saved money.” Cụm đầu bổ nghĩa cho we. Dấu phẩy và vai trò trong câu giúp phân biệt.',
'V-ing, S + V… → S làm · V3/ed, S + V… → S chịu tác động',
'Trọng âm câu và nhịp điệu','Đọc “We NEED to SAVE more ENERGY.” Giữ nhịp ở từ mang thông tin, đọc nhẹ to /tə/. Nhấn WE khi muốn đối lập chúng ta với một nhóm khác.'],
['Preserving Our Heritage','Mệnh đề nguyên mẫu có to',
'Ta có thể trả lời “Đến đây để làm gì?” và “Ai là người đầu tiên đến?” bằng cùng hình thức to + động từ.',
'To + V có thể nêu mục đích, tương đương in order to + V. Sau the first, the last, the only hoặc so sánh nhất + danh từ, cụm to + V có thể bổ nghĩa cho danh từ ấy. Dùng to be + V3 khi danh từ chịu tác động.',
'Hỏi Why? để nhận ra mục đích. Nếu cụm trả lời Which person or thing?, thử khôi phục who hoặc that. Xác định tác nhân trước khi chọn chủ động hoặc bị động.',
'We recorded the song to preserve it. → Ghi âm để giữ bài hát. Mai was the first student to sing it. → Mai là học sinh đầu tiên hát. It was the first song to be recorded. → Bài hát được ghi âm.',
'Sai “We came for to help.” → “We came to help.” Sai “She was the first visitor to entered.” → “She was the first visitor to enter.”',
'Khi người thực hiện mục đích khác chủ ngữ chính, dùng so that + S + can/could + V. We drew a map so that visitors could find the gate. Người vẽ là chúng tôi, người tìm cổng là khách.',
'to + V → mục đích · the first/only + N + to V / to be + V3',
'Ngữ điệu câu kể, mệnh lệnh và danh sách','Câu kể và mệnh lệnh dứt khoát thường xuống giọng ở cuối. The tour starts here ↘. Follow me ↘. Với danh sách khép kín, lên giọng ở mục chưa cuối rồi hạ ở mục cuối. We saw towers ↗, gates ↗ and gardens ↘.']
]
const vocabulary=[
`habit|ˈhæb.ɪt|n|thói quen|form a habit|habitual|I have a habit of reading before bed.
balanced|ˈbæl.ənst|adj|cân đối|a balanced diet|balance|Our school serves balanced meals.
fitness|ˈfɪt.nəs|n|thể lực|physical fitness|fit|Our club promotes fitness through games.
strength|streŋθ|n|sức mạnh|build strength|strong, strengthen|Climbing requires strength and patience.
regularly|ˈreɡ.jə.lə.li|adv|đều đặn|exercise regularly|regular, regularity|We meet regularly after school.
infection|ɪnˈfek.ʃən|n|sự nhiễm trùng|prevent infection|infect, infectious|The class learned how infections spread.
recover|rɪˈkʌv.ər|v|hồi phục|recover from an illness|recovery|It took her a week to recover.
energy|ˈen.ə.dʒi|n|năng lượng|have enough energy|energetic|I had enough energy for the whole match.
active|ˈæk.tɪv|adj|năng động|stay active|activity, actively|My grandparents stay active by gardening.
healthy|ˈhel.θi|adj|lành mạnh, khỏe mạnh|a healthy lifestyle|health, unhealthy|Our class discussed healthy habits.`,
`generation|ˌdʒen.əˈreɪ.ʃən|n|thế hệ|a generation gap|generational|Three generations live in this house.
conflict|ˈkɒn.flɪkt|n|xung đột|resolve a conflict|conflicting|They resolved the conflict over screen time.
privacy|ˈprɪv.ə.si|n|sự riêng tư|respect privacy|private, privately|My brother respects my privacy.
independent|ˌɪn.dɪˈpen.dənt|adj|tự lập|become independent|independence|Living away from home made Linh more independent.
responsibility|rɪˌspɒn.sɪˈbɪl.ə.ti|n|trách nhiệm|take responsibility for|responsible|I take responsibility for feeding our cat.
respect|rɪˈspekt|v|tôn trọng|respect a decision|respectful, respectfully|We respect each other’s opinions.
strict|strɪkt|adj|nghiêm khắc|strict rules|strictly|My parents are strict about bedtime.
argument|ˈɑːɡ.jə.mənt|n|cuộc tranh cãi|have an argument|argue|We had an argument about chores.
behaviour|bɪˈheɪ.vjər|n|hành vi|acceptable behaviour|behave|Children often copy adult behaviour.
permission|pəˈmɪʃ.ən|n|sự cho phép|ask for permission|permit|I asked for permission to use her bike.`,
`urban|ˈɜː.bən|adj|thuộc đô thị|an urban area|urbanisation|Urban parks give people space to relax.
resident|ˈrez.ɪ.dənt|n|cư dân|a local resident|reside, residential|Residents asked for a safer crossing.
sustainable|səˈsteɪ.nə.bəl|adj|bền vững|sustainable development|sustain, sustainability|The city is investing in sustainable transport.
infrastructure|ˈɪn.frəˌstrʌk.tʃər|n|cơ sở hạ tầng|improve infrastructure|infrastructural|The town needs better cycling infrastructure.
efficient|ɪˈfɪʃ.ənt|adj|hiệu quả, ít hao phí|energy-efficient homes|efficiency, efficiently|The new lamps are more efficient.
sensor|ˈsen.sər|n|cảm biến|a motion sensor|sense|A sensor turns the lights on at night.
traffic|ˈtræf.ɪk|n|xe cộ lưu thông|heavy traffic|traffic jam (cụm danh từ)|Heavy traffic delayed our bus.
public transport|ˌpʌb.lɪk ˈtræn.spɔːt|n|giao thông công cộng|use public transport|transportation|Public transport links our village to town.
liveable|ˈlɪv.ə.bəl|adj|đáng sống|a liveable city|live, liveability|More trees make the area more liveable.
pedestrian|pəˈdes.tri.ən|n|người đi bộ|a pedestrian crossing|pedestrianise|The street is open to pedestrians only.`,
`exchange|ɪksˈtʃeɪndʒ|n|sự trao đổi|a cultural exchange|exchange (v)|We joined a cultural exchange in June.
cooperation|kəʊˌɒp.ərˈeɪ.ʃən|n|sự hợp tác|regional cooperation|cooperate, cooperative|The project encourages cooperation between schools.
volunteer|ˌvɒl.ənˈtɪər|n|tình nguyện viên|a local volunteer|voluntary, voluntarily|Volunteers welcomed the students.
region|ˈriː.dʒən|n|khu vực|the whole region|regional|The festival attracts visitors from across the region.
participate|pɑːˈtɪs.ɪ.peɪt|v|tham gia|participate in an event|participation, participant|My class participated in a youth forum.
contribute|kənˈtrɪb.juːt|v|đóng góp|contribute to a project|contribution|Everyone contributed ideas to the plan.
leadership|ˈliː.də.ʃɪp|n|khả năng lãnh đạo|leadership skills|lead, leader|The workshop helped me develop leadership skills.
community|kəˈmjuː.nə.ti|n|cộng đồng|community service|communities (số nhiều)|The students organised a community event.
proposal|prəˈpəʊ.zəl|n|bản đề xuất|submit a proposal|propose|We submitted a proposal for a book fair.
cultural|ˈkʌl.tʃər.əl|adj|thuộc văn hóa|cultural diversity|culture, culturally|The team celebrates cultural diversity.`,
`emission|ɪˈmɪʃ.ən|n|sự phát thải|cut emissions|emit|Cleaner buses can cut emissions.
climate|ˈklaɪ.mət|n|khí hậu|climate change|climatic|The region has a dry climate.
renewable|rɪˈnjuː.ə.bəl|adj|có thể tái tạo|renewable energy|renew, renewal|Wind is a renewable energy source.
deforestation|diːˌfɒr.ɪˈsteɪ.ʃən|n|nạn phá rừng|reduce deforestation|deforest, forest|Deforestation threatens local wildlife.
drought|draʊt|n|hạn hán|a severe drought|drought-resistant|A long drought affected the crops.
flood|flʌd|n|trận lụt|a flash flood|flooding|The flood damaged two roads.
absorb|əbˈzɔːb|v|hấp thụ|absorb carbon dioxide|absorption|Trees absorb carbon dioxide as they grow.
reduce|rɪˈdjuːs|v|giảm|reduce waste|reduction|We reuse bags to reduce waste.
pollution|pəˈluː.ʃən|n|ô nhiễm|air pollution|pollute, pollutant|The team collected data on air pollution.
global warming|ˌɡləʊ.bəl ˈwɔː.mɪŋ|n|sự nóng lên toàn cầu|limit global warming|warm, warming|Our club made a video about global warming.`,
`heritage|ˈher.ɪ.tɪdʒ|n|di sản|cultural heritage|heritage site (cụm danh từ)|Folk music is part of our heritage.
preserve|prɪˈzɜːv|v|gìn giữ|preserve a tradition|preservation|The recordings help preserve a local dialect.
restore|rɪˈstɔːr|v|trùng tu, khôi phục|restore a building|restoration|Experts restored the old wooden gate.
ancient|ˈeɪn.ʃənt|adj|cổ xưa|an ancient town|ancient (n)|An ancient road crosses the valley.
tradition|trəˈdɪʃ.ən|n|truyền thống|keep a tradition alive|traditional, traditionally|We keep this tradition alive through dance.
monument|ˈmɒn.jə.mənt|n|công trình tưởng niệm|a historic monument|monumental|Our guide showed us a stone monument.
craft|krɑːft|n|nghề thủ công|a traditional craft|craftsman, craftsmanship|Weaving is a local craft.
architecture|ˈɑː.kɪ.tek.tʃər|n|kiến trúc|traditional architecture|architect, architectural|Mai studies the architecture of temples.
historic|hɪˈstɒr.ɪk|adj|có ý nghĩa lịch sử|a historic site|history, historical|We visited a historic village.
conservation|ˌkɒn.səˈveɪ.ʃən|n|sự bảo tồn|wildlife conservation|conserve|The park supports wildlife conservation.`
].map(t=>t.split('\n').map(line=>line.split('|')))
const questions=[]
let u=0,n=0
function unit(){u++;n=0}
function add(level,q,choices,hint,solution,type='Trắc nghiệm'){
 const opts=choices.split('~'),answer=opts[0]
 if(opts.length>1)opts.splice((u*7+n*5)%opts.length,0,opts.shift())
 questions.push({id:'u'+u+'q'+(++n),level,lesson:'u'+u,q,options:opts.length>1?opts:undefined,answer,hint,solution,type})
}
unit()
add(1,'We ___ our first race last Sunday.','ran~run~have run~running','Xác định thời gian.','Last Sunday đã khép lại nên chọn ran, quá khứ của run. Run là hiện tại, have run nối tới hiện tại, running thiếu trợ động từ.')
add(1,'Trong “Yes, I can.” khi đáp khẳng định và nhấn can, chọn cách đọc.','/kæn/~/kən/~/kiːn/','Trợ động từ ở cuối lời đáp.','Dạng mạnh giữ /æ/. /kən/ là dạng yếu thường đứng trước động từ chính. /kiːn/ là âm của keen.','Phát âm')
add(1,'Which noun describes the physical power needed to lift a heavy box?','strength~privacy~habit','Tìm danh từ chỉ sức mạnh.','Strength cùng họ với strong. Privacy là sự riêng tư, habit là thói quen.')
add(1,'He has ___ a member since May.','been~was~be','Sau has cần dạng nào của be?','Has + V3 tạo hiện tại hoàn thành, be → was/were → been. Was là quá khứ, be là nguyên mẫu.')
add(2,'I have known Lan ___ we were children.','since~for~during','Phía sau là một mệnh đề chỉ mốc.','Since nối với mệnh đề quá khứ xác định lúc bắt đầu. For cần khoảng thời gian, during cần cụm danh từ.')
add(2,'Which sentence clearly says the routine continues now?','I have walked to school every day since May.~I walked to school for two months in 2020.~I walked to school yesterday.','Tìm điểm cuối của khoảng thời gian.','Have walked ... since May kéo dài đến nay. In 2020 và yesterday chỉ mô tả quá khứ, chưa cho biết hiện tại.')
add(2,'We meet ___ after class. (REGULAR) Viết một từ.','regularly','Bổ nghĩa cho hành động meet.','Cần trạng từ chỉ tần suất. Thêm -ly vào regular thành regularly, nghĩa là đều đặn.','Word formation')
add(2,'Sửa một từ sai trong “Did you slept well last night?” Chỉ ghi từ thay thế.','sleep','Did mang dấu quá khứ.','Sau did dùng dạng nguyên mẫu. Slept là dạng quá khứ, nên câu đúng là Did you sleep well last night?','Tìm lỗi sai')
add(3,'Have you ever tried yoga? — Yes. I ___ it at camp last year.','tried~have tried~try','Chú ý thời gian trong câu trả lời.','Câu hỏi về trải nghiệm dùng hiện tại hoàn thành. Câu trả lời xác định last year nên phải dùng tried. Have tried và try không đi với mốc quá khứ đã kết thúc ở đây.')
add(3,'Sắp xếp thành câu khẳng định, bắt đầu bằng Linh.\nnever / a marathon / Linh / run / has','Linh has never run a marathon','Never đứng sau trợ động từ.','Linh số ít → has. Tiếp theo dùng never + V3 của run, vẫn viết run. Đặt tân ngữ a marathon cuối câu.','Sắp xếp')
add(3,'At first our club met only on Sundays. In October we added a Wednesday session because the Sunday group was too large. Both meetings now follow the same plan.\nWhy did the club change its schedule?','To ease crowding~To replace the Sunday meeting~To offer different activities','Đọc mệnh đề sau because.','Too large chỉ nhóm quá đông. Both meetings cho biết Chủ nhật vẫn còn. Same plan bác bỏ việc đổi hoạt động.','Đọc hiểu')
add(4,'Viết lại bằng hiện tại hoàn thành, giữ nghĩa và dùng since.\nI joined the sports club in 2022 and I am still a member.\nBắt đầu bằng “I have been”.','I have been a member of the sports club since 2022|I have been in the sports club since 2022','Chuyển sự kiện gia nhập thành trạng thái thành viên.','Join là sự kiện ở một thời điểm. Dùng be a member of để chỉ trạng thái kéo dài. V3 của be là been. Since đi với năm 2022. Mẫu “I have been a member of the sports club since 2022.”','Viết lại câu')
unit()
add(1,'You ___ ask before borrowing her laptop. It would be polite, but it is not a rule.','should~must~have to','Phân biệt lời khuyên và bắt buộc.','Should cho lời khuyên. Must và have to đều có thể diễn đạt yêu cầu bắt buộc, trái với not a rule.')
add(1,'What does “they’ve” stand for?','they have~they are~they will','Quan sát phần sau dấu nháy.','’ve là have khi rút gọn. Are viết thành ’re, will thành ’ll.','Phát âm')
add(1,'Two teenagers, their parents and their grandparents belong to how many generations?','Three~Two~Six','Đếm các thế hệ, không đếm người.','Con, bố mẹ, ông bà tạo thành ba thế hệ. Hai chỉ số thiếu niên, sáu có thể là số người chứ không phải số thế hệ.')
add(1,'Mai ___ to be home by nine under the family rules.','has~have~must','Chủ ngữ số ít và có to.','Mai là ngôi ba số ít nên have đổi thành has. Have không hòa hợp. Must đi trực tiếp với be, không thêm to.')
add(2,'Visitors ___ open this door. Entry is forbidden.','must not~do not have to~should','Forbidden có nghĩa là bị cấm.','Must not cấm mở cửa. Do not have to cho phép chọn. Should lại khuyên mở.')
add(2,'The new timetable made it necessary for me to leave early yesterday. I ___ leave early.','had to~have to~must','Nghĩa vụ trong quá khứ.','Yesterday yêu cầu had to để kể một nghĩa vụ trước đây. Have to chỉ hiện tại. Must không dùng để thuật lại nghĩa vụ đã qua trong câu độc lập này.')
add(2,'Her parents trust her because she is ___. (RESPONSIBILITY)','responsible','Sau is cần tính chất của cô ấy.','Responsibility là danh từ. Đổi sang tính từ responsible để nói cô ấy có trách nhiệm. Không dùng trạng từ responsibly sau is ở đây.','Word formation')
add(2,'“You don’t have to come.” Câu này có nghĩa người nghe bị cấm đến.','Sai~Đúng','So sánh quyền lựa chọn.','Don’t have to chỉ việc không cần thiết, người nghe vẫn có thể đến. Cấm đến phải là mustn’t come.','Đúng/sai')
add(3,'Tìm lỗi trong “My brother should respects my privacy.” Ghi dạng đúng của động từ sai.','respect','Động từ theo sau một modal.','Should đã đứng trước động từ nên dùng nguyên mẫu, ngay cả với chủ ngữ ngôi ba. Câu đúng “My brother should respect my privacy.”','Tìm lỗi sai')
add(3,'At first, Dao’s parents set a fixed bedtime. After listening to Dao, they agreed to try a later bedtime on Fridays only.\nWhich conclusion fits?','They reached a compromise.~They removed all rules.~Dao refused to discuss the rule.','So sánh thay đổi và giới hạn Fridays only.','Hai bên thỏa hiệp vì giờ ngủ thay đổi một ngày. Fridays only bác bỏ việc bỏ toàn bộ quy tắc. Listening to Dao cho thấy Dao tham gia thảo luận.','Đọc hiểu')
add(3,'Viết lại bằng do not have to, không viết tắt.\nIt is not necessary for you to share your password.\nYou …','You do not have to share your password','Không cần làm khác với cấm làm.','Đưa you lên làm chủ ngữ, thêm do not have to và giữ share your password. Must not làm thay đổi nghĩa gốc.','Viết lại câu')
add(4,'Your sister is upset. Write 3–4 sentences in English. Give advice, state a prohibition and make clear that sharing details is optional.','Bài mẫu trong lời giải','Dùng ba mức tình thái khác nhau.','Mẫu “You should talk to someone you trust. You must not post private messages online. You do not have to tell me every detail.” Tự chấm mỗi ý đúng 1 điểm, thêm 1 điểm cho câu mạch lạc và đúng ngữ pháp. Must not nói điều bị cấm, do not have to giữ quyền lựa chọn.','Tự luận')
unit()
add(1,'The new park looks ___.','beautiful~beautifully~beauty','Look mô tả công viên.','Động từ nối cần tính từ beautiful. Beautifully mô tả cách hành động. Beauty là danh từ và không phù hợp ở vị trí này.')
add(1,'Which device can detect movement in a room?','A motion sensor~A pedestrian~A resident','Tìm một thiết bị.','Motion sensor là cảm biến chuyển động. Pedestrian và resident đều chỉ người, lần lượt là người đi bộ và cư dân.')
add(1,'Cặp nào nối phụ âm cuối với nguyên âm đầu?','turn off~go home~two cars','Dựa vào âm cuối và âm đầu.','Turn kết thúc bằng /n/, off mở đầu bằng nguyên âm /ɒ/ trong giọng Anh. Go và two đều kết thúc bằng nguyên âm, home và cars mở đầu bằng phụ âm.','Phát âm')
add(2,'I ___ this street very well.','know~am knowing~knows','Động từ nào chỉ nhận thức?','Know là trạng thái nhận thức nên dùng hiện tại đơn. Am knowing không thích hợp với nghĩa này. Knows chỉ dùng cho ngôi ba số ít.')
add(2,'The engineers tested the system ___. (CAREFUL)','carefully','Xác định từ được bổ nghĩa.','Tested là hành động. Cần trạng từ carefully diễn tả cách thử hệ thống. Thêm -ly vào careful tạo hai chữ l liên tiếp.','Word formation')
add(2,'Which sentence describes a process in progress?','The city is becoming greener.~The city owns three parks.~The city seems quiet.','Tìm sự thay đổi dần dần.','Is becoming diễn tả quá trình chuyển đổi. Owns chỉ sở hữu, seems diễn tả ấn tượng về trạng thái hiện tại.')
add(3,'I ___ this route is safe, but I ___ about taking the train right now.','think / am thinking~am thinking / think~am thinking / am thinking','Ý kiến rồi đến hành động cân nhắc.','Think + mệnh đề diễn tả quan điểm nên dùng dạng đơn. Think about là hoạt động cân nhắc đang diễn ra. Hai phương án còn lại đều dùng tiếp diễn sai ở vế đầu.')
add(3,'Our district installed new lamps. Each lamp has a sensor, so it switches on ___ a pedestrian approaches. It switches off again once the street is empty.','when~although~unless','Đèn hoạt động vào lúc nào?','When nối thời điểm người tới với việc bật đèn. Although nêu sự tương phản không có ở đây. Unless đảo điều kiện thành trừ khi có người tới.','Cloze test')
add(3,'Sắp xếp câu bắt đầu bằng The buses.\nquieter / The buses / at night / seem','The buses seem quieter at night','Dùng seem làm động từ nối.','The buses là chủ ngữ số nhiều, dùng seem. Tiếp theo là tính từ so sánh quieter và trạng ngữ at night.','Sắp xếp')
add(3,'The city opened a cycle path in March. By June, more students were cycling to school. The price of bus tickets had also risen in April.\nWhat does this report establish?','Cycling increased after the path opened.~Only the path caused the increase.~Bus tickets became cheaper.','Phân biệt thứ tự thời gian với nguyên nhân.','June sau March nên lượng học sinh đi xe đạp tăng sau khi mở đường. Giá vé cũng tăng, vì vậy chưa thể xác định nguyên nhân duy nhất. Risen trái với cheaper.','Đọc hiểu')
add(4,'Which pair uses both meanings of smell correctly?','The cook is smelling the soup. It smells good.~The cook is smelling the soup. It smells well, meaning tasty.~The cook smells the soup carefully. It is smelling good, meaning tasty.','Người chủ động kiểm tra, món ăn có mùi.','Is smelling chỉ động tác ngửi có chủ ý. Smells good mô tả đặc tính của món ăn. Well ở đây sẽ nói về khả năng ngửi, còn is smelling good không phải cách thông thường để mô tả đặc tính ổn định.','Trắc nghiệm')
add(4,'Describe one improvement to your city in 3 sentences. Include a linking verb, a state verb and an action in progress.','Bài mẫu trong lời giải','Có thể dùng seem, prefer, are building.','Mẫu “Workers are building a new park. The street already seems brighter. I prefer this design to the old one.” Tự chấm 1 điểm cho mỗi cấu trúc đúng và 1 điểm nếu cả ba câu cùng làm rõ một thay đổi.','Tự luận')
unit()
add(1,'We enjoy ___ visitors from ASEAN countries.','welcoming~to welcome~welcome','Xét động từ enjoy.','Enjoy nhận V-ing làm tân ngữ. Bỏ e trước khi thêm -ing vào welcome. Nguyên mẫu có hoặc không có to đều không theo sau enjoy ở đây.')
add(1,'Which phrase means “sự hợp tác trong khu vực”?','regional cooperation~cultural diversity~community service','Tìm từ cùng họ với region.','Regional chỉ phạm vi khu vực, cooperation là hợp tác. Hai cụm kia lần lượt chỉ sự đa dạng văn hóa và hoạt động phục vụ cộng đồng.')
add(1,'Âm nào có thể bị lược khi family chuyển từ /ˈfæm.əl.i/ sang /ˈfæm.li/?','/ə/~/æ/~/m/','So hai chuỗi âm sau /m/.','Âm yếu /ə/ giữa /m/ và /l/ biến mất, giảm một âm tiết. /æ/ giữ trọng âm và /m/ vẫn ở cuối âm tiết đầu.','Phát âm')
add(2,'Sharing ideas with students from other countries ___ our club grow.','helps~help~helping','Tìm toàn bộ chủ ngữ, đừng dừng ở countries.','Sharing ideas… là một hoạt động, dùng helps. Help nhầm countries là chủ ngữ. Helping sẽ làm câu thiếu động từ chia thì.')
add(2,'We look forward to ___ your team.','meeting~meet~met','To ở đây là giới từ hay dấu hiệu nguyên mẫu?','Look forward to có giới từ to, nên dùng meeting. Meet phù hợp sau hope to. Met là quá khứ hoặc phân từ, không đứng ở vị trí này.')
add(2,'All ___ will receive a badge. (PARTICIPATE)','participants','Cần danh từ đếm được chỉ người.','Participate là động từ, participant là người tham gia. All chỉ toàn bộ nhóm nên dùng số nhiều participants. Participation là hoạt động tham gia, không thể nhận thẻ.','Word formation')
add(3,'Điền đúng một giới từ. Our school participated ___ a cultural exchange.','in','Nhớ cụm participate + giới từ.','Participate in + hoạt động nghĩa là tham gia vào. Nếu dùng join thì có thể nối trực tiếp với danh từ chỉ nhóm.','Điền khuyết')
add(3,'Sửa phần “to hold” trong câu “They suggested to hold a regional meeting.” Chỉ ghi phần thay thế bằng một từ.','holding','Suggest chọn dạng động từ nào?','Sau suggest dùng danh động từ holding làm tân ngữ. Nếu muốn nêu rõ chủ thể, dùng suggested that we hold a regional meeting.','Tìm lỗi sai')
add(3,'Our guests wanted to learn about local life. Instead of ___ a long speech, we invited them to cook with us. They later sent us their recipes.','giving~give~gave','Nhìn từ cuối của instead of.','Of là giới từ, sau đó dùng giving. Give là nguyên mẫu và gave là quá khứ, cả hai không thể làm tân ngữ của of.','Cloze test')
add(3,'The youth forum offered a debate and a poster workshop at the same time. Huy chose the workshop because he wanted to improve his design skills. He joined the evening concert later.\nWhich activity did Huy miss?','The debate~The concert~The poster workshop','Xác định hai hoạt động trùng giờ.','Debate diễn ra cùng workshop mà Huy đã chọn. He joined xác nhận Huy vẫn dự hòa nhạc sau đó.','Đọc hiểu')
add(4,'Our group stopped ___ the posters because the printer had broken down. We then stopped by the office ___ for help.','printing / to ask~to print / asking~to print / to ask','Phân biệt ngừng một việc với mục đích ghé qua.','Máy hỏng làm nhóm ngừng in → stopped printing. Nhóm ghé văn phòng để nhờ giúp → to ask. Hai phương án có to print đều biến việc in thành mục đích dừng lại, trái ngữ cảnh.')
add(4,'Viết đề xuất 40–60 từ bằng tiếng Anh cho buổi giao lưu học sinh ASEAN. Nêu mục tiêu, hoạt động và lợi ích. Dùng V-ing ở cả vị trí chủ ngữ lẫn tân ngữ.','Bài mẫu trong lời giải','Mở bằng We suggest… rồi lấy một hoạt động làm chủ ngữ.','We suggest holding a story circle to connect students from different ASEAN countries. Each guest can share a short story about home. Listening to these stories will help us understand different traditions. We can finish by creating a small digital collection together.\nTự chấm 1 điểm cho mỗi tiêu chí gồm nội dung đủ ba ý, suggest + V-ing, V-ing làm chủ ngữ, độ dài và diễn đạt rõ.','Tự luận')
unit()
add(1,'Which source of energy is renewable?','Wind~Coal~Oil','Nguồn nào được bổ sung tự nhiên trong thời gian ngắn?','Wind là gió và được tái tạo tự nhiên. Coal và oil là nhiên liệu hóa thạch hình thành trong thời gian rất dài.')
add(1,'___ by the flood, the bridge was closed.','Damaged~Damaging~Damage','Cầu chịu tác động.','By the flood chỉ tác nhân gây hại. Damaged là V3 bị động, damaging khiến cây cầu thành tác nhân, damage là nguyên mẫu nên không tạo cụm phân từ.')
add(1,'Khi đọc trung tính “We need to save energy”, từ nào thường được đọc nhẹ nhất trong ba lựa chọn?','to~save~energy','Phân biệt từ chức năng với từ mang nội dung.','To mở đầu nguyên mẫu thường đọc /tə/. Save và energy mang ý chính về hành động và đối tượng nên thường được nhấn rõ hơn.','Phát âm')
add(2,'___ more trees, volunteers created shade for the playground.','Planting~Planted~Plant','Ai trực tiếp trồng cây?','Volunteers thực hiện việc trồng nên dùng Planting. Planted sẽ khiến tình nguyện viên là đối tượng được trồng. Plant không tạo mệnh đề phân từ.')
add(2,'The city reported a sharp ___ in emissions. (REDUCE)','reduction','Sau a sharp cần danh từ số ít.','Reduce là động từ, reduction là danh từ. A sharp reduction in emissions nghĩa là mức phát thải giảm mạnh.','Word formation')
add(2,'“Covered in snow, the hills looked white.” Cụm đầu nghĩa là gì?','The hills were covered in snow.~The hills covered the snow.~People covered the hills while looking white.','Xác định chủ thể của covered.','The hills là chủ ngữ nhận tuyết phủ. Hai lựa chọn còn lại đảo vai trò của đồi và tuyết hoặc tự thêm chủ thể people.')
add(3,'Choose the best ending. Walking to school instead of taking the bus, ___.','Mai noticed more trees~the trees looked greener to Mai~the bus passed Mai','Chủ ngữ nào có thể đi bộ?','Mai là người đi bộ, phải đứng ngay sau cụm mở đầu. Nếu dùng the trees hay the bus, các vật này trở thành chủ thể đi bộ, gây lỗi phân từ lơ lửng.')
add(3,'Viết lại câu, bắt đầu bằng “Concerned” và giữ nguyên mệnh đề chính.\nBecause they were concerned about pollution, residents requested more buses.','Concerned about pollution, residents requested more buses|Concerned about pollution residents requested more buses','Bỏ liên từ, chủ ngữ trùng và be.','They chỉ residents. Giữ concerned about pollution, đặt dấu phẩy rồi viết residents requested more buses. Concerned chỉ trạng thái lo ngại.','Viết lại câu')
add(3,'Our old lamps used more electricity than the new ones. ___ to save energy, the school replaced them. As a result, the electricity bill fell.','Hoping~Hoped~Hope','The school đại diện cho người quyết định.','Nhà trường chủ động mong tiết kiệm điện nên dùng Hoping. Hoped không thể diễn đạt chủ động trong cụm phân từ này. Hope là nguyên mẫu, không tạo cụm phân từ.','Cloze test')
add(4,'A school reduced electricity use per pupil by 10%. In the same year, enrolment doubled. Assume the same reporting period.\nWhat happened to total electricity use?','It rose by 80%.~It fell by 10%.~It doubled.','Total = use per pupil × enrolment.','Per pupil là tính trên mỗi học sinh. Mỗi người dùng 0,9 lần trước, số người gấp 2 nên tổng bằng 1,8 lần, tăng 80%. Giảm 10% bỏ qua số người, tăng gấp đôi bỏ qua mức giảm cá nhân.','Đọc hiểu')
add(4,'Correct the dangling participle in “Cycling to school, less fuel was used by Lan.” Write a natural English version and explain your change.','Bài mẫu trong lời giải','Ai đang đạp xe?','Mẫu “Cycling to school, Lan used less fuel. Lan is the cyclist, so she must be the subject of the main clause.” Tự chấm 1 điểm mỗi ý cho Lan làm chủ ngữ, nghĩa gốc được giữ, câu đúng ngữ pháp và giải thích rõ lỗi của chủ ngữ fuel.','Tự luận')
unit()
add(1,'We visited the museum ___ about local history.','to learn~to learned~for learn','Nêu mục đích chuyến đi.','To + V chỉ mục đích nên chọn to learn. Learned là quá khứ. For không đi trực tiếp với động từ nguyên mẫu learn.')
add(1,'Which verb means “bring an old building back to its former condition”?','restore~ignore~replace','Chú ý former condition.','Restore là phục hồi tình trạng trước đây. Ignore là phớt lờ, replace là thay thế nên không đảm bảo phục hồi công trình gốc.')
add(1,'Câu mệnh lệnh dứt khoát “Close the gate.” thường kết thúc thế nào?','Xuống giọng ↘~Lên giọng như câu hỏi xác nhận ↗~Luôn giữ cao độ ngang','Đây là chỉ dẫn đã hoàn tất.','Hạ giọng thường báo hiệu kết thúc chỉ dẫn. Lên giọng có thể làm mềm lời nói hoặc biểu thị ý hỏi, không phải cách mặc định ở đây. Không có quy tắc luôn nói ngang.','Phát âm')
add(2,'Nhi was the first student ___ the inscription.','to read~to reading~read','The first + noun thường đi với dạng nào?','The first student to read rút gọn ý người đầu tiên đọc. To reading sai vì to ở đây mở đầu nguyên mẫu. Read đứng một mình thiếu từ nối hoặc to.')
add(2,'The ___ of folk music takes time. (PRESERVE)','preservation','Cần danh từ chỉ quá trình.','The + danh từ + of. Preservation là sự bảo tồn. Preserve là động từ trong nghĩa đang xét.','Word formation')
add(2,'Chọn đường giọng thường gặp khi liệt kê đủ ba mục “temples, gates and towers”.','↗ ↗ ↘~↘ ↘ ↗~↗ ↗ ↗','Mục cuối báo danh sách đã khép lại.','Hai mục đầu còn nối tiếp nên thường lên giọng. Towers kết thúc danh sách nên xuống giọng. Hai phương án còn lại đều lên ở cuối, dễ gợi ý còn mục khác.','Phát âm')
add(3,'It was the first bridge ___ by the local team.','to be restored~to restore~to be restoring','Tìm người làm và vật được trùng tu.','By the local team cho thấy bridge nhận hành động. To be + V3 là nguyên mẫu bị động. To restore và to be restoring đều đặt cây cầu ở vai chủ động.')
add(3,'Sắp xếp câu bắt đầu bằng We.\nold songs / We / to preserve / recorded / them','We recorded old songs to preserve them','Đặt mục đích sau hành động chính.','We recorded old songs là mệnh đề chính. To preserve them cho biết mục đích, trong đó them thay old songs.','Sắp xếp')
add(3,'Viết lại bằng to + V và giữ nguyên mệnh đề đầu.\nWe raised money because we wanted to repair the roof.','We raised money to repair the roof','Hai hành động có cùng chủ thể.','Người quyên tiền cũng là người muốn sửa mái. Đổi because we wanted to repair thành to repair để nêu mục đích.','Viết lại câu')
add(4,'The village archive keeps copies of recordings online, but the original files remain in a local centre. Families choose which songs may be shared.\nWhich policy best matches the text?','Access depends on family consent.~Every original is public online.~The centre has stopped keeping local files.','Phân biệt copies với originals và chú ý choose.','Families choose cho biết gia đình quyết định quyền chia sẻ. Online chỉ nói đến bản sao, còn bản gốc vẫn do trung tâm giữ nên cả hai nhận định kia đều sai.','Đọc hiểu')
add(4,'Write 40–60 words inviting classmates to a heritage activity. Include a purpose clause and a phrase with the first + noun + to-infinitive.','Bài mẫu trong lời giải','Giới thiệu địa điểm, mục đích và một vai trò đặc biệt.','Join us at the village hall on Saturday to learn about traditional weaving. We will meet a local artist and try a simple pattern. The first student to finish the pattern will help the artist introduce our work to visitors. Bring a notebook!\nTự chấm 1 điểm mỗi mục cho lời mời cụ thể, to learn nêu mục đích, the first student to finish bổ nghĩa danh từ và diễn đạt rõ trong giới hạn từ.','Tự luận')
const lessons=units.map(([name,title,intro,core,method,example,trap,advanced,formula,phon,guide],i)=>{
 const id='u'+(i+1),chapter='Unit '+(i+1)+' · '+name,words=vocabulary[i]
 return {id,title,chapter,intro,core,method,example,trap,advanced,formula,lab:id,vocab:words.flat().join(' '),words,phon,guide,
 html:'<h3>Phát âm · '+phon+'</h3><p>'+guide+'</p><details><summary>Từ vựng trọng tâm · '+words.length+' mục</summary><p class="muted">IPA Anh–Anh · âm r cuối từ thường chỉ đọc khi nối sang nguyên âm tiếp theo · n danh từ, v động từ, adj tính từ, adv trạng từ</p>'+words.map(([w,ipa,pos,vi,col,fam,ex])=>'<div class="line"><strong lang="en">'+w+'</strong> /'+ipa+'/ ('+pos+') · '+vi+'<br><i lang="en">'+ex+'</i><div class="sub">Cụm thường dùng · '+col+'<br>Từ liên quan · '+fam+'</div></div>').join('')+'</details>'}
})
register('english',lessons,questions)
})()

