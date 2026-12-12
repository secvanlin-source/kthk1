(()=>{
const lessons=[],qs=[]
function lesson(lab,title,intro,core,formula,method,example,trap,advanced){
 const n=lessons.length+1
 lessons.push({id:'p'+n,chapter:n<=7?'I. Dao động':'II. Sóng',title:'Bài '+n+' · '+title,intro,core,formula,method,example,trap,advanced,lab})
}
lesson('motion','Dao động điều hòa',
'Kéo một vật gắn lò xo rồi buông. Vật vượt qua vị trí cân bằng vì đã có vận tốc, sau đó lò xo kéo vật trở lại. Cứ thế, nó đi qua đi lại quanh vị trí cân bằng.',
'Dao động cơ là chuyển động qua lại quanh một vị trí cân bằng. Nếu trạng thái chuyển động lặp lại sau những khoảng thời gian bằng nhau, dao động là tuần hoàn. Dao động điều hòa có li độ biến thiên theo hàm cos hoặc sin của thời gian.\nLi độ x là tọa độ có dấu tính từ vị trí cân bằng. Biên độ A là độ lớn li độ cực đại. Pha θ quyết định cả vị trí và chiều chuyển động.',
'x = A cos(ωt + φ) với A > 0, ω > 0. x và A cùng đơn vị dài, t tính bằng s, ω tính bằng rad/s. φ là pha lúc t = 0, tính bằng rad.',
'Đưa biểu thức về cos với hệ số dương. Đọc hệ số ngoài cos, hệ số của t và phần pha còn lại. Thay t vào pha trước khi bấm cos ở chế độ RAD.',
'x = 6 cos(2πt + π/3) cm. Lúc đầu θ = π/3 nên x₀ = 6 × 1/2 = 3 cm. Sau 1/3 s, θ = π nên x = −6 cm, vật đến biên âm.',
'Khoảng cách hai biên bằng 2A. Li độ âm chỉ cho biết phía của vật so với gốc, chưa cho biết vật đang đi theo chiều nào.',
'Mở rộng · Với đồ thị tọa độ y từ 2 đến 10 cm, gốc đo không trùng cân bằng. Tìm ycb = (10 + 2)/2 = 6 cm và A = (10 − 2)/2 = 4 cm. Li độ x = y − 6 cm nếu y đo bằng cm.')
lesson('motion','Chu kì, tần số và pha',
'Hãy bấm giờ từ lúc vật đi qua gốc theo chiều dương đến khi nó lại đi qua gốc theo đúng chiều đó. Khoảng thời gian ngắn nhất vừa đo là một chu kì.',
'T là thời gian ngắn nhất để lặp lại trạng thái. Tần số f đếm số dao động trọn vẹn trong một giây. Một vòng pha ứng với 2π rad. Hai dao động cùng tần số có hiệu pha không đổi. Cùng pha nếu hiệu pha bằng 2kπ, ngược pha nếu bằng (2k + 1)π, vuông pha nếu bằng π/2 + kπ, k nguyên.',
'f = N/Δt = 1/T (Hz), ω = 2πf = 2π/T (rad/s), Δθ = ωΔt (rad). N là số chu kì trong thời gian Δt (s).',
'Đọc T từ khoảng ngang giữa hai đỉnh kề nhau. Khi lập phương trình, tính cos φ = x₀/A. Dùng chiều đi để chọn dấu của sin φ vì v₀ = −ωA sin φ.',
'Vật có A = 4 cm, T = 2 s, lúc đầu ở x = 2 cm và đi theo chiều âm. Suy ra ω = π rad/s và cos φ = 1/2. Vì v₀ < 0 nên sin φ > 0. Chọn φ = π/3. Vậy x = 4 cos(πt + π/3) cm.',
'Hai lần liên tiếp đi qua gốc cách nhau T/2. Nếu đo từ đỉnh thứ nhất đến đỉnh thứ sáu, chỉ có 5 khoảng.',
'Mở rộng · Với hai dao động cùng ω, đỉnh của x₂ đến muộn hơn đỉnh tương ứng của x₁ một khoảng T/6 thì x₂ trễ pha ωT/6 = π/3 so với x₁, xét theo modulo 2π.')
lesson('motion','Vận tốc và gia tốc',
'Vật chạy nhanh nhất khi qua gốc, nơi lực kéo về tức thời bằng không. Ở biên vật dừng trong chốc lát, nhưng lực kéo về lại lớn nhất.',
'Vận tốc là độ dốc của đồ thị x theo t. Gia tốc là độ dốc của đồ thị v theo t. Với θ = ωt + φ, v sớm pha π/2 so với x, a sớm pha π/2 so với v và ngược pha với x. Gia tốc luôn hướng về vị trí cân bằng khi x ≠ 0.',
'v = −ωA sin θ (m/s), a = −ω²x (m/s²) nếu x, A đo bằng m. |v|max = ωA, |a|max = ω²A. Hệ thức độc lập thời gian v² = ω²(A² − x²).',
'Biết vị trí thì tính ngay a. Để tìm v, tính độ lớn bằng hệ thức độc lập thời gian rồi gắn dấu dựa vào chiều chuyển động. Vật nhanh dần khi v và a cùng dấu.',
'A = 5 cm, ω = 4 rad/s. Ở x = −3 cm, vật đang về gốc nên v > 0. Ta có v = 4√(25 − 9) = 16 cm/s, a = −16 × (−3) = 48 cm/s². Cả hai dương nên vật nhanh dần.',
'Vận tốc cực đại là +ωA. Tốc độ cực đại đạt ở cả hai chiều qua gốc. Gia tốc âm chưa chắc là chậm dần.',
'Mở rộng · Đồ thị a theo x là đoạn thẳng qua gốc, hệ số góc −ω² khi dùng cùng đơn vị dài. Đồ thị v theo x là ellipse vì (x/A)² + (v/ωA)² = 1.')
lesson('motion','Quãng đường và thời gian',
'Đi từ nhà đến trường rồi quay về, độ dịch chuyển bằng 0 nhưng quãng đường vẫn khác 0. Với dao động, mỗi lần vật đổi chiều ở biên là một lần cần tách hành trình.',
'Một chu kì đi được 4A, một nửa chu kì đi được 2A từ mọi pha ban đầu. Đi từ gốc tới biên gần nhất mất T/4. Tốc độ trung bình bằng tổng quãng đường chia cho thời gian. Vận tốc trung bình dùng độ dịch chuyển có dấu.',
'Δt = Δθ/ω với Δθ là góc quét dương (rad). Trong một chu kì, tốc độ trung bình = 4A/T, vận tốc trung bình = 0.',
'Vẽ vòng tròn bán kính A. Góc tăng ngược chiều kim đồng hồ. Nửa trên ứng với v âm, nửa dưới ứng với v dương. Tách các đoạn T/2 trước, rồi tìm các biên vật chạm trong phần thời gian dư.',
'x = 4 cos(πt) cm. Từ t = 0 đến 4/3 s, pha đi từ 0 đến 4π/3. Vật từ 4 tới −4 rồi về −2 cm. Quãng đường = 8 + 2 = 10 cm. Độ dịch chuyển = −2 − 4 = −6 cm.',
'Trong T/4 tùy ý, quãng đường có thể khác A. Vật đi từ x = A/√2 tới −A/√2 qua gốc trong T/4 sẽ đi được A√2.',
'Mở rộng · Trong thời gian τ ≤ T/2, quãng đường lớn nhất khi đoạn pha đối xứng qua lần qua gốc, Smax = 2A sin(ωτ/2). Nhỏ nhất khi đối xứng qua lần chạm biên, Smin = 2A[1 − cos(ωτ/2)].')
lesson('motion','Động năng và thế năng',
'Khi vật đi từ biên về gốc, lò xo truyền năng lượng cho chuyển động. Đến gốc, vật đạt tốc độ lớn nhất rồi lại đổi động năng thành thế năng.',
'Xét hệ dao động điều hòa không hao phí, chọn mốc thế năng tại cân bằng. Cơ năng không đổi. Thế năng tỉ lệ với bình phương li độ nên tại x và −x vật có cùng thế năng. Động năng và thế năng cùng lặp sau T/2.',
'Wđ = mv²/2, Wt = mω²x²/2, W = Wđ + Wt = mω²A²/2 (J). m tính bằng kg, x và A bằng m, v bằng m/s. Lò xo lí tưởng có k = mω² (N/m).',
'Chỉ hỏi tỉ lệ thì dùng Wt/W = (x/A)² và Wđ/W = 1 − (x/A)². Khi hỏi giá trị tuyệt đối hãy đổi về SI.',
'm = 0,2 kg, ω = 10 rad/s, A = 0,1 m. W = 0,2 × 100 × 0,01/2 = 0,1 J. Tại x = 0,05 m, Wt = W/4 = 0,025 J nên Wđ = 0,075 J.',
'Giảm biên độ còn một nửa làm cơ năng cùng hệ còn một phần tư. Tại biên động năng bằng 0 nhưng cơ năng vẫn còn nguyên.',
'Mở rộng · Wt = W cos²θ = W(1 + cos 2θ)/2. Do đó tần số biến thiên của thế năng là 2f và giá trị trung bình trong một chu kì là W/2.')
lesson('res','Tắt dần, cưỡng bức và cộng hưởng',
'Buông một chiếc xích đu, nó sẽ chậm dần vì mất năng lượng. Đẩy lặp lại đúng nhịp giúp nó lên cao vì năng lượng được bổ sung đều đặn.',
'Dao động tự do diễn ra theo đặc tính riêng của hệ. Lực cản tiêu hao cơ năng khiến biên độ giảm dần. Dao động cưỡng bức ổn định có tần số bằng tần số ngoại lực tuần hoàn. Biên độ phụ thuộc độ mạnh của lực, lực cản và độ lệch tần số.',
'Cộng hưởng xảy ra khi biên độ cưỡng bức đạt cực đại theo tần số kích thích. Với lực cản nhỏ, f kích thích ≈ f riêng, cùng đơn vị Hz.',
'Tìm tần số riêng từ chu kì, rồi quy đổi nhịp tác động về Hz. So sánh ở cùng độ lớn ngoại lực. Trên đồ thị biên độ theo tần số, đọc hoành độ đỉnh.',
'Tác động lặp sau mỗi 0,5 s nên f = 2 Hz. Trong hai hệ có f riêng 2 và 5 Hz, lực cản đều rất nhỏ và điều kiện khác tương tự, hệ 2 Hz gần cộng hưởng hơn.',
'Tần số dao động ổn định đi theo ngoại lực ngay cả khi ở xa cộng hưởng. Không phải cứ có ngoại lực tuần hoàn là có cộng hưởng.',
'Mở rộng · Mô hình x″ + 2βx′ + ω₀²x = F₀ cos(Ωt)/m cho biên độ ổn định B = (F₀/m)/√[(ω₀² − Ω²)² + 4β²Ω²]. Đỉnh ở Ω = √(ω₀² − 2β²) khi β < ω₀/√2. Lực cản làm đỉnh thấp và dịch sang trái.')
lesson('motion','Con lắc và bài toán năng lượng',
'Cùng một lò xo, vật nặng hơn đổi chiều chậm hơn. Với con lắc đơn, dây dài hơn làm thời gian đung đưa dài hơn.',
'Con lắc lò xo lí tưởng có lực kéo về −kx khi x đo từ vị trí cân bằng. Con lắc đơn gồm vật nhỏ treo trên dây nhẹ, không dãn. Khi góc nhỏ, lực theo tiếp tuyến gần tỉ lệ với độ lệch cung nên có thể coi dao động là điều hòa.',
'Bổ trợ · Lò xo T = 2π√(m/k), W = kA²/2. Con lắc đơn góc nhỏ T ≈ 2π√(ℓ/g). Dùng m (kg), k (N/m), chiều dài ℓ (m), g (m/s²), T (s).',
'Xác định loại con lắc và điều kiện. So sánh hai chu kì bằng tỉ số để khử hằng số. Với bài năng lượng, lập phương trình trước khi thay số.',
'Lò xo k = 50 N/m có W = 0,04 J. Suy ra A = √(2W/k) = 0,04 m. Khi Wđ = 3Wt, có W = 4Wt nên |x| = A/2 = 2 cm. Có hai vị trí đối xứng.',
'Khối lượng không xuất hiện trong chu kì con lắc đơn lí tưởng góc nhỏ. Lò xo thẳng đứng có thể còn dãn ở vị trí cân bằng.',
'Mở rộng · Con lắc đơn thả từ góc α₀. Bảo toàn cơ năng, chọn mốc tại đáy, ta có v² = 2gℓ(cos α − cos α₀). Hệ thức này không cần góc nhỏ khi dây luôn căng và bỏ qua lực cản.')
lesson('wave','Mô tả sóng',
'Nhìn một gợn sóng chạy dọc dây. Điểm đánh dấu trên dây nhấp nhô tại chỗ trong khi đỉnh sóng đã chạy xa. Hai chuyển động này có tốc độ khác nhau.',
'Sóng cơ là sự lan truyền dao động cơ trong môi trường vật chất. Biên độ A là độ lệch cực đại của một phần tử. Bước sóng λ là quãng đường sóng truyền trong một chu kì, cũng là khoảng cách ngắn nhất giữa hai điểm cùng pha trên phương truyền sóng hình sin.',
'λ = vT = v/f (m) với v là tốc độ truyền (m/s), T chu kì (s), f tần số (Hz). Sóng hình sin truyền theo +x có u = A cos[2π(t/T − x/λ) + φ].',
'Trục ngang là thời gian thì đo khoảng hai đỉnh để lấy T. Trục ngang là vị trí thì đo để lấy λ. Khi đổi môi trường, f do nguồn quyết định còn v và λ có thể đổi.',
'Ảnh chụp có 5 đỉnh liên tiếp trải dài 80 cm, nên λ = 80/4 = 20 cm. Một điểm thực hiện 10 dao động trong 2 s, f = 5 Hz. Vậy v = 0,2 × 5 = 1 m/s.',
'Một điểm có li độ bằng 0 chưa chắc là nút. Cũng không thể kết luận hai điểm cùng pha chỉ vì có cùng li độ tức thời.',
'Mở rộng · Với sóng truyền không biến dạng theo +x, vận tốc phần tử bằng −v lần độ dốc theo x của đường u(x). Vì vậy đoạn đang dốc xuống chuyển động lên. Đảo hướng truyền thì đổi dấu quy tắc.')
lesson('wave','Phương dao động và năng lượng sóng',
'Rung đầu dây lên xuống cho các điểm trên dây chuyển động ngang với hướng lan truyền. Nén giãn lò xo dọc trục lại làm các vòng dao động dọc theo hướng truyền.',
'Sóng ngang có phương dao động vuông góc phương truyền, sóng dọc có hai phương trùng nhau. Âm trong không khí là sóng dọc gồm vùng nén và giãn. Sóng cơ mang năng lượng và không truyền qua chân không. Hạt môi trường dao động quanh vị trí cân bằng trong mô hình sóng nhỏ.',
'Cường độ I = P/S (W/m²) khi công suất trung bình P (W) phân bố đều qua diện tích S (m²) vuông góc tia truyền. Nguồn điểm đẳng hướng không tổn hao có S = 4πr², r tính bằng m.',
'Xác định phương chuyển động của phần tử rồi so với phương truyền. Với bài cường độ, kiểm tra dạng mặt sóng và điều kiện hao phí trước khi áp dụng tỉ lệ.',
'Ở cách nguồn điểm 2 m có I = 12 W/m². Đi ra 6 m, bán kính gấp 3 nên cùng công suất trải trên diện tích gấp 9. I mới = 12/9 ≈ 1,33 W/m².',
'Đừng đồng nhất cường độ với công suất. Không áp dụng định luật nghịch đảo bình phương cho mọi loại sóng, chẳng hạn sóng trên một dây.',
'Mở rộng · Trong cùng môi trường tuyến tính, cùng tần số và loại sóng, I tỉ lệ A². Nếu cường độ còn 1/9, biên độ còn 1/3.')
lesson('scope','Thực hành đo tần số âm',
'Micro biến dao động âm thành tín hiệu điện. Khoảng lặp của đường tín hiệu trên màn hình cho biết âm dao động nhanh đến mức nào.',
'Đọc thang thời gian mỗi ô ngang của máy hiện sóng. Hai mốc phải có cùng dạng tín hiệu và cùng chiều biến thiên sau một số chu kì nguyên. Nên đo nhiều chu kì, lặp phép đo rồi tính trung bình.',
'T = nτ/N, f = N/(nτ) (Hz). n là số ô trên N chu kì, τ là thời gian mỗi ô (s/ô). 1 ms = 10⁻³ s.',
'Quan sát tín hiệu ổn định, chọn mốc dễ đọc, đếm khoảng giữa các mốc. Chuyển ms sang s rồi tính từng f. Đối chiếu các lần đo và nêu nguồn sai số.',
'Bốn chu kì chiếm 8 ô với 0,5 ms/ô. Tổng thời gian = 4 ms. T = 1 ms nên f = 1000 Hz. Nếu chọn 5 đỉnh liên tiếp thì vẫn chỉ có 4 chu kì.',
'Thang dọc biểu diễn điện áp, không dùng để tính chu kì. Với dạng phức tạp, hai đỉnh nhỏ liên tiếp chưa chắc đánh dấu một lần lặp.',
'Mở rộng · Khi sai số đọc tổng thời gian là 0,1 ms, đo 1 ms có sai số tương đối khoảng 10%, đo 10 ms chỉ khoảng 1%. Đây là lí do đo trên nhiều chu kì.')
lesson('spectrum','Sóng điện từ',
'Sóng radio và ánh sáng nhìn thấy đều truyền qua khoảng không giữa các hành tinh. Chúng khác nhau ở tần số và bước sóng.',
'Sóng điện từ lan truyền điện trường và từ trường biến thiên. Với sóng phẳng trong chân không, điện trường, từ trường và phương truyền đôi một vuông góc. Theo tần số tăng dần là vô tuyến (gồm vi ba), hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X và gamma.',
'Trong chân không c = λf ≈ 3 × 10⁸ m/s. λ tính bằng m, f bằng Hz. 1 nm = 10⁻⁹ m, 1 MHz = 10⁶ Hz. Vùng thấy được khoảng 380–760 nm theo quy ước phổ thông.',
'Đổi đơn vị rồi tính λ hoặc f. Tần số càng lớn thì bước sóng trong chân không càng ngắn. So sánh với mốc phổ và lưu ý ranh giới có tính quy ước.',
'Sóng radio 100 MHz có f = 10⁸ Hz. Trong chân không λ = 3 × 10⁸/10⁸ = 3 m, lớn hơn rất nhiều bước sóng ánh sáng.',
'Trong môi trường có tốc độ v khác c, dùng λ = v/f. Ánh sáng đỏ có bước sóng dài hơn ánh sáng tím trong chân không.',
'Mở rộng · Tia X và gamma có vùng tần số chồng lấn. Nguồn gốc phát xạ giúp phân biệt chúng tốt hơn chỉ dựa vào bước sóng.')
lesson('interference','Giao thoa sóng và thí nghiệm Young',
'Hai gợn cùng nâng mặt nước tại một nơi sẽ làm mặt nước dâng cao hơn. Khi một gợn nâng còn gợn kia hạ, chúng có thể triệt tiêu nhau.',
'Hai nguồn kết hợp dao động cùng phương, cùng tần số và hiệu pha không đổi theo thời gian tạo được vân ổn định khi các sóng chồng chập. Với hai nguồn cùng pha, hiệu đường đi quyết định cực đại và cực tiểu. Cực tiểu chỉ triệt tiêu hẳn nếu hai biên độ bằng nhau.',
'Δd = |d₂ − d₁|. Cực đại khi Δd = kλ, cực tiểu khi Δd = (k + 1/2)λ với k = 0, 1, …\nYoung góc nhỏ, hai khe cùng pha cách nhau a, màn cách D ≫ a. Khoảng vân i = λD/a. Tính từ vân trung tâm, x sáng = mi, x tối = (m + 1/2)i, m nguyên. Đổi mọi độ dài về m trước khi tính.',
'Tính Δd/λ để nhận dạng. Với Young, vẽ trục có dấu qua vân trung tâm, xác định tọa độ từng vân rồi lấy trị tuyệt đối của hiệu. Thử thay λ ở mô phỏng Young trong phòng thực hành.',
'λ = 600 nm, D = 2 m, a = 1 mm. i = 600 × 10⁻⁹ × 2 / 10⁻³ = 1,2 mm. Vân sáng bậc 2 ở ±2,4 mm. Vân tối thứ hai mỗi phía ở ±1,8 mm.',
'N vân sáng liên tiếp chỉ tạo N − 1 khoảng vân. Đổi hai nguồn từ cùng pha sang ngược pha thì điều kiện cực đại và cực tiểu đổi chỗ.',
'Mở rộng · Hai sóng cùng biên độ A, nguồn cùng pha, cho biên độ tổng hợp 2A|cos(πΔd/λ)|. Trên đoạn nối hai nguồn dài L, đếm cực đại bên trong bằng số nguyên m thỏa −L < mλ < L.')
lesson('standing','Sóng dừng',
'Giữ một đầu dây cố định và quan sát sóng phản xạ gặp sóng tới. Có những điểm không bao giờ chuyển động, xen giữa là những điểm rung rất mạnh.',
'Hai sóng cùng tần số, cùng biên độ đi ngược chiều trên cùng một dây tạo sóng dừng. Nút có biên độ bằng 0, bụng có biên độ cực đại. Đầu cố định là nút, đầu tự do lí tưởng là bụng. Các điểm trong cùng một bó trừ nút dao động cùng pha, hai bó kề ngược pha.',
'Hai nút kề hoặc hai bụng kề cách λ/2. Nút và bụng kề cách λ/4. Hai đầu nút có L = nλ/2. Một đầu nút, một đầu bụng có L = (2n − 1)λ/4. n = 1, 2, … là số bụng. L và λ cùng đơn vị dài.',
'Xác định kiểu đầu dây. Vẽ từng phần tư bước sóng từ đầu cố định. Đếm bụng, suy ra λ rồi tính v = λf.',
'Dây dài 1,2 m hai đầu cố định có 3 bụng. 3λ/2 = 1,2 nên λ = 0,8 m. Nếu f = 50 Hz thì v = 40 m/s. Có 4 nút kể cả hai đầu.',
'Khi toàn dây đi qua vị trí cân bằng, ảnh tức thời là đường thẳng. Chỉ những điểm đứng yên mọi lúc mới là nút.',
'Mở rộng · Với gốc là nút, hai sóng thành phần biên độ A có thể cho u = 2A sin(2πx/λ) cos(2πft). Biên độ địa phương bằng 2A|sin(2πx/λ)|.')
lesson('young','Bài tập về sóng',
'Mỗi điểm trên sóng lặp lại chuyển động của điểm phía trước sau một khoảng trễ. So sánh khoảng trễ với chu kì giúp ta nhận ra quan hệ pha mà không cần viết cả phương trình.',
'Trên một tia truyền, hai điểm cách d có độ trễ d/v. Nếu d bằng số nguyên bước sóng thì chúng cùng pha, nếu bằng số lẻ nửa bước sóng thì ngược pha. Trong Young, hai tia tới cùng một điểm đã đi các quãng đường khác nhau, nên ta thay d bằng hiệu đường đi.',
'Độ lớn chênh lệch pha do truyền sóng Δθ = 2πd/λ = 2πfΔt (rad), xét modulo 2π. Trong Young, |Δd| ≈ a|x|/D khi góc nhỏ.',
'Phân biệt khoảng cách trên một tia với hiệu đường đi từ hai nguồn. Nếu đề chỉ cho quan hệ pha, cần xét cả họ nghiệm rồi dùng điều kiện về tốc độ hoặc số điểm xen giữa.',
'Hai điểm trên một tia cách 30 cm là cặp ngược pha gần nhau nhất. d = λ/2 nên λ = 60 cm. f = 5 Hz cho v = 0,6 × 5 = 3 m/s. Độ trễ = 0,3/3 = 0,1 s = T/2.',
'Nếu thiếu “gần nhau nhất”, khoảng cách ngược pha còn có thể là 3λ/2, 5λ/2,… Đừng tự gán k = 0.',
'Mở rộng · Trong Young với hai màu, hai vân sáng trùng khi m₁λ₁ = m₂λ₂. Ví dụ 450 và 600 nm có tỉ lệ 3/4, trùng lần đầu mỗi phía ở bậc 4 của 450 nm và bậc 3 của 600 nm.')
lesson('air','Thực hành đo tốc độ truyền âm',
'Độ dài cột khí thay đổi làm âm lúc to, lúc nhỏ. Hai lần cộng hưởng liền nhau cách nhau nửa bước sóng theo chiều dài cột khí.',
'Với một đầu kín, một đầu hở, phần tử không khí có nút li độ ở đầu kín và gần bụng li độ ở đầu hở. Tại cùng tần số, độ dài cộng hưởng lí tưởng lần lượt là λ/4, 3λ/4, 5λ/4,…',
'λ = 2(L₂ − L₁) và v = 2f(L₂ − L₁) (m/s) cho hai độ dài cộng hưởng liên tiếp L₂ > L₁ (m), f (Hz) cố định.',
'Đọc vị trí âm to nhất trên cùng thang đo. Lấy hiệu hai độ dài kề, đổi đơn vị, tính tốc độ. Lặp phép đo và so sánh kết quả giữa các cặp.',
'Với f = 500 Hz, L₁ = 16,4 cm và L₂ = 50,4 cm. Hiệu là 34 cm. λ = 0,68 m nên v = 500 × 0,68 = 340 m/s.',
'Không lấy λ = L₂ − L₁. Cộng hưởng đầu tiên và thứ ba cách nhau hai khoảng, phải chia cho 2 trước khi áp dụng công thức hai vị trí kề.',
'Mở rộng · Nếu hiệu chỉnh đầu hở e gần như không đổi, Lₙ + e = (2n − 1)λ/4. Lấy hiệu hai lần đo khử e. Đồ thị Lₙ theo n có hệ số góc λ/2.')
function batch(level,rows){
 for(let line of rows.trim().split('\n')){
 let [p,q,a,hint,solution]=line.split('~')
 let options=a.split(';'),answer=options[0],type='Trắc nghiệm'
 if(options.length===1){options=undefined;type='Trả lời ngắn'}
 else if(answer==='*'){type='Tự luận';options=undefined;answer=a.slice(2)}
 else if(options.length===2){type='Đúng/sai'}
 if(options){let i=(Math.floor(997*Math.abs(Math.sin((qs.length+1)*32.1))))%options.length;options.unshift(...options.splice(i))}
 qs.push({id:'P'+(qs.length+1),lesson:'p'+p,level,q,answer,hint,solution,type,options})
 }
}
batch(1,`
1~Một vật có x = 3 cos(5t − 2) cm. Biên độ bằng bao nhiêu?~3 cm;5 cm;−2 cm;6 cm~Tìm hệ số ngoài cos.~Cos nằm trong [−1, 1], nên x từ −3 tới 3 cm. Li độ lớn nhất về độ lớn là 3 cm. Số 5 là tần số góc.
1~Dấu hiệu đủ để kết luận một vật đang dao động điều hòa là gì?~Li độ có dạng 2 sin(3t) cm;Vật qua gốc nhiều lần;Vật chuyển động tuần hoàn;Vật có tốc độ không đổi~Xét dạng hàm theo thời gian.~Hàm sin có biên độ và tần số góc không đổi đúng theo định nghĩa. Chỉ biết chuyển động lặp lại thì chưa biết dạng li độ.
2~Trong x = 6 cos(8πt − π/6) mm, pha ban đầu là gì?~−π/6 rad;8π rad;6 rad;π/6 rad~Đặt t = 0 trong pha.~Pha bằng 8πt − π/6. Tại mốc thời gian đầu, phần chứa t mất đi và còn −π/6 rad.
2~Một hertz tương ứng với đại lượng nào?~Một chu kì mỗi giây;Một radian mỗi giây;Một mét mỗi giây;Một giây mỗi chu kì~Phân biệt tần số và chu kì.~f đếm số dao động trọn vẹn trên một đơn vị thời gian. Một vòng mỗi giây là 1 Hz, tương ứng ω = 2π rad/s.
3~Trong dao động điều hòa, đại lượng nào ngược pha với li độ?~Gia tốc;Vận tốc;Thế năng;Động năng~Tìm hệ số nhân với x âm.~a = −ω²x = ω²A cos(θ + π), nên lệch π so với x. Vận tốc chỉ sớm π/2. Hai dạng năng lượng có tần số gấp đôi.
3~Vật dao động điều hòa đang ở biên dương. Vận tốc tức thời bằng bao nhiêu?~0;ωA;−ωA;ωA/2~Biên là nơi đổi chiều.~Thay x = A vào v² = ω²(A² − x²), ta được v² = 0. Lúc này gia tốc lại có độ lớn cực đại.
4~Một vật điều hòa biên độ A đi bao xa trong đúng một chu kì?~4A;2A;A;0~Tưởng tượng xuất phát từ biên âm.~Từ −A tới A đi 2A. Trở về biên âm thêm 2A. Tổng 4A không phụ thuộc pha ban đầu do tốc độ lặp theo chu kì.
5~Chọn mốc thế năng ở cân bằng. Tại đâu động năng của hệ điều hòa lớn nhất?~x = 0;x = A;x = −A;|x| = A/2~Cơ năng không đổi.~Thế năng tỉ lệ x² và nhỏ nhất tại gốc. Động năng là phần còn lại của cơ năng nên đạt cực đại tại đó.
6~Đại lượng nào giảm dần theo thời gian trong dao động tắt dần thông thường?~Biên độ;Khối lượng;Li độ có dấu;Độ cứng lò xo~Quan sát đường bao qua các đỉnh.~Lực cản làm mất dần cơ năng nên các đỉnh ngày càng thấp về độ lớn. Li độ có dấu vẫn tăng giảm luân phiên.
6~Sau khi hết giai đoạn quá độ, hệ tuyến tính chịu lực F = F₀ cos(12πt) có tần số cưỡng bức nào?~6 Hz;12 Hz;12π Hz;Phải biết tần số riêng~Tần số ổn định theo ngoại lực.~Ω = 12π rad/s. Chia cho 2π được 6 Hz. Tần số riêng ảnh hưởng mạnh đến biên độ, không quyết định tần số ổn định.
7~Với lò xo lí tưởng, biểu thức nào cho cơ năng khi biên độ là A và mốc thế năng tại cân bằng?~kA²/2;kA;kA²;k/A~Xét ở biên.~Ở x = A, vật dừng tức thời nên toàn bộ cơ năng là thế năng kA²/2. Đơn vị (N/m) × m² là J.
8~Khoảng cách ngắn nhất giữa hai đỉnh liên tiếp trên ảnh sóng hình sin theo vị trí là gì?~Bước sóng;Chu kì;Nửa bước sóng;Biên độ~Đọc đơn vị trên trục ngang.~Hai đỉnh kề lệch đúng một chu kì pha trong không gian, tức λ. Chu kì có đơn vị thời gian.
9~Âm lan trong không khí thuộc loại sóng cơ nào?~Sóng dọc;Sóng ngang;Sóng điện từ;Chỉ có thể là sóng dừng~Xét chuyển động nén và giãn.~Các phân tử khí rung qua lại dọc phương truyền, tạo vùng nén rồi giãn. Bởi vậy đây là sóng dọc.
9~Cường độ sóng đo trong SI bằng đơn vị nào?~W/m²;W;J/m;N/m~Công suất trên diện tích.~I = P/S với P đo bằng watt, S bằng mét vuông. Đơn vị thu được là W/m².
10~Muốn đo chu kì bằng máy hiện sóng, em cần đọc thang nào?~Thời gian mỗi ô ngang;Điện áp mỗi ô dọc;Công suất loa;Độ lớn li độ~Chu kì là khoảng thời gian.~Đo số ô ngang giữa hai lần lặp rồi nhân thời gian mỗi ô. Thang dọc chỉ cho độ lớn tín hiệu.
11~Loại sóng nào truyền được qua chân không?~Sóng radio;Siêu âm;Âm nghe được;Sóng trên dây~Sóng cơ cần môi trường vật chất.~Radio là sóng điện từ. Ba loại còn lại cần các phần tử môi trường truyền dao động nên không đi qua chân không.
11~Trong chân không, bức xạ nào có bước sóng ngắn nhất trong bốn lựa chọn?~Tia X;Hồng ngoại;Ánh sáng đỏ;Vô tuyến~Tần số lớn ứng với bước sóng ngắn.~Theo tần số tăng dần có vô tuyến, hồng ngoại, đỏ rồi tia X. Vì λ = c/f, tia X có λ nhỏ nhất trong nhóm.
12~Hai nguồn kết hợp cùng pha, cùng biên độ. Một điểm cách đều hai nguồn nhận giao thoa gì?~Cực đại;Cực tiểu;Luôn đứng yên;Không có giao thoa~Tính hiệu đường đi.~Hiệu đường đi bằng 0 = 0λ nên hai sóng tới cùng pha. Biên độ cộng lại cho cực đại, dù có thời điểm li độ bằng 0.
13~Khoảng cách từ một nút tới bụng gần nhất trên dây có sóng dừng là gì?~λ/4;λ/2;λ;2λ~Bụng nằm giữa hai nút kề.~Hai nút kề cách λ/2. Lấy một nửa đoạn đó được λ/4.
15~Trong ống có một đầu bịt kín, đầu kín lí tưởng là gì đối với li độ của không khí?~Nút;Bụng;Lúc là nút lúc là bụng;Không liên quan sóng dừng~Không khí bị chặn ở thành cứng.~Phần tử khí ngay sát đầu kín không thể dao động dọc qua thành, nên có biên độ li độ bằng 0. Ở đây biên độ áp suất lại lớn.
`)
batch(2,`
1~Đồ thị tọa độ điều hòa có hai cực trị 9 cm và −3 cm. Tọa độ cân bằng tính bằng cm là bao nhiêu?~3~Lấy trung điểm của hai biên.~ycb = [9 + (−3)]/2 = 3 cm. Kiểm tra hai biên cùng cách vị trí này 6 cm, đó mới là biên độ.
2~Hai lần liên tiếp một vật điều hòa qua gốc theo chiều âm cách nhau 0,4 s. Tần số là bao nhiêu?~2,5 Hz;1,25 Hz;5 Hz;0,4 Hz~Chú ý cùng chiều chuyển động.~Trạng thái lặp lại sau T = 0,4 s. Do đó f = 1/T = 2,5 Hz. Chỉ hai lần qua gốc ngược chiều kề nhau mới cách T/2.
2~Vật từ biên dương bắt đầu đi về gốc tại t = 0. Khi t = T/4, pha đã tăng bao nhiêu?~π/2 rad;π rad;2π rad;π/4 rad~Một vòng tương ứng 2π.~Độ tăng pha là ωΔt = (2π/T)(T/4) = π/2 rad. Lúc đó vật qua gốc lần đầu.
3~Đồ thị x(t) nằm dưới trục thời gian và đang đi lên. Vật đang nhanh dần. Đúng hay sai?~Đúng;Sai~Xét dấu của độ dốc và của −x.~x < 0 nên a > 0. Đồ thị đi lên có v > 0. Hai đại lượng cùng dấu nên tốc độ tăng.
3~Đồ thị a theo x của một dao động điều hòa qua điểm (0,02 m, −8 m/s²). Tần số góc là bao nhiêu rad/s?~20~Hệ số góc bằng −ω².~Từ a = −ω²x suy ra ω² = 8/0,02 = 400 s⁻². Lấy căn dương cho ω = 20 rad/s.
4~Vật đi trọn ba chu kì. Vận tốc trung bình trên khoảng đó bằng 0 dù vật có chuyển động. Đúng hay sai?~Đúng;Sai~Tách độ dịch chuyển và quãng đường.~Sau 3T vật về vị trí cũ nên Δx = 0. Vận tốc trung bình là 0/(3T) = 0. Tốc độ trung bình vẫn là 12A/(3T).
5~Tại x = −A/2, động năng bằng bao nhiêu phần cơ năng?~3/4;1/2;1/4;−1/2~Tính phần thế năng trước.~Wt/W = (−1/2)² = 1/4. Phần còn lại là Wđ/W = 1 − 1/4 = 3/4, không phụ thuộc chiều chuyển động.
5~Đồ thị thế năng có hai đỉnh kế tiếp tại 0,1 s và 0,4 s. Chu kì li độ là bao nhiêu?~0,6 s;0,3 s;0,15 s;0,8 s~Thế năng đạt đỉnh ở cả hai biên.~Hai đỉnh kề cách 0,4 − 0,1 = 0,3 s. Đây là T/2 do x² lặp sau nửa chu kì. Vậy T = 0,6 s.
6~Cùng một ngoại lực, tăng nhẹ lực cản từ giá trị rất nhỏ sẽ làm đỉnh cộng hưởng cao hơn. Đúng hay sai?~Sai;Đúng~Xét năng lượng tiêu hao mỗi chu kì.~Cản lớn hơn làm hệ tiêu hao nhiều năng lượng ở cùng trạng thái. Biên độ ổn định gần cộng hưởng giảm và đỉnh thấp hơn.
7~Con lắc đơn góc nhỏ được tăng chiều dài lên 4 lần tại cùng vị trí. Chu kì mới thế nào?~Gấp 2;Gấp 4;Giảm 2 lần;Không đổi~Dùng tỉ số hai chu kì.~T tỉ lệ với √ℓ khi g không đổi. T mới chia T cũ bằng √4 = 2. Cả hai trường hợp phải dao động góc nhỏ.
8~Sóng hình sin truyền sang môi trường khác với tốc độ giảm một nửa, nguồn giữ nguyên. Bước sóng thế nào?~Giảm một nửa;Tăng gấp đôi;Giữ nguyên;Giảm bốn lần~Tần số truyền qua mặt phân cách giữ nguyên.~λ = v/f. Tần số vẫn do nguồn ấn định, nên v giảm một nửa thì λ cũng giảm một nửa.
8~Ảnh sóng trên dây truyền sang phải có một điểm trên đoạn dốc lên theo x. Tại thời điểm đó điểm ấy đi đâu?~Đi xuống;Đi lên;Đứng yên;Chạy sang phải~Sau một lúc, điểm nhận trạng thái bên trái.~Đường dốc lên nên vị trí ngay bên trái thấp hơn. Khi đường sóng dịch sang phải, li độ tại điểm xét giảm. Vì vậy phần tử đang đi xuống.
9~Một hạt nhỏ gắn với dây chạy theo đỉnh sóng đi xa mãi khi có sóng ngang nhỏ truyền qua. Đúng hay sai?~Sai;Đúng~Theo dõi một điểm vật chất cố định.~Điểm đánh dấu chỉ dao động vuông góc phương truyền trong mô hình sóng ngang. Đỉnh là trạng thái lan truyền, không phải một hạt cố định.
10~Trên màn hình, đỉnh thứ nhất đến đỉnh thứ năm mất 10 ms. Tần số tín hiệu hình sin bằng bao nhiêu Hz?~400~Đếm số khoảng giữa đỉnh.~Có 5 − 1 = 4 chu kì trong 0,010 s. f = 4/0,010 = 400 Hz. Kiểm tra T = 2,5 ms.
11~Ánh sáng đơn sắc vào một môi trường trong suốt với tốc độ bằng 2/3 tốc độ trong chân không. Đại lượng nào giữ nguyên?~Tần số;Bước sóng;Tốc độ;Tích λf~Nhịp dao động do nguồn phát quyết định.~Tần số hai bên mặt phân cách đứng yên bằng nhau. Vì v = λf giảm còn 2/3, bước sóng cũng giảm còn 2/3.
12~Hai nguồn cùng pha cho hiệu đường đi 2,5λ. Cường độ tại điểm đó thuộc loại nào?~Cực tiểu;Cực đại;Luôn bằng một nửa cực đại;Không thể có giao thoa~Tách phần nguyên và phần lẻ.~2,5λ = (2 + 1/2)λ. Hai sóng tới lệch 5π rad, tức ngược pha. Biên độ tổng hợp nhỏ nhất, bằng 0 khi hai biên độ bằng nhau.
12~Trong Young, tăng đồng thời a và D lên 2 lần, giữ λ. Khoảng vân thay đổi thế nào?~Không đổi;Tăng gấp 2;Giảm một nửa;Tăng gấp 4~Xét tỉ số D/a.~i mới = λ(2D)/(2a) = λD/a = i. Cả tử và mẫu cùng nhân 2 nên triệt tiêu.
13~Một dây hai đầu cố định có 5 nút tính cả hai đầu. Có mấy bụng?~4~Mỗi hai nút liên tiếp bao một bụng.~Năm nút chia dây thành bốn đoạn dài λ/2. Mỗi đoạn có đúng một bụng, nên có 4 bụng.
14~Hai điểm trên cùng tia truyền cách nhau 3λ/4. Độ lệch pha nhỏ nhất theo modulo 2π có độ lớn nào?~π/2;3π/2;π;0~Đổi góc về khoảng từ −π đến π.~Chênh pha do truyền bằng 2π × 3/4 = 3π/2. Trừ 2π được −π/2 nên độ lớn nhỏ nhất là π/2.
15~Vì sao trong thí nghiệm cột khí nên lấy hiệu hai chiều dài cộng hưởng kề nhau?~Giảm ảnh hưởng hiệu chỉnh đầu hở gần như không đổi;Làm tăng tần số âm;Để hiệu bằng một bước sóng;Để bỏ qua giá trị tần số~Viết hai chiều dài có cùng phần hiệu chỉnh.~L₁ + e = λ/4 và L₂ + e = 3λ/4. Trừ hai vế khử e và cho L₂ − L₁ = λ/2. Vẫn cần f để tính tốc độ.
`)
batch(3,`
2~Một vật có A = 8 cm, f = 2 Hz. Lúc đầu x = 4 cm và v dương. Phương trình nào phù hợp (x tính bằng cm, t bằng s)?~x = 8 cos(4πt − π/3);x = 8 cos(4πt + π/3);x = 8 cos(2πt − π/3);x = 4 cos(4πt − π/3)~Lọc theo ω rồi dùng dấu của sin φ.~ω = 2πf = 4π rad/s. cos φ = 4/8 = 1/2, nên φ = ±π/3 modulo 2π. v₀ > 0 đòi hỏi sin φ < 0. Chọn −π/3.
3~Ở x = 6 cm vật có tốc độ 32 cm/s, ω = 4 rad/s. Biên độ tính bằng cm là bao nhiêu?~10~Khử thời gian giữa x và v.~A² = x² + (v/ω)² = 6² + (32/4)² = 100 cm². Lấy căn dương cho 10 cm, lớn hơn 6 cm nên thỏa điều kiện.
3~Cho x = 0,05 cos(10t + π/3) m. Tìm cặp (v,a) khi t = π/60 s, theo SI.~(−0,5 và 0);(0,5 và 0);(0 và −5);(0 và 5)~Cộng hai phần pha trước.~Pha = π/6 + π/3 = π/2. Tại đó x = 0 nên a = 0. v = −10 × 0,05 × sin(π/2) = −0,5 m/s. Vật qua gốc theo chiều âm.
4~Vật có x = 6 cos(2πt) cm. Từ t = 0 đến 0,75 s vật đi được mấy cm?~18~Xác định các vị trí sau từng T/4.~T = 1 s. Trong 3T/4 vật đi từ 6 đến 0, đến −6 rồi về 0 cm. Mỗi chặng dài 6 cm, tổng 18 cm.
4~Vật có T = 1,2 s, xuất phát từ biên dương. Lần đầu chạm x = −A/2 là sau bao lâu?~0,4 s;0,2 s;0,6 s;0,8 s~Chọn góc đầu tiên có cos bằng −1/2.~Pha đầu 0. Nghiệm dương nhỏ nhất là θ = 2π/3. Thời gian bằng T × (2π/3)/(2π) = 1,2/3 = 0,4 s.
5~m = 100 g, A = 4 cm, ω = 20 rad/s. Động năng cực đại bằng bao nhiêu mJ?~32~Đổi kg, m rồi đổi J ra mJ.~m = 0,1 kg và A = 0,04 m. Tại gốc Wđ,max = W = 0,1 × 20² × 0,04²/2 = 0,032 J = 32 mJ.
5~Vật có biên độ 12 cm. Khi động năng gấp 8 lần thế năng, độ lớn li độ bằng mấy cm?~4~Tính W/Wt.~W = Wđ + Wt = 9Wt nên x²/A² = 1/9. Do đó |x| = A/3 = 4 cm. Hai vị trí ±4 cm đều thỏa.
6~Một xe đi qua các gờ cách đều 6 m. Bộ phận treo có chu kì riêng 0,5 s, cản nhỏ. Tốc độ gần cộng hưởng cơ bản bằng bao nhiêu km/h?~43,2|43.2~Thời gian qua hai gờ kề gần bằng T riêng.~Tần số tác động cơ bản v/6 gần bằng 1/0,5 = 2 Hz. Suy ra v ≈ 12 m/s. Đổi ra km/h bằng nhân 3,6 thu được 43,2 km/h.
7~Lò xo k = 80 N/m gắn vật 0,2 kg, kéo lệch 3 cm rồi buông từ nghỉ. Tốc độ lớn nhất bằng bao nhiêu cm/s?~60~Dùng ω² = k/m.~Biên độ là 3 cm vì thả nghỉ tại biên. ω = √(80/0,2) = 20 rad/s. Tại gốc |v|max = 20 × 3 = 60 cm/s.
8~Ảnh sóng có hai đỉnh liên tiếp tại x = 0,15 m và 0,55 m. Cùng một phần tử có hai cực đại liên tiếp cách nhau 0,08 s. Tốc độ sóng bằng mấy m/s?~5~Ghép ảnh không gian và đồ thị thời gian.~λ = 0,55 − 0,15 = 0,4 m. T = 0,08 s. Sóng đi một bước sóng trong một chu kì nên v = 0,4/0,08 = 5 m/s.
8~Cho u = 2 cos(20πt + 5πx) mm với t tính bằng s và x tính bằng m. Sóng truyền theo chiều nào, tốc độ bao nhiêu?~Chiều âm, 4 m/s;Chiều dương, 4 m/s;Chiều âm, 0,25 m/s;Chiều dương, 10 m/s~Giữ pha không đổi rồi xét sự phụ thuộc của x vào t.~20πt + 5πx = hằng số, suy ra x = hằng số − 4t. Vị trí cùng pha dịch sang phía âm với tốc độ 4 m/s.
9~Nguồn điểm đẳng hướng công suất 16π W trong môi trường không hấp thụ. Cường độ ở 2 m bằng mấy W/m²?~1~Tính diện tích mặt cầu qua điểm xét.~Diện tích S = 4π × 2² = 16π m². Chia P cho diện tích này, I = 16π/(16π) = 1 W/m².
10~Máy hiện sóng đặt 0,2 ms/ô. Ba chu kì của tín hiệu chiếm 7,5 ô. Tần số bằng mấy Hz?~2000~Tính tổng thời gian của 3 chu kì.~Δt = 7,5 × 0,2 = 1,5 ms = 0,0015 s. f = 3/0,0015 = 2000 Hz. Một chu kì kéo dài 0,5 ms.
11~Một sóng điện từ trong chân không có f = 6 × 10¹⁴ Hz. Lấy c = 3 × 10⁸ m/s. Bước sóng bằng mấy nm?~500~Chia c cho f rồi nhân 10⁹.~λ = (3 × 10⁸)/(6 × 10¹⁴) = 0,5 × 10⁻⁶ m = 500 nm. Kết quả thuộc vùng ánh sáng nhìn thấy.
12~Hai nguồn nước cùng pha f = 20 Hz, v = 40 cm/s. Điểm M cách hai nguồn 9 cm và 14 cm. M ở đâu?~Cực tiểu;Cực đại trung tâm;Cực đại bậc 2;Cực đại bậc 5~Tìm số bước sóng trong hiệu đường đi.~λ = 40/20 = 2 cm. Δd = 5 cm nên Δd/λ = 2,5. Đây là số bán nguyên, hai sóng ngược pha tại M, ứng với cực tiểu.
12~Young có 7 vân sáng liên tiếp trải dài 9 mm, a = 0,8 mm, D = 2 m. Bước sóng bằng mấy nm?~600~Dùng số khoảng vân thay vì số vân.~i = 9/6 = 1,5 mm. λ = ia/D = (1,5 × 10⁻³)(0,8 × 10⁻³)/2 = 6 × 10⁻⁷ m = 600 nm.
13~Dây hai đầu cố định dài 0,9 m đang có ba bụng. v = 24 m/s. Tần số bằng mấy Hz?~40~Mỗi bụng ứng với một đoạn λ/2.~λ = 2L/3 = 0,6 m. Suy ra f = v/λ = 24/0,6 = 40 Hz. Tần số này bằng ba lần tần số cơ bản.
13~Dây dài 1,05 m, một đầu cố định và một đầu tự do, có 4 bụng kể cả đầu tự do. Bước sóng bằng mấy cm?~60~Đếm số đoạn một phần tư bước sóng.~Từ nút đầu tới bụng đầu là λ/4. Ba khoảng bụng thêm 3λ/2. Vậy 105 = 7λ/4 theo cm, suy ra λ = 60 cm.
14~Trên một tia truyền, điểm N cách M 0,75 m theo hướng truyền. f = 4 Hz, v = 4 m/s. M ở đỉnh tại t = 0. Lần gần nhất sau đó N lên đỉnh là khi nào?~0,1875 s;0,0625 s;0,25 s;0,75 s~So sánh độ trễ với T.~λ = v/f = 1 m nên d < λ. Đỉnh tại M đến N sau d/v = 0,75/4 = 0,1875 s. Đỉnh trước đó đã qua N vì cách đỉnh này 1 m.
15~Cột khí cộng hưởng ở ba độ dài liên tiếp 0,18 m, 0,52 m, 0,86 m với f = 500 Hz. Tốc độ âm bằng mấy m/s?~340~Từ vị trí thứ nhất tới thứ ba có hai khoảng.~Hai khoảng kề đều là 0,34 m. λ = 2 × 0,34 = 0,68 m. v = 500 × 0,68 = 340 m/s. Dùng hiệu hai vị trí ngoài cùng cũng thu được đúng một λ.
`)
batch(4,`
3~Một vật điều hòa có tốc độ 40 cm/s ở x = 3 cm và 30 cm/s ở x = 4 cm. Tìm ω, A rồi xác định chiều gia tốc tại x = 4 cm.~*;ω = 10 rad/s, A = 5 cm, gia tốc hướng âm.~Lập hai phương trình v² rồi trừ để khử A².~Viết 1600 = ω²(A² − 9) và 900 = ω²(A² − 16) trong hệ cm, s. Trừ được 700 = 7ω² nên ω = 10 rad/s. Thế lại A² = 9 + 1600/100 = 25 cm², A = 5 cm. Tại x = 4 cm, a = −100 × 4 = −400 cm/s², hướng về gốc. Kiểm tra A lớn hơn cả hai độ lớn li độ.
4~Cho x = 8 cos(πt + π/3) cm. Từ t = 0 đến t = 3 s vật đi được bao nhiêu cm?~48~Không cần tìm tất cả các thời điểm đổi chiều.~T = 2π/π = 2 s. Δt = 3T/2 gồm ba nửa chu kì. Mỗi nửa chu kì luôn đi được 2A vì nếu đi từ x đến A rồi tới −x, tổng là A − x + A + x. Do đó S = 3 × 16 = 48 cm.
4~Vật khởi hành tại x = A/2 theo chiều dương. T = 6 s. Trong 2 s đầu vật đi được 9 cm. Tìm biên độ theo cm.~9~Đặt pha đầu âm và tính góc quét trong 2 s.~cos φ = 1/2 và sin φ < 0 nên φ = −π/3. Trong 2 s, pha tăng 2π/3 đến π/3. Vật từ A/2 tới A rồi về A/2, hai đoạn đều dài A/2 nên A = 9 cm. Độ dịch chuyển bằng 0 dù quãng đường khác 0.
5~Một hệ điều hòa bắt đầu từ biên dương, T = 2,4 s. Trong khoảng 0 < t < T, những lúc nào động năng gấp ba thế năng?~*;0,4 s, 0,8 s, 1,6 s và 2,0 s.~Chuyển tỉ số năng lượng thành điều kiện cho |cos θ|.~Wđ = 3Wt nên Wt = W/4 và |x| = A/2. Do φ = 0, trong một vòng pha ta cần |cos θ| = 1/2. Các góc là π/3, 2π/3, 4π/3, 5π/3. Nhân từng góc với T/(2π) thu được 0,4 s, 0,8 s, 1,6 s, 2,0 s. Cả bốn đều nằm trong khoảng.
7~Mở rộng. Con lắc đơn dài 0,8 m được thả nghỉ từ góc 60°, dây luôn căng, bỏ qua cản. Lấy g = 10 m/s². Tính tốc độ qua đáy và giải thích cách chọn mô hình.~*;2√2 m/s, dùng bảo toàn cơ năng.~So sánh độ cao ban đầu với đáy, tránh công thức góc nhỏ.~Góc 60° không đủ nhỏ để dùng dao động điều hòa gần đúng. Chọn thế năng bằng 0 tại đáy. Độ cao h = 0,8(1 − cos 60°) = 0,4 m. Lực căng vuông góc chuyển dời nên không sinh công. Từ mgh = mv²/2 suy ra v = √(2 × 10 × 0,4) = 2√2 m/s.
8~Hai điểm trên cùng tia truyền cách nhau 1,5 m dao động ngược pha. f = 10 Hz và 8 m/s < v < 12 m/s. Tốc độ sóng bằng mấy m/s?~10~Lập bất đẳng thức cho d/λ.~Điều kiện ngược pha cho d/λ = k + 1/2 với k nguyên không âm. Mà d/λ = df/v = 15/v, nên 1,25 < k + 1/2 < 1,875. Chỉ 1,5 phù hợp. Suy ra v = 15/1,5 = 10 m/s. Khi đó λ = 1 m, đúng 1,5 bước sóng.
12~Hai nguồn cùng pha cách nhau 12 cm, λ = 3 cm. Trên đoạn nối nguồn, không tính hai nguồn, có mấy điểm cực đại?~7~Xét hiệu đường đi có dấu, loại hai đầu.~Gọi x là khoảng cách từ nguồn trái. Hiệu đường đi có dấu là 2x − 12, tăng từ −12 tới 12 cm, không gồm hai đầu. Cực đại khi −12 < 3k < 12 tức −4 < k < 4. Các k từ −3 đến 3 cho 7 điểm, gồm trung điểm.
14~Trong Young, i = 1,2 mm. Xét đoạn kín trên màn từ x = −3,0 mm đến x = 4,2 mm. Có bao nhiêu vân tối kể cả hai đầu nếu trùng vân?~7~Đặt x = (k + 1/2)i với k nguyên có dấu.~Giải −3 ≤ 1,2(k + 1/2) ≤ 4,2 theo mm. Chia 1,2 rồi trừ 1/2 được −3 ≤ k ≤ 3. Có 7 giá trị nguyên. Hai đầu lần lượt ứng với k = −3 và 3, đều được tính.
13~Dây có một đầu cố định và một đầu tự do. Hai tần số cộng hưởng liền nhau là 90 Hz và 150 Hz. Tìm tần số cơ bản và số bụng ứng với từng tần số.~*;30 Hz, lần lượt 2 và 3 bụng.~Các mode có tần số là bội lẻ của tần số cơ bản.~Với n bụng, L = (2n − 1)λ/4 nên fₙ = (2n − 1)v/(4L) = (2n − 1)f₁. Hai mode liền nhau chênh 2f₁ = 150 − 90 = 60 Hz. Vậy f₁ = 30 Hz. 90 = 3f₁ cho n = 2. 150 = 5f₁ cho n = 3. Cả hai bội đều lẻ.
15~Ống một đầu kín một đầu hở có hai chiều dài cộng hưởng đầu tiên 15,5 cm và 48,5 cm ở 520 Hz. Giả sử chiều dài hiệu dụng bằng chiều dài đo cộng e không đổi. Tìm e và tốc độ âm.~*;e = 1 cm, v = 343,2 m/s.~Viết hai điều kiện cộng hưởng với cùng e rồi trừ.~Theo cm, 15,5 + e = λ/4 và 48,5 + e = 3λ/4. Trừ cho λ/2 = 33 cm nên λ = 66 cm = 0,66 m. e = 66/4 − 15,5 = 1 cm. Tốc độ v = 0,66 × 520 = 343,2 m/s. Kiểm tra 48,5 + 1 = 3 × 66/4 cm.
`)
register('physics',lessons,qs)
})()

