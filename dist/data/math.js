(()=>{
const chapters=['I · Hàm số và phương trình lượng giác','II · Dãy số, cấp số cộng và cấp số nhân','III · Số liệu ghép nhóm','IV · Quan hệ song song trong không gian','V · Giới hạn và hàm số liên tục']
const lessons=[],questions=[]
function add(c,title,intro,core,formula,method,example,trap,advanced){
 const id='b'+(lessons.length+1)
 lessons.push({id,chapter:chapters[c-1],title,intro,core,formula,method,example,trap,advanced,lab:['trig','seq','stat','space','lim'][c-1]})
}
add(1,'Góc và giá trị lượng giác',
'Kim quay hết một vòng trở về đúng điểm cũ. Vì thế một điểm trên đường tròn có thể ứng với vô số góc.',
'Quay tia Ox ngược chiều kim đồng hồ là chiều dương. Trên đường tròn tâm O bán kính 1, điểm cuối M của góc x có hoành độ cos x, tung độ sin x. Một vòng là 360° = 2π rad. Cung có bán kính R, góc ở tâm α ≥ 0 rad dài Rα, cùng đơn vị với R.\nGóc đối giữ cos, đổi dấu sin. Hai góc bù giữ sin, đổi dấu cos. Hai góc phụ nhau đổi vai trò sin và cos.',
'sin²x + cos²x = 1. tan x = sin x/cos x khi cos x ≠ 0. cot x = cos x/sin x khi sin x ≠ 0.\n1 + tan²x = 1/cos²x, 1 + cot²x = 1/sin²x khi xác định.',
'Đổi độ sang radian bằng cách nhân π/180. Bỏ số vòng tròn nguyên rồi xác định góc phần tư. Với 0°, 30°, 45°, 60°, 90°, sin lần lượt bằng √0/2, √1/2, √2/2, √3/2, √4/2. Đảo thứ tự để lấy cos.',
'Góc −210° cộng 360° được 150°. Điểm cuối ở góc phần tư II, đối xứng với điểm 30° qua Oy. Vậy sin = 1/2, cos = −√3/2, tan = −√3/3.',
'Biết sin chưa đủ để quyết định dấu cos. Chọn dấu theo vị trí điểm cuối.',
'Với sin x = 3/5 và π/2 < x < π, cos²x = 16/25. Do hoành độ âm, cos x = −4/5 nên tan x = −3/4.')
add(1,'Công thức lượng giác',
'Muốn tính sin 75°, hãy ghép hai góc quen thuộc 45° và 30°. Công thức cộng cho biết hai tọa độ thay đổi ra sao sau lần quay thứ hai.',
'Đặt p = (a+b)/2, q = (a−b)/2.\nsin a + sin b = 2sin p cos q, sin a − sin b = 2cos p sin q.\ncos a + cos b = 2cos p cos q, cos a − cos b = −2sin p sin q.\n2cos a cos b = cos(a−b) + cos(a+b).\n2sin a sin b = cos(a−b) − cos(a+b).\n2sin a cos b = sin(a+b) + sin(a−b).',
'sin(a±b) = sin a cos b ± cos a sin b.\ncos(a±b) = cos a cos b ∓ sin a sin b.\ntan(a±b) = (tan a ± tan b)/(1 ∓ tan a tan b) khi hai vế xác định.\nsin 2a = 2sin a cos a. cos 2a = 2cos²a − 1 = 1 − 2sin²a.',
'Gặp bình phương thì hạ bậc bằng cos 2a. Gặp tổng bằng 0 thì đổi sang tích để tách trường hợp.',
'sin 75° = sin(45°+30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6+√2)/4.',
'cos(a+b) có dấu trừ giữa hai tích. Kiểm tra với a = b = 45° phải ra 0.',
'Đặt a = b trong công thức cộng tan, được tan 2a = 2tan a/(1−tan²a). Cần cos a ≠ 0 và tan²a ≠ 1.')
add(1,'Hàm số lượng giác và đồ thị',
'Hình chiếu của đầu kim quay đều lên Oy lên xuống nhịp nhàng. Trải chuyển động này theo góc quay sẽ được đồ thị sin.',
'Sin và cos xác định trên ℝ, nhận giá trị từ −1 đến 1. Tan loại π/2+kπ, cot loại kπ, k nguyên. Cả hai nhận mọi giá trị thực. Cos chẵn, ba hàm còn lại lẻ.\nSin tăng trên [−π/2,π/2], giảm trên [π/2,3π/2]. Cos giảm trên [0,π], tăng trên [π,2π]. Tan tăng, cot giảm trên từng khoảng xác định liên tiếp.',
'Chu kì cơ sở của sin, cos là 2π, của tan, cot là π. Với y = A sin(bx+c)+d, Ab ≠ 0, chu kì là 2π/|b| và tập giá trị là [d−|A|, d+|A|].',
'Giải điều kiện xác định trước. Dùng đồ thị một chu kì rồi lặp lại theo phương ngang.',
'y = 3−2cos(4x) có chu kì 2π/4 = π/2. Vì −1 ≤ cos(4x) ≤ 1 nên 1 ≤ y ≤ 5. Hai biên đạt được khi x = 0 và x = π/4.',
'Tan không tăng trên toàn miền xác định. Qua mỗi tiệm cận, giá trị nhảy từ rất lớn dương sang rất lớn âm.',
'Hàm |sin x| lặp lại sau π vì sin(x+π) = −sin x. Không có chu kì dương nhỏ hơn vì hai nghiệm liên tiếp cách nhau π.')
add(1,'Phương trình lượng giác cơ bản',
'Kẻ đường ngang y = m trên đường tròn đơn vị. Các giao điểm cho biết những góc có sin bằng m.',
'Sin và cos chỉ nhận giá trị trong [−1,1]. Nếu m ngoài đoạn này thì phương trình tương ứng vô nghiệm. Tan và cot lặp sau mỗi nửa vòng. Trong các công thức dưới đây k ∈ ℤ và hai vế phải xác định.',
'sin u = sin v ⇔ u = v+2kπ hoặc u = π−v+2kπ.\ncos u = cos v ⇔ u = ±v+2kπ.\ntan u = tan v ⇔ u = v+kπ. Tương tự cho cot.',
'Đưa về cùng hàm, tách họ nghiệm, giải theo x rồi lọc k trên khoảng yêu cầu. Nếu có nhiều hàm, thử đổi về cùng một ẩn hoặc đặt nhân tử chung.',
'2sin(2x) = 1 ⇔ 2x = π/6+2kπ hoặc 5π/6+2kπ. Chia toàn bộ cho 2 được x = π/12+kπ hoặc 5π/12+kπ.',
'Không chia hai vế cho sin x khi chưa xét sin x = 0. Hai họ nghiệm của sin có thể trùng tại giá trị ±1.',
'Với 2cos²x−3cos x+1 = 0, đặt t = cos x ∈ [−1,1]. Tách (2t−1)(t−1)=0. Vậy x = ±π/3+2kπ hoặc 2kπ.')
add(2,'Dãy số và tính đơn điệu',
'Mỗi số hạng có địa chỉ riêng là chỉ số n. Nhờ đó có thể nói chính xác số nào đứng ngay sau một số đã cho.',
'Dãy vô hạn là hàm trên các số nguyên dương. Dãy hữu hạn có miền {1,…,m}. Có thể cho bằng liệt kê, mô tả, công thức tổng quát hoặc truy hồi kèm giá trị đầu. Bị chặn nghĩa là tồn tại hai số cố định kẹp mọi số hạng.',
'uₙ₊₁ − uₙ > 0 với mọi n thì dãy tăng. Hiệu âm với mọi n thì dãy giảm. Bị chặn khi có m ≤ uₙ ≤ M với mọi n.',
'Tính hiệu liền kề rồi xét dấu. Với dãy dương cũng có thể so sánh tỉ số với 1.',
'Với uₙ = n/(n+1), hiệu bằng [(n+1)²−n(n+2)]/[(n+1)(n+2)] = 1/[(n+1)(n+2)] > 0. Ngoài ra 0 < uₙ < 1 nên dãy tăng, bị chặn.',
'Vài số hạng đầu tăng chưa đủ làm chứng minh. Truy hồi thiếu số đầu có thể cho nhiều dãy khác nhau.',
'Dãy (−1)ⁿ bị chặn bởi −1 và 1 nhưng không đơn điệu, cũng không tiến tới một giá trị duy nhất.')
add(2,'Cấp số cộng',
'Mỗi hàng ghế sau thêm cùng số ghế. Đi từ hàng 1 đến hàng n cần đúng n−1 lần thêm.',
'Cấp số cộng có hiệu hai số hạng liên tiếp không đổi bằng công sai d. Ghép đầu với cuối, mỗi cặp đều có tổng u₁+uₙ. Viết tổng hai lần theo hai chiều sẽ có n cặp.',
'uₙ = u₁+(n−1)d. Sₙ = n(u₁+uₙ)/2 = n[2u₁+(n−1)d]/2. Với n ≥ 2, 2uₙ = uₙ₋₁+uₙ₊₁.',
'Xác định đại lượng tăng đều và mốc đầu. Nếu biết uᵢ, uⱼ với i < j, lấy hiệu chia cho j−i để tìm d.',
'Hàng đầu 18 ghế, mỗi hàng thêm 2. Hàng 12 có 18+11×2 = 40 ghế. Tổng 12 hàng là 12(18+40)/2 = 348 ghế.',
'Phân biệt số ghế ở hàng cuối với tổng số ghế. Công sai cũng có thể âm hoặc bằng 0.',
'Nếu Sₙ = 3n²+n thì u₁ = 4. Với n ≥ 2 lấy Sₙ−Sₙ₋₁ được 6n−2, khớp n = 1. Dãy có d = 6.')
add(2,'Cấp số nhân',
'Mỗi lần gấp đôi diện tích thì lượng tăng thêm ngày càng lớn. Điều giữ nguyên là hệ số nhân.',
'Cấp số nhân thỏa uₙ₊₁ = q·uₙ, q gọi là công bội. Tăng p% mỗi lần tương ứng q = 1+p/100. Nếu lượng ban đầu ở mốc 0, sau n lần nhân được u₀qⁿ.',
'uₙ = u₁qⁿ⁻¹ với n ≥ 2. Sₙ = u₁(1−qⁿ)/(1−q) khi q ≠ 1. Nếu q = 1 thì Sₙ = nu₁.',
'Để tìm tổng, nhân Sₙ với q rồi lấy Sₙ−qSₙ. Các số hạng ở giữa triệt tiêu, còn u₁−u₁qⁿ.',
'Một tấm giấy ban đầu dày 0,1 mm. Theo mô hình lí tưởng, gấp đôi 5 lần được 0,1×2⁵ = 3,2 mm.',
'Không chia cho số hạng bằng 0 để kiểm tra công bội. Giảm 20% nghĩa là giữ 80%, tức q = 0,8.',
'Nếu u₁ = 2, u₃ = 18 thì q² = 9, tức q = ±3. Cả hai đều hợp lệ nếu đề không yêu cầu các số hạng dương.')
add(3,'Bảng tần số ghép nhóm',
'Một biểu đồ cho biết có bao nhiêu lượt chạy mất từ 5 đến dưới 10 phút. Ta biết khoảng thời gian, nhưng mất số đo chính xác của mỗi lượt.',
'Mỗi khoảng [a,b) chứa a, loại b. Tần số f là số quan sát thuộc khoảng. Cỡ mẫu N là tổng tần số. Tần số tích lũy là tổng tần số từ nhóm đầu tới nhóm đang xét.',
'Giá trị đại diện c = (a+b)/2. Độ rộng h = b−a. Tần số tương đối bằng f/N khi N > 0.',
'Chọn các khoảng rời nhau, phủ hết dữ liệu và thường có cùng độ rộng. Đếm từng quan sát đúng một lần, kiểm tra tổng.',
'Các thời gian 4, 5, 6, 8, 10 phút rơi vào [0,5), [5,10), [10,15) với tần số 1, 3, 1. Tích lũy là 1, 4, 5.',
'Đưa 10 vào nhóm cuối. Mỗi cận chung chỉ thuộc một khoảng.',
'Nếu mọi nhóm rộng h thì mỗi giá trị lệch trung điểm không quá h/2. Do đó sai số tuyệt đối của trung bình khi dùng các trung điểm cũng không quá h/2.')
add(3,'Trung bình, tứ phân vị và mốt',
'Trung bình là điểm cân bằng. Trung vị chia mẫu thành hai nửa theo thứ tự. Mốt chỉ vùng tập trung đông. Cả ba trả lời những câu hỏi khác nhau.',
'Với N quan sát, tần số fᵢ và trung điểm cᵢ, ước lượng trung bình bằng tổng có trọng số. Để ước lượng Qⱼ, lấy nhóm đầu có tích lũy đạt jN/4. Gọi L, h, f là cận dưới, độ rộng và tần số nhóm, F là tích lũy trước nhóm. Nội suy coi dữ liệu trải đều trong nhóm.',
'x̄ = Σ(fᵢcᵢ)/N. Qⱼ = L + h(jN/4−F)/f với j = 1,2,3. Trung vị Me = Q₂.\nMo = L + h·d₁/(d₁+d₂) trong nhóm có tần số cao nhất, với d₁, d₂ là phần tần số vượt nhóm trái, phải (nhóm ngoài bảng tính 0), độ rộng các nhóm bằng nhau và mẫu số dương.',
'Thêm cột tích lũy trước khi tìm tứ phân vị. Tìm nhóm mốt bằng tần số riêng. Nếu mọi tần số bằng nhau thì không có nhóm nổi trội.',
'Ba nhóm [0,10), [10,20), [20,30) có tần số 2, 6, 4. N = 12. Trung bình = (10+90+100)/12 ≈ 16,67. Me = 10+10(6−2)/6 ≈ 16,67. Mo = 10+10×4/(4+2) ≈ 16,67.',
'Trung điểm nhóm đông nhất chưa chắc là mốt. Kết quả ghép nhóm chỉ ước lượng cho dữ liệu gốc.',
'Đổi quan sát lớn nhất thành một giá trị cực lớn có thể kéo trung bình đi xa. Trung vị gốc ít bị ảnh hưởng nếu thứ tự các vị trí giữa giữ nguyên.')

add(4,'Đường thẳng và mặt phẳng',
'Ba chân kiềng không thẳng hàng đặt vừa trên một mặt phẳng duy nhất. Nếu chúng thẳng hàng, mặt phẳng có thể quay quanh đường ấy.',
'Qua hai điểm phân biệt có đúng một đường thẳng. Qua ba điểm không thẳng hàng có đúng một mặt phẳng. Một đường có hai điểm phân biệt thuộc mặt phẳng thì nằm trọn trong đó. Có bốn điểm không đồng phẳng. Hai mặt phẳng phân biệt có điểm chung thì cắt nhau theo một đường thẳng. Trong mỗi mặt phẳng áp dụng hình học phẳng.\nHình chóp nối đỉnh ngoài mặt đáy với các đỉnh một đa giác. Hình chóp có đáy tam giác là tứ diện.',
'Xác định mặt phẳng bằng ba điểm không thẳng hàng, một đường và một điểm ngoài đường, hoặc hai đường cắt nhau. Giao tuyến đi qua hai điểm chung phân biệt.',
'Để tìm d ∩ (P), chọn (Q) chứa d. Tìm giao tuyến a của (Q) với (P). Nếu d và a cắt nhau tại I thì I chính là giao điểm cần tìm.',
'Cho chóp S.ABCD có đáy lồi, O = AC ∩ BD. Vì O thuộc cả AC và BD nên O thuộc cả (SAC) và (SBD). S là điểm chung thứ hai, khác O. Hai mặt phẳng phân biệt nên giao tuyến là SO.',
'Hai đường cắt nhau trên hình vẽ có thể chéo nhau trong không gian. Phải chứng minh đồng phẳng trước khi lấy giao điểm.',
'Muốn chứng minh ba điểm thẳng hàng, hãy chứng minh cả ba cùng nằm trên hai mặt phẳng phân biệt. Khi đó chúng cùng thuộc giao tuyến.')
add(4,'Hai đường thẳng trong không gian',
'Hai đường ray song song nằm trong một mặt phẳng. Hai đường ở hai tầng khác nhau và khác hướng có thể không nằm chung trong bất kì mặt phẳng nào.',
'Hai đường đồng phẳng có thể trùng, cắt hoặc song song. Hai đường không đồng phẳng gọi là chéo nhau. Qua điểm ngoài một đường thẳng chỉ có một đường thẳng song song với đường đã cho. Hai đường thẳng song song phân biệt cũng xác định duy nhất một mặt phẳng.',
'Hai đường phân biệt cùng song song với đường thứ ba thì song song với nhau. Nếu hai mặt phẳng cắt nhau lần lượt chứa hai đường song song thì giao tuyến song song hoặc trùng với một trong hai đường đó.',
'Tìm một điểm chung rồi xác định phương giao tuyến nhờ cặp đường song song. Kiểm tra điểm chung có nằm trên đường đã biết hay không.',
'Cho chóp S.ABCD với AB ∥ CD. Hai mặt (SAB), (SCD) chứa AB, CD và có điểm chung S ngoài đáy. Do đó giao tuyến là đường qua S song song AB, CD.',
'Không có điểm chung chưa đủ để kết luận hai đường song song.',
'Trong tứ diện ABCD, nếu AB và CD đồng phẳng thì mặt ấy chứa cả A, B, C, D, trái giả thiết. Vậy hai cạnh đối chéo nhau.')
add(4,'Đường thẳng song song với mặt phẳng',
'Một đường thẳng có thể chạy cùng hướng với đường kẻ trên mặt bàn. Muốn kết luận nó song song với mặt bàn, phải biết nó nằm ngoài mặt bàn.',
'Đường d và mặt phẳng (P) có thể có một điểm chung, không có điểm chung hoặc d nằm trong (P). Trường hợp không có điểm chung gọi là song song.',
'Nếu d không nằm trong (P), a nằm trong (P) và d ∥ a thì d ∥ (P). Ngược lại, nếu d ∥ (P) và mặt phẳng chứa d cắt (P) theo a thì a ∥ d.',
'Tìm đường trung bình trong một tam giác sao cho cạnh tương ứng nằm trong mặt phẳng đích. Dùng giao tuyến để loại trường hợp đường trung bình nằm trong mặt phẳng đó.',
'Trong tứ diện SABC, M và N là trung điểm SA và SB. Theo định lí đường trung bình, MN ∥ AB. Vì (SAB) ∩ (ABC) = AB nên M ngoài (ABC). Do AB nằm trong (ABC), suy ra MN ∥ (ABC).',
'Chỉ kiểm tra một điểm nằm ngoài mặt phẳng chưa đủ để loại trường hợp cắt mặt phẳng.',
'Qua một trong hai đường chéo nhau có đúng một mặt phẳng song song với đường còn lại. Dựng thêm đường qua một điểm của đường thứ nhất song song đường thứ hai để xác định mặt ấy.')
add(4,'Hai mặt phẳng song song và thiết diện',
'Cắt khối chóp bằng một mặt phẳng song song đáy. Các cạnh của hình cắt sẽ cùng phương với những cạnh đáy tương ứng.',
'Hai mặt phẳng song song nếu không có điểm chung. Khi mặt thứ ba cắt hai mặt song song, hai giao tuyến song song. Lăng trụ có hai đáy là hai đa giác bằng nhau trên hai mặt song song, các cạnh bên song song và bằng nhau, mặt bên là hình bình hành. Lăng trụ đáy hình bình hành là hình hộp.',
'Nếu (P) chứa hai đường cắt nhau cùng song song (Q) thì (P) ∥ (Q).\nThalès trong không gian. Ba mặt phẳng đôi một song song cắt hai đường lần lượt tại A,B,C và A′,B′,C′ theo cùng thứ tự thì AB/BC = A′B′/B′C′.',
'Tìm các điểm chung với cạnh khối. Trên từng mặt, nối hai điểm chung bằng đoạn thẳng. Khi đã biết phương giao tuyến dùng quan hệ song song. Khép kín đa giác, chỉ giữ phần nằm trong khối.',
'Tứ diện SABC có M,N,P là trung điểm SA,SB,SC. MN ∥ AB, MP ∥ AC theo đường trung bình. M ngoài (ABC) nên MN, MP đều song song (ABC). Chúng cắt nhau tại M nên (MNP) ∥ (ABC). Thiết diện là tam giác MNP.',
'Hai đường song song trong cùng một mặt không đủ kiểm soát hai phương độc lập.',
'Mặt cắt song song đáy có SM/SA = k, 0 < k < 1. Theo Thalès trong từng mặt bên, mọi cạnh của thiết diện bằng k lần cạnh đáy tương ứng, nên diện tích bằng k² lần diện tích đáy.')
add(4,'Phép chiếu song song',
'Hình bóng dưới những tia sáng song song giúp chuyển một vật thể không gian thành hình phẳng.',
'Chọn mặt phẳng chiếu (P) và phương d cắt (P). Qua M kẻ đường theo phương d, giao điểm với (P) là M′. Điểm thuộc (P) giữ nguyên. Đường song song d co thành một điểm.',
'Phép chiếu giữ tính thẳng hàng, thứ tự và tỉ số độ dài của hai đoạn cùng đường hoặc song song nếu hình chiếu không co thành điểm. Hai đường song song có ảnh là hai đường song song hoặc trùng, khi cả hai không bị co.',
'Chiếu các đỉnh, nối ảnh theo cạnh gốc. Dùng nét đứt cho cạnh khuất. Kiểm tra các trung điểm trước khi suy ra quan hệ hình học.',
'Nếu M là trung điểm AB và A′ ≠ B′ thì A′, M′, B′ thẳng hàng theo thứ tự đó, A′M′/M′B′ = AM/MB = 1. Vậy M′ là trung điểm A′B′.',
'Góc vuông và độ dài thường thay đổi sau phép chiếu. Không đo hình biểu diễn để kết luận.',
'Nếu phương chiếu nằm trong phương của mặt phẳng chứa một tam giác, ảnh của tam giác có thể bị ép thành đoạn thẳng.')
add(5,'Giới hạn dãy số',
'Khi n càng lớn, 1/n càng gần 0. Dù không số hạng nào bằng 0, ta vẫn có thể làm khoảng cách tới 0 nhỏ tùy ý từ một chỉ số trở đi.',
'uₙ → L khi |uₙ−L| nhỏ tùy ý với mọi n đủ lớn. Nếu uₙ vượt mọi ngưỡng dương từ một lúc trở đi thì uₙ → +∞. Tương tự cho −∞. Có thể lấy giới hạn qua tổng, hiệu, tích của hai dãy có giới hạn hữu hạn, qua thương khi giới hạn mẫu khác 0.',
'1/nᵖ → 0 với p > 0. qⁿ → 0 khi |q| < 1. Tổng cấp số nhân lùi vô hạn S = u₁/(1−q) với |q| < 1.',
'Với phân thức đa thức theo n, chia tử và mẫu cho lũy thừa bậc cao nhất của mẫu. Với hiệu hai căn cùng lớn, nhân liên hợp.',
'(3n²+1)/(2n²−n) = (3+1/n²)/(2−1/n). Khi n → ∞, mẫu tiến tới 2 ≠ 0 nên giới hạn là 3/2.',
'Không xem ∞ là số. Hiệu ∞−∞ phụ thuộc tốc độ tăng của hai số hạng.',
'√(n²+n)−n = n/(√(n²+n)+n) = 1/(√(1+1/n)+1) → 1/2. Liên hợp làm lộ phần chênh lệch nhỏ.')
add(5,'Giới hạn của hàm số',
'Nhìn đồ thị từ hai bên một vị trí để đoán độ cao sắp tới. Điểm đúng tại vị trí đó có thể bị khuyết mà giới hạn vẫn tồn tại.',
'Giới hạn trái xét x < a, giới hạn phải xét x > a. Khi miền xác định có cả hai phía sát a, giới hạn tại a tồn tại nếu và chỉ nếu hai giới hạn một bên tồn tại và bằng nhau. Các quy tắc đại số với giới hạn hữu hạn giống dãy số, cần mẫu có giới hạn khác 0 khi chia.',
'x²−a² = (x−a)(x+a). (√u−√v)(√u+√v) = u−v với u,v ≥ 0. Khi x → ±∞ nhớ √(x²) = |x|.',
'Thử thế trực tiếp. Với 0/0, phân tích nhân tử hoặc nhân liên hợp rồi rút gọn ở x ≠ a. Với tử tiến tới số khác 0 và mẫu tiến tới 0, xét dấu hai phía. Tại vô cực so sánh các hạng bậc cao nhất.',
'Khi x → 4, (√x−2)/(x−4) = 1/(√x+2) với x ≥ 0, x ≠ 4. Mẫu mới tiến tới 4 nên giới hạn bằng 1/4.',
'0/0 là dạng vô định. Ví dụ x/x → 1 trong khi x²/x → 0 khi x → 0.',
'1/(x−1) tiến tới −∞ từ trái và +∞ từ phải, nên không có giới hạn hai phía. Ngược lại 1/(x−1)² tiến tới +∞ từ cả hai phía.')
add(5,'Hàm số liên tục',
'Muốn vá một lỗ trên đồ thị, ta phải đặt điểm đúng độ cao mà hai nhánh đang tiến đến.',
'Liên tục trên khoảng nghĩa là liên tục tại mọi điểm của khoảng. Trên [a,b] cần thêm liên tục phải tại a và trái tại b. Đa thức liên tục trên ℝ, phân thức và các hàm lượng giác cơ bản liên tục trên miền xác định.',
'f liên tục tại a khi a thuộc miền xác định và lim(x→a) f(x) = f(a). Nếu f liên tục trên [a,b] và f(a)f(b) < 0 thì có ít nhất một c ∈ (a,b) thỏa f(c) = 0.',
'Với hàm ghép, tính riêng f(a), giới hạn trái và giới hạn phải rồi buộc ba giá trị bằng nhau. Để tìm khoảng chứa nghiệm, chọn hai đầu có giá trị trái dấu và chứng minh tính liên tục.',
'Với f(x) = (x²−9)/(x−3) khi x ≠ 3 và f(3) = m, rút gọn được x+3 ở ngoài 3. Giới hạn hai bên bằng 6 nên liên tục khi và chỉ khi m = 6.',
'Hai đầu trái dấu chưa đủ. Hàm 1/x đổi dấu từ −1 tới 1 nhưng bị gián đoạn tại 0.',
'f(x) = x³−3x đổi dấu trên mỗi khoảng (−2,−1), (−1,1), (1,2) vì các giá trị lần lượt là −2, 2, −2, 2. Hàm liên tục nên có ít nhất ba nghiệm phân biệt. Đa thức bậc ba có nhiều nhất ba nghiệm, vậy có đúng ba.')

function ask(i,level,q,answer,hint,solution,alternatives){
 const options=alternatives==='tf'?['Đúng','Sai']:Array.isArray(alternatives)?[...alternatives]:undefined
 if(Array.isArray(alternatives))options.splice((questions.length*7+i+level)%4,0,answer)
 questions.push({id:'m'+(questions.length+1),lesson:'b'+i,level,type:alternatives==='tf'?'Đúng/sai':options?'Trắc nghiệm':alternatives==='essay'?'Tự luận':'Trả lời ngắn',q,answer,hint,solution,options})
}
ask(1,1,'Góc 120° bằng bao nhiêu radian?','2π/3','180° ứng với π rad.','Nhân 120 với π/180. Rút gọn 120/180 còn 2/3 nên kết quả là 2π/3 rad.',['π/3','3π/2','π/6'])
ask(1,1,'Trên đường tròn đơn vị, tung độ điểm cuối góc x là gì?','sin x','Xét điểm ứng với π/2.','Điểm cuối có tọa độ (cos x, sin x). Với x = π/2, điểm (0,1) có tung độ 1 đúng bằng sin(π/2).',['cos x','tan x','cot x'])
ask(2,1,'Biểu thức nào bằng cos 2x với mọi x?','1−2sin²x','Khai triển cos(x+x).','cos(x+x) = cos²x−sin²x. Thay cos²x = 1−sin²x thu được 1−2sin²x.',['2sin x cos x','1−2cos²x','cos²x+sin²x'])
ask(3,1,'Hàm nào chẵn trên miền xác định?','cos x','So sánh giá trị tại x và −x.','Đối xứng điểm cuối qua Ox giữ nguyên hoành độ nên cos(−x) = cos x. Ba hàm còn lại đổi dấu.',['sin x','tan x','cot x'])
ask(4,1,'Phương trình cos x = 1,2 có bao nhiêu nghiệm thực?','0','Xét miền giá trị.','Mọi điểm trên đường tròn đơn vị có hoành độ không vượt 1. Vì 1,2 > 1, phương trình vô nghiệm.')
ask(5,1,'Cho uₙ = n²−1, n ≥ 1. Số hạng đầu bằng bao nhiêu?','0','Chỉ số bắt đầu từ 1.','Thế n = 1 vào công thức. Khi đó u₁ = 1²−1 = 0.')
ask(6,1,'Dãy 8, 5, 2, −1 là cấp số cộng. Tìm công sai.','-3|−3','Lấy số sau trừ số trước.','Các hiệu 5−8, 2−5, −1−2 đều bằng −3 nên d = −3.')
ask(7,1,'Cấp số nhân có u₁ = 3, q = 1. Tính S₈.','24','Mỗi lần chỉ nhân thêm 1.','Mọi số hạng bằng 3. Cộng 8 số hạng được 8×3 = 24. Không dùng công thức có mẫu 1−q.')
ask(8,1,'Trong các giá trị 5, 9, 10, 14, có bao nhiêu giá trị thuộc [5,10)?','2','Để ý hai kiểu dấu ngoặc.','Nhóm chứa 5 và 9. Cận 10 bị loại, 14 lớn hơn cận trên, nên tần số bằng 2.')
ask(8,1,'Nhóm thời gian [12,18) phút có giá trị đại diện bằng bao nhiêu phút?','15','Lấy trung điểm.','Cộng hai cận và chia đôi. Ta được (12+18)/2 = 15 phút.')
ask(9,1,'Số đặc trưng nào trùng với Q₂?','Trung vị','Q₂ chia mẫu theo vị trí 50%.','Q₂ ứng với 2N/4 = N/2. Đây chính là vị trí nội suy trung vị, khác vị trí của Q₁, Q₃.',['Mốt','Trung bình','Tần số'])
ask(10,1,'Ba điểm phân biệt bất kì luôn xác định duy nhất một mặt phẳng.','Sai','Xét trường hợp ba điểm cùng nằm trên một đường.','Qua một đường có vô số mặt phẳng. Ba điểm thẳng hàng thuộc tất cả các mặt phẳng ấy, nên cần thêm điều kiện không thẳng hàng.','tf')
ask(11,1,'Hai đường thẳng không đồng phẳng được gọi là gì?','Chéo nhau','Nếu cắt nhau thì hai đường xác định một mặt phẳng.','Hai đường cắt nhau, trùng nhau hoặc song song đều đồng phẳng. Trường hợp còn lại là hai đường chéo nhau.',['Cắt nhau','Trùng nhau','Song song'])
ask(12,1,'Đường thẳng song song với mặt phẳng có bao nhiêu điểm chung với mặt đó?','0','Nhớ định nghĩa song song.','Nếu có một điểm chung thì đường cắt hoặc nằm trong mặt phẳng. Trường hợp song song đòi hỏi không có điểm chung.')
ask(13,1,'Các mặt bên của một lăng trụ bất kì luôn là hình gì?','Hình bình hành','Xét hai cạnh bên kề nhau.','Hai cạnh bên đối diện của mỗi mặt bên song song và bằng nhau, nên mặt đó là hình bình hành. Chúng không nhất thiết vuông góc với đáy.',['Hình chữ nhật','Hình vuông','Tam giác'])
ask(14,1,'Ảnh của đường thẳng cùng phương chiếu trong phép chiếu song song là gì?','Một điểm','Qua mỗi điểm của đường này, dựng tia theo cùng phương.','Các đường chiếu qua những điểm ấy trùng với đường ban đầu. Chúng cùng cắt mặt phẳng chiếu tại đúng một điểm.',['Một tam giác','Một đường thẳng','Một mặt phẳng'])
ask(15,1,'Tìm giới hạn của (−0,7)ⁿ khi n → +∞.','0','Xét trị tuyệt đối của công bội.','Trị tuyệt đối bằng 0,7ⁿ, tiến tới 0 vì 0,7 < 1. Dãy ban đầu đổi dấu nhưng vẫn tiến tới 0.')
ask(16,1,'Kí hiệu x → 3⁻ cho biết x tiến tới 3 từ phía nào?','Từ bên trái','So sánh x với 3.','Dấu trừ ở phía trên chỉ x < 3, chẳng hạn 2,9 rồi 2,99. Đó là phía trái của 3 trên trục số.',['Từ bên phải','Từ cả hai phía','Từ điểm −3'])
ask(17,1,'Hàm nào liên tục trên toàn trục số?','x³−x','Kiểm tra miền xác định.','Đa thức x³−x xác định và liên tục trên ℝ. Ba biểu thức kia lần lượt không xác định tại 0, −1 và π/2.',['1/x','√x','tan x'])
ask(17,1,'Để kiểm tra tính liên tục trên [a,b], a < b, cần xét phía nào tại b?','Bên trái','Chỉ xét phần thuộc đoạn.','Trong đoạn, các điểm khác b đều nhỏ hơn b. Cần giới hạn từ trái bằng f(b).',['Bên phải','Bắt buộc cả hai phía','Không cần xét'])

ask(1,2,'Cho π < x < 3π/2. Kết luận nào đúng?','tan x > 0','Xét dấu cả hai tọa độ.','Điểm cuối ở góc phần tư III nên sin và cos đều âm. Tỉ số của hai số âm dương, do đó tan và cot đều dương.',['sin x > 0','cos x > 0','cot x < 0'])
ask(2,2,'Rút gọn sin 5x + sin x.','2sin 3x cos 2x','Tính nửa tổng và nửa hiệu.','Nửa tổng hai góc là 3x, nửa hiệu là 2x. Theo công thức tổng thành tích, được 2sin 3x cos 2x.',['2cos 3x sin 2x','2sin 6x cos 4x','2sin 3x sin 2x'])
ask(3,2,'Đồ thị y = 4−3sin x có điểm cao nhất ở độ cao nào?','7','Hệ số của sin âm.','Do sin x ≥ −1, nhân −3 được −3sin x ≤ 3. Cộng 4 cho cận trên 7, đạt được tại x = −π/2.')
ask(4,2,'Họ nghiệm đầy đủ của tan x = 0, k nguyên, là gì?','x = kπ','Xét tử và mẫu của sin x/cos x.','Cần sin x = 0 và cos x ≠ 0. Tại mọi x = kπ, cos x = ±1 nên nhận đủ tất cả các nghiệm.',['x = 2kπ','x = π/2+kπ','x = π/4+kπ'])
ask(5,2,'Mọi dãy bị chặn đều tăng hoặc giảm.','Sai','Thử một dãy đổi dấu tuần hoàn.','Dãy (−1)ⁿ luôn nằm trong [−1,1]. Ba số đầu là −1, 1, −1 nên dãy vừa có bước tăng vừa có bước giảm.','tf')
ask(6,2,'Trong cấp số cộng, u₄ = 12, u₆ = 20. Tìm u₅.','16','Hai bước liên tiếp có cùng độ dài đại số.','u₅−12 = 20−u₅ nên 2u₅ = 32, suy ra u₅ = 16.')
ask(7,2,'Một lượng giảm 15% so với giá trị ngay trước sau mỗi giờ. Chọn công bội.','0,85','Tìm phần còn lại.','Sau một giờ còn 100%−15% = 85% giá trị trước, tức nhân 0,85. Do đó q = 0,85.',['−0,15','0,15','1,15'])
ask(8,2,'Bốn nhóm liên tiếp có tần số tích lũy lần lượt 3, 11, 17, 20. Tần số riêng của nhóm thứ ba bằng bao nhiêu?','6','Loại số quan sát của hai nhóm đầu.','Tích lũy tới nhóm ba là 17, tới nhóm hai là 11. Phần mới thêm là 17−11 = 6.')
ask(9,2,'Khi có vài thu nhập rất lớn, đại lượng nào mô tả tốt hơn vị trí giữa theo thứ tự thu nhập?','Trung vị','Một giá trị rất lớn tác động lên tổng ra sao?','Trung vị dựa vào vị trí sau sắp xếp nên ít nhạy với độ lớn ở đuôi. Thu nhập rất cao có thể kéo trung bình lên đáng kể.',['Trung bình','Giá trị lớn nhất','Tổng thu nhập'])
ask(9,2,'Hai mẫu có cùng bảng tần số ghép nhóm thì nhất thiết có cùng trung bình của dữ liệu gốc.','Sai','Dịch một số trong nhóm mà vẫn giữ nguyên nhóm.','Hai mẫu {1,2} và {3,4} cùng có hai giá trị thuộc [0,5). Trung bình gốc lần lượt bằng 1,5 và 3,5, dù trung điểm ước lượng đều là 2,5.','tf')
ask(10,2,'Cho tứ diện ABCD. Giao tuyến của (ABC) và (BCD) là đường nào?','BC','Tìm hai đỉnh chung.','Hai mặt phẳng phân biệt cùng chứa B và C. Vì B ≠ C, giao tuyến là đường thẳng BC.',['AD','AB','CD'])
ask(11,2,'Trong tứ diện ABCD, hai cạnh AB và CD song song vì không cắt nhau.','Sai','Nếu song song, bốn đỉnh sẽ nằm ở đâu?','Hai đường song song phải đồng phẳng. Khi ấy cả bốn đỉnh đồng phẳng, trái định nghĩa tứ diện. Hai cạnh đối này chéo nhau.','tf')
ask(12,2,'Đường d ∥ a và a nằm trong (P). Muốn suy ra d ∥ (P), cần loại trường hợp nào?','d nằm trong (P)','Thử đặt cả hai đường trên mặt giấy.','Nếu d nằm trong (P), d có vô số điểm chung với (P). Cần d không nằm trong (P) để áp dụng dấu hiệu đường song song mặt.',['d không cắt a','d có điểm ngoài (P)','d đồng phẳng với a'])
ask(13,2,'Hai mặt phẳng khác nhau, mỗi mặt chứa một đường thẳng song song với đường kia. Chúng buộc phải song song.','Sai','Hình dung hai bức tường gặp nhau ở góc nhà.','Hai mặt cắt nhau vẫn có thể chứa hai đường cùng phương giao tuyến. Chỉ một cặp phương chưa khống chế quan hệ hai mặt phẳng.','tf')
ask(14,2,'Hình chiếu song song của một hình vuông luôn là hình vuông.','Sai','Phép chiếu có bảo toàn góc không?','Một hình vuông đặt nghiêng có thể chiếu thành hình chữ nhật với hai cạnh kề khác độ dài. Phép chiếu bảo toàn song song khi không suy biến nhưng thường đổi độ dài.','tf')
ask(15,2,'Dãy uₙ = (−1)ⁿ có giới hạn bằng 0 vì các số hạng triệt tiêu từng cặp.','Sai','Phân biệt số hạng và tổng.','Mỗi số hạng cách 0 đúng 1. Các chỉ số chẵn cho 1, các chỉ số lẻ cho −1, nên dãy không có giới hạn.','tf')
ask(15,2,'Điều kiện nào đủ để tổng vô hạn 1 + q + q² + … hội tụ?','|q| < 1','Xét qⁿ khi n lớn.','Nếu |q| < 1 thì qⁿ → 0, tổng n số hạng (1−qⁿ)/(1−q) tiến tới 1/(1−q). q < 1 riêng lẻ vẫn cho phép q = −2.',['q < 1','q ≠ 1','q > 0'])
ask(16,2,'Khi x → −∞, √(x²)/x tiến tới giá trị nào?','-1|−1','Căn bậc hai số học luôn không âm.','Với x < 0 thì √(x²) = |x| = −x. Thương bằng −1 trên toàn nửa trục âm nên giới hạn là −1.')
ask(16,2,'Đồ thị có nhánh trái tiến tới 2 và nhánh phải tiến tới 5 tại x = 1. Gán f(1) bằng bao nhiêu để có giới hạn hai phía?','Không có giá trị phù hợp','Thử thay đổi chỉ điểm chính giữa.','Hai giới hạn một bên 2 và 5 khác nhau. Thay đổi giá trị riêng tại 1 không làm thay đổi các giới hạn này.',['2','5','3,5'])
ask(17,2,'Hàm f liên tục trên [0,2], f(0) = −1, f(2) = 3. Điều gì chắc chắn xảy ra?','Có ít nhất một nghiệm trong (0,2)','Xét tích hai giá trị đầu mút.','Tích −1×3 < 0. Định lí giá trị trung gian bảo đảm ít nhất một điểm trong đoạn mở có giá trị 0, nhưng chưa biết tính đơn điệu để suy ra duy nhất.',['Có đúng một nghiệm','f luôn tăng','f(1) = 0'])

ask(1,3,'Một bánh xe bán kính 30 cm lăn không trượt, quay góc 2,4 rad. Xe đi được bao nhiêu cm?','72','Độ dài cung bằng bán kính nhân số đo radian.','Khi không trượt, quãng đường bằng độ dài cung đã lăn. Dùng s = Rα = 30×2,4 = 72 cm. Góc đã ở đơn vị radian.')
ask(2,3,'Cho tan x = 2. Tính sin 2x.','0,8|0.8|4/5','Chia cả tử và mẫu của 2sin x cos x/(sin²x+cos²x) cho cos²x.','Tan xác định nên cos x ≠ 0. Suy ra sin 2x = 2tan x/(1+tan²x) = 4/(1+4) = 4/5.')
ask(3,3,'Tìm chu kì dương nhỏ nhất của y = tan(3x−1).','π/3','Đối số phải tăng một chu kì của tan.','Ta cần 3(x+T)−1 = 3x−1+π cho lần lặp dương đầu tiên. Suy ra 3T = π, hay T = π/3.',['2π/3','3π','π'])
ask(4,3,'Phương trình sin(2x) = 1 có bao nhiêu nghiệm trên [0,2π]?','2','Khi sin bằng 1, hai họ nghiệm trùng nhau.','2x = π/2+2kπ nên x = π/4+kπ. Điều kiện 0 ≤ x ≤ 2π cho −1/4 ≤ k ≤ 7/4, chỉ có k = 0,1.')
ask(5,3,'Cho u₁ = 1, uₙ₊₁ = 2uₙ+3. Tính u₄.','29','Lặp công thức đúng ba lần.','u₂ = 2×1+3 = 5, u₃ = 2×5+3 = 13, u₄ = 2×13+3 = 29.')
ask(6,3,'Thư viện xếp 9 cuốn ở ngăn đầu, mỗi ngăn sau thêm 3 cuốn. Có tổng bao nhiêu cuốn trên 10 ngăn?','225','Tìm số cuốn ngăn thứ 10.','Dãy có d = 3 nên u₁₀ = 9+9×3 = 36. Tổng S₁₀ = 10(9+36)/2 = 225 cuốn.')
ask(7,3,'Một mô hình có 160 ô sáng ban đầu. Sau mỗi nhịp còn một nửa số ô sáng. Nhịp thứ mấy còn đúng 10 ô?','4','Ban đầu là nhịp 0.','Gọi số nhịp là n. Giải 160×(1/2)ⁿ = 10, tức 2ⁿ = 16 = 2⁴. Vậy sau 4 nhịp còn 10 ô.')
ask(8,3,'Mẫu có 40 số, nhóm [10,20) chiếm 35%. Nhóm này đóng góp bao nhiêu vào tổng Σfᵢcᵢ?','210','Tìm tần số và trung điểm rồi nhân.','Tần số nhóm là 40×0,35 = 14. Giá trị đại diện là (10+20)/2 = 15 nên phần đóng góp bằng 14×15 = 210.')
ask(9,3,'Ba nhóm [0,10), [10,20), [20,30) có tần số 2, 5, 3. Tính trung bình ghép nhóm.','16','Lấy trung điểm từng nhóm.','Tổng tần số là 10. Trung điểm lần lượt là 5, 15, 25. Trung bình bằng (2×5+5×15+3×25)/10 = 160/10 = 16.')
ask(9,3,'Các nhóm [0,4), [4,8), [8,12) có tần số 3, 8, 5. Nội suy trung vị.','6,5|6.5|13/2','Vị trí giữa nằm trong nhóm thứ hai.','N = 16 nên N/2 = 8. Tích lũy 3 rồi 11 nên L = 4, F = 3, f = 8, h = 4. Me = 4+4(8−3)/8 = 6,5, thuộc [4,8).')
ask(9,3,'Các nhóm [0,5), [5,10), [10,15) có tần số 2, 8, 4. Ước lượng mốt.','8','Lấy chênh lệch của tần số đỉnh với hai nhóm kề.','Nhóm giữa có tần số lớn nhất. d₁ = 8−2 = 6, d₂ = 8−4 = 4. Mo = 5+5×6/(6+4) = 8, nằm trong nhóm giữa.')
ask(10,3,'Cho chóp S.ABCD có đáy lồi, O = AC ∩ BD. Tìm giao điểm của đường AC với (SBD).','O','Giao tuyến của mặt đáy với (SBD) là gì?','Vì S ngoài đáy nên (SBD) cắt đáy theo BD. Đường AC nằm trong đáy và cắt BD tại O. Vậy AC ∩ (SBD) = {O}.',['S','A','D'])
ask(11,3,'Tứ diện ABCD có M,N lần lượt là trung điểm AB, AC và P,Q lần lượt là trung điểm DB, DC. Quan hệ giữa MN và PQ?','Song song','Tìm cạnh chung của hai tam giác tương ứng.','Trong ABC, MN ∥ BC. Trong DBC, PQ ∥ BC. Hai đường phân biệt vì thuộc hai mặt khác nhau và không nằm trên BC. Vậy MN ∥ PQ.',['Trùng nhau','Chéo nhau','Cắt nhau'])
ask(12,3,'Cho hình chóp S.ABCD có đáy hình bình hành. Chứng minh AB ∥ (SCD).','AB ∥ (SCD)','Dùng giao tuyến của (SCD) với mặt đáy.','Vì ABCD là hình bình hành nên AB ∥ CD. Hai mặt đáy và (SCD) cắt nhau theo CD nên A không thuộc (SCD). Vậy AB không nằm trong (SCD), lại song song với CD nằm trong mặt này. Theo dấu hiệu đường song song mặt, AB ∥ (SCD).','essay')
ask(13,3,'Ba mặt phẳng song song cắt hai cát tuyến theo cùng thứ tự A,B,C và D,E,F. Cho AB = 4, BC = 6, DE = 10 (cm). Tính EF theo cm.','15','Lập tỉ lệ giữa các đoạn tương ứng.','Theo Thalès trong không gian, AB/BC = DE/EF. Vậy 4/6 = 10/EF, suy ra EF = 10×6/4 = 15 cm.')
ask(14,3,'M nằm trong đoạn AB với AM = 2MB. Sau phép chiếu song song, A′B′ = 12 cm. Tính A′M′ theo cm.','8','Phép chiếu bảo toàn tỉ số trên cùng đường khi ảnh không co.','A′B′ khác 0 nên A′M′/A′B′ = AM/AB = 2/3. Nhân 12 cm cho 2/3 được 8 cm.')
ask(15,3,'Tính tổng vô hạn 12 − 6 + 3 − 1,5 + …, biết đây là cấp số nhân.','8','Giữ dấu của công bội.','q = −6/12 = −1/2 thỏa |q| < 1. Do đó S = 12/(1−(−1/2)) = 12/(3/2) = 8.')
ask(16,3,'Tính lim(x→−2) (x²−4)/(x+2).','-4|−4','Dùng hiệu hai bình phương.','Khi x ≠ −2, tử bằng (x−2)(x+2), rút gọn còn x−2. Hàm này liên tục tại −2 nên giới hạn bằng −2−2 = −4.')
ask(16,3,'Tính lim(x→0) (√(9+x)−3)/x.','1/6','Nhân liên hợp của tử.','Gần 0, căn xác định. Với x ≠ 0, nhân cả tử và mẫu với √(9+x)+3, được x/[x(√(9+x)+3)] = 1/(√(9+x)+3). Thế x = 0 thu được 1/6.')
ask(17,3,'Cho f(x) = 3x+1 nếu x < 2 và f(x) = mx−1 nếu x ≥ 2. Tìm m để f liên tục tại 2.','4','So khớp hai nhánh tại 2.','Giới hạn trái là 3×2+1 = 7. Giới hạn phải và f(2) đều bằng 2m−1. Giải 2m−1 = 7 được m = 4.')

ask(2,4,'Tìm giá trị lớn nhất của 3sin x + 4cos x với x thực.','5','Chọn góc α có cos α = 3/5 và sin α = 4/5.','Vì (3/5)²+(4/5)² = 1 nên tồn tại góc α như gợi ý. Tổng bằng 5sin(x+α) ≤ 5. Tại x = π/2−α dấu bằng xảy ra nên 5 là giá trị lớn nhất.')
ask(4,4,'Trên [0,2π), phương trình sin 2x = cos x có bao nhiêu nghiệm phân biệt?','4','Chuyển vế rồi đặt cos x làm nhân tử chung.','2sin x cos x−cos x = 0 ⇔ cos x(2sin x−1) = 0. Nhánh cos x = 0 cho π/2, 3π/2. Nhánh sin x = 1/2 cho π/6, 5π/6. Bốn nghiệm khác nhau đều thuộc khoảng yêu cầu.')
ask(5,4,'Cho u₁ = 5 và uₙ₊₁ = 2uₙ−3. Tính u₁₀ bằng cách chuyển về cấp số nhân.','1027','Đặt vₙ = uₙ−3.','vₙ₊₁ = 2uₙ−6 = 2vₙ và v₁ = 2. Vậy v₁₀ = 2×2⁹ = 1024. Cộng lại 3 được u₁₀ = 1027.')
ask(6,4,'Một cấp số cộng có S₅ = 35 và S₁₀ = 120. Tìm u₁.','3','Chia mỗi tổng cho số số hạng để tìm giá trị trung bình.','S₅/5 = u₁+2d = 7. S₁₀/10 = u₁+4,5d = 12. Lấy hiệu được 2,5d = 5 nên d = 2. Thế ngược được u₁ = 7−4 = 3.')
ask(9,4,'Các nhóm [0,10), [10,20), [20,30) có tần số 4, m, 8. Trung vị nội suy là 17. Tìm m.','10','Dùng N = m+12 và nhóm chứa 17.','Nhóm giữa có L = 10, h = 10, F = 4. Suy ra 17 = 10+10[(m+12)/2−4]/m = 15+20/m. Vậy m = 10. Kiểm tra N/2 = 11, nằm sau 4 và trước 14 nên đúng nhóm.')
ask(10,4,'Cho tứ diện ABCD. M,N là trung điểm AB, CD. Gọi G là trung điểm MN. Tìm giao điểm AG với (BCD) và chứng minh vị trí vừa tìm.','Trọng tâm tam giác BCD','Trong (ABN), lấy I = AG ∩ BN. Kẻ đường qua M song song AI cắt BN tại K.','Vì G nằm trong tam giác ABN nên tia AG cắt BN tại I. Trong tam giác ABI, M là trung điểm AB và MK ∥ AI nên K là trung điểm BI. Trong tam giác NMK, G là trung điểm NM và GI ∥ MK nên I là trung điểm NK. Suy ra BK = KI = IN, tức BI = 2IN. Do N là trung điểm CD, I là trọng tâm tam giác BCD. A ngoài (BCD), I thuộc (BCD) nên I là giao điểm duy nhất.','essay')
ask(13,4,'Trong chóp S.ABCD có đáy là hình bình hành, gọi M,N,P lần lượt là trung điểm SA, SB, SC. Xác định thiết diện của (MNP) và tỉ số diện tích thiết diện so với đáy.','Hình bình hành, tỉ số 1/4','Tìm trung điểm cạnh SD rồi vận dụng đường trung bình trong từng mặt bên.','Gọi Q là trung điểm SD. Trong các mặt bên, MN ∥ AB, NP ∥ BC, PQ ∥ CD, QM ∥ DA, độ dài bằng nửa cạnh tương ứng. Do AB ∥ CD nên MN và PQ song song, suy ra Q thuộc (MNP). Tương tự NP ∥ QM. Mặt cắt là hình bình hành MNPQ. Các cạnh tương ứng song song và bằng nửa, vì vậy hai hình đồng dạng với tỉ số 1/2. Tỉ số diện tích bằng (1/2)² = 1/4.','essay')
ask(15,4,'Tính lim(n→+∞) [√(4n²+3n)−2n].','3/4|0.75|0,75','Khử hiệu hai đại lượng vô hạn bằng liên hợp.','Nhân liên hợp được 3n/(√(4n²+3n)+2n). Vì n > 0, chia tử mẫu cho n được 3/(√(4+3/n)+2). Mẫu tiến tới 4 nên giới hạn là 3/4.')
ask(16,4,'Tính lim(x→−∞) [√(x²−6x)+x].','3','Nhân liên hợp và chia mẫu cho −x.','Biểu thức bằng −6x/(√(x²−6x)−x) với x < 0. Vì √(x²) = −x, chia tử mẫu cho −x được 6/(√(1−6/x)+1). Mẫu tiến tới 2, nên giới hạn là 3.')
ask(17,4,'Chứng minh phương trình x³−4x+1 = 0 có ba nghiệm thực phân biệt.','Ba nghiệm trong (−3,−2), (0,1), (1,2)','Tính dấu tại −3, −2, 0, 1, 2.','Đặt f(x) = x³−4x+1, liên tục trên ℝ vì là đa thức. Ta có f(−3) = −14, f(−2) = 1, f(0) = 1, f(1) = −2, f(2) = 1. Hai đầu mỗi đoạn [−3,−2], [0,1], [1,2] trái dấu nên có nghiệm trong mỗi khoảng mở tương ứng. Ba khoảng rời nhau, do đó có ít nhất ba nghiệm khác nhau. Đa thức bậc ba có nhiều nhất ba nghiệm nên kết luận được đúng ba nghiệm.','essay')
register('math',lessons,questions)
})()
