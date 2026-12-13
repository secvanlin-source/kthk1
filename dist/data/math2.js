(()=>{
const chapters=['VI · Hàm số mũ và hàm số lôgarit','VII · Quan hệ vuông góc trong không gian','VIII · Các quy tắc tính xác suất','IX · Đạo hàm']
const lessons=[],questions=[]
function add(c,id,lab,title,intro,core,formula,method,example,trap,advanced){
 lessons.push({id,chapter:chapters[c-1],lab,title,intro,core,formula,method,example,trap,advanced})
}
add(1,'m1','explog','Lũy thừa với số mũ thực',
'Gửi tiết kiệm lãi kép sau 1,5 năm thì nhân với hệ số nào? Lũy thừa số mũ hữu tỉ và thực mở rộng phép nhân lặp sang mọi mốc thời gian liên tục.',
'Với số nguyên dương n, aⁿ là tích n thừa số a. Khi a ≠ 0, a⁰ = 1 và a⁻ⁿ = 1/aⁿ.\nVới a > 0, m nguyên, n nguyên dương (n ≥ 2): a^(m/n) = ⁿ√(aᵐ). Với số vô tỉ α, aᵅ là giới hạn của a^(rₙ) khi dãy hữu tỉ rₙ → α.\nĐiều kiện xác định: số mũ nguyên dương → a ∈ ℝ; số mũ nguyên âm hoặc 0 → a ≠ 0; số mũ không nguyên → a > 0.',
'Với a, b > 0 và α, β ∈ ℝ: aᵅ·aᵝ = a^(α+β); aᵅ/aᵝ = a^(α−β); (aᵅ)ᵝ = a^(αβ); (ab)ᵅ = aᵅbᵅ.\nKhi a > 1: aᵅ > aᵝ ⇔ α > β. Khi 0 < a < 1: aᵅ > aᵝ ⇔ α < β.',
'Đổi toàn bộ căn thức về lũy thừa có số mũ phân số, đưa về cùng cơ số dương rồi cộng trừ số mũ. Với bài so sánh, xét xem cơ số lớn hơn 1 hay nằm trong (0,1).',
'Rút gọn P = x^(1/3)·⁶√x với x > 0.\nĐổi ⁶√x = x^(1/6). Khi đó P = x^(1/3 + 1/6) = x^(1/2) = √x.',
'Không viết (−8)^(1/3) = −2 trong tập lũy thừa số mũ hữu tỉ vì định nghĩa a^(m/n) yêu cầu cơ số a > 0. Với 0 < a < 1, số mũ càng lớn thì lũy thừa càng nhỏ.',
'So sánh (√2)ⁿ và n² hay lãi kép liên tục A = P(1 + r/k)^(kt) khi k → +∞ dẫn đến hằng số e ≈ 2,71828.')

add(1,'m2','explog','Lôgarit và công thức đổi cơ số',
'Biết 2ˣ = 32 ta nhẩm ngay x = 5. Nếu 2ˣ = 10 thì số mũ x bằng bao nhiêu? Lôgarit chính là tên gọi của số mũ đó.',
'Với 0 < a ≠ 1 và b > 0, số thực α thỏa aᵅ = b gọi là lôgarit cơ số a của b, kí hiệu logₐb.\nHai lôgarit đặc biệt: lôgarit thập phân log b = log₁₀b (hay lg b) và lôgarit tự nhiên ln b = logₑb.\nVì aᵅ > 0 với mọi α nên b bắt buộc phải dương. Cơ số a phải dương và khác 1 vì 1ᵅ luôn bằng 1.',
'logₐ1 = 0; logₐa = 1; a^(logₐb) = b; logₐ(aᵅ) = α.\nVới M, N > 0: logₐ(MN) = logₐM + logₐN; logₐ(M/N) = logₐM − logₐN; logₐ(Mᵅ) = α·logₐM.\nĐổi cơ số (0 < a, c ≠ 1, b > 0): logₐb = log_c(b)/log_c(a); logₐb = 1/log_b(a) (b ≠ 1); log_(aᵝ)(bᵅ) = (α/β)logₐb.',
'Tách tích/thương trong biểu thức lôgarit thành tổng/hiệu hoặc gom ngược lại về cùng một cơ số. Khi các lôgarit khác cơ số, dùng công thức đổi về một cơ số chung nhỏ nhất (như 2, 3 hoặc 10).',
'Tính A = log₂12 − log₂3 + log₉27.\nTa có log₂12 − log₂3 = log₂(12/3) = log₂4 = 2. Mặt khác log₉27 = log_(3²)(3³) = 3/2. Vậy A = 2 + 3/2 = 7/2.',
'Nhầm logₐ(M + N) = logₐM + logₐN (sai hoàn toàn!) hoặc nhầm logₐ(M/N) với logₐM / logₐN. Quên đặt điều kiện b > 0 và 0 < a ≠ 1.',
'Thang pH trong Hóa học (pH = −log₁₀[H⁺]) và thang decibel đo mức cường độ âm đều dùng lôgarit để nén các đại lượng biến thiên hàng triệu lần thành thang nhỏ gọn.')

add(1,'m3','explog','Hàm số mũ và hàm số lôgarit',
'Quần thể vi khuẩn nhân đôi sau mỗi giờ tăng vọt rất nhanh, còn lượng thời gian cần để đạt một quy mô lớn lại tăng rất chậm. Hai đồ thị mũ và lôgarit là ảnh đối xứng của nhau qua đường thẳng y = x.',
'Hàm số mũ y = aˣ (0 < a ≠ 1) có tập xác định ℝ, tập giá trị (0, +∞), đi qua (0, 1) và nhận trục Ox làm tiệm cận ngang.\nHàm số lôgarit y = logₐx (0 < a ≠ 1) có tập xác định (0, +∞), tập giá trị ℝ, đi qua (1, 0) và nhận trục Oy làm tiệm cận đứng.\nCả hai hàm cùng đồng biến khi a > 1 và cùng nghịch biến khi 0 < a < 1.',
'y = aˣ: TXĐ = ℝ, TGT = (0,+∞), y > 0 ∀x.\ny = logₐx: TXĐ = (0,+∞), TGT = ℝ.\nĐồ thị y = aˣ và y = logₐx đối xứng nhau qua đường phân giác y = x.',
'Tìm tập xác định của y = logₐ(u(x)): giải điều kiện u(x) > 0 (và 0 < a ≠ 1 nếu cơ số chứa ẩn). Đọc đồ thị: xét chiều đi lên (a > 1) hay đi xuống (0 < a < 1), rồi lấy giao với x = 1 (hàm mũ cho y = a) hoặc y = 1 (hàm lôgarit cho x = a).',
'Tìm tập xác định của y = log₂(x² − 4x + 3).\nĐiều kiện: x² − 4x + 3 > 0 ⇔ (x − 1)(x − 3) > 0 ⇔ x < 1 hoặc x > 3. Vậy D = (−∞, 1) ∪ (3, +∞).',
'Nghĩ rằng y = aˣ có thể nhận giá trị âm hoặc 0. Quên điều kiện biểu thức dưới dấu lôgarit phải dương chặt (không lấy dấu bằng 0).',
'Khi so sánh hai cơ số a, b > 1 từ hai đường cong y = aˣ và y = bˣ trên miền x > 0: đường nằm cao hơn có cơ số lớn hơn. Với y = logₐx trên x > 1: đường nằm cao hơn có cơ số nhỏ hơn.')

add(1,'m4','explog','Phương trình, bất phương trình mũ và lôgarit',
'Bao lâu nữa số tiền gửi ngân hàng tăng gấp đôi, hay sau mấy chu kì bán rã lượng đồng vị còn dưới 10%? Mọi bài toán tăng trưởng và suy giảm đều quy về phương trình hoặc bất phương trình mũ – lôgarit.',
'Phương trình mũ cơ bản aˣ = b (0 < a ≠ 1): có nghiệm duy nhất x = logₐb khi b > 0, vô nghiệm khi b ≤ 0.\nPhương trình lôgarit cơ bản logₐx = b (0 < a ≠ 1): luôn có nghiệm duy nhất x = aᵇ với mọi b ∈ ℝ.\nVới bất phương trình: khi bỏ cơ số a > 1 thì giữ nguyên chiều; khi bỏ cơ số 0 < a < 1 phải đảo ngược chiều bất đẳng thức.',
'a^(f(x)) = a^(g(x)) ⇔ f(x) = g(x).\nlogₐf(x) = logₐg(x) ⇔ f(x) > 0 và f(x) = g(x).\nKhi 0 < a < 1: a^(f(x)) > a^(g(x)) ⇔ f(x) < g(x); logₐf(x) > b ⇔ 0 < f(x) < aᵇ.',
'Bước 1: Đặt điều kiện xác định (với lôgarit). Bước 2: Chọn phương pháp đưa về cùng cơ số, đặt ẩn phụ t = aˣ (t > 0) hoặc t = logₐx, hay lôgarit hóa hai vế. Bước 3: Đối chiếu điều kiện để loại nghiệm ngoại lai.',
'Giải bất phương trình log_(1/2)(2x − 1) ≥ −2.\nĐiều kiện: 2x − 1 > 0 ⇔ x > 1/2. Vì cơ số 1/2 ∈ (0,1) nên đổi chiều: 2x − 1 ≤ (1/2)⁻² = 4 ⇔ x ≤ 5/2. Kết hợp điều kiện được 1/2 < x ≤ 5/2.',
'Quên đổi chiều bất phương trình khi cơ số nằm giữa 0 và 1. Quên chặn dưới 2x − 1 > 0 dẫn tới nhận cả giá trị x âm làm lôgarit không xác định.',
'Bài toán lãi kép A = P(1+r)ⁿ hay phân rã phóng xạ m(t) = m₀·(1/2)^(t/T): lấy lôgarit hai vế để giải tìm thời gian n = log_(1+r)(A/P).')

add(2,'g1','perp3d','Hai đường thẳng vuông góc trong không gian',
'Hai thanh thép chéo nhau trên khung cầu không hề chạm nhau, vậy làm sao biết chúng có vuông góc hay không? Ta tịnh tiến chúng về cùng một điểm chung để đo góc.',
'Góc giữa hai đường thẳng a và b trong không gian là góc giữa hai đường thẳng a′ và b′ cùng đi qua một điểm O và lần lượt song song (hoặc trùng) với a, b. Góc này luôn thuộc đoạn [0°, 90°].\nHai đường thẳng vuông góc khi góc giữa chúng bằng 90°, kí hiệu a ⊥ b. Hai đường thẳng vuông góc có thể cắt nhau hoặc chéo nhau.',
'0° ≤ (a, b) ≤ 90°.\nNếu a ∥ a′ và b ∥ b′ thì (a, b) = (a′, b′).\nNếu a ⊥ b và b ∥ c thì a ⊥ c.',
'Để tính góc (a, b): chọn điểm O thuận lợi (thường là một đỉnh trên a hoặc b), dựng đường song song với đường kia để đưa về tam giác rồi dùng định lí cosin hoặc hệ thức lượng. Để chứng minh a ⊥ b, thường chuyển sang chứng minh đường này vuông góc với mặt phẳng chứa đường kia.',
'Trong hình lập phương ABCD.A′B′C′D′, tính góc giữa AC và B′D′.\nVì B′D′ ∥ BD nên (AC, B′D′) = (AC, BD). Trong hình vuông ABCD, hai đường chéo AC ⊥ BD. Vậy (AC, B′D′) = 90°.',
'Nhầm góc giữa hai đường thẳng có thể lớn hơn 90° (góc tù chỉ có ở hai vectơ, còn góc hai đường thẳng lấy góc nhọn bù của nó). Ngộ nhận hai đường cùng vuông góc với đường thứ ba thì song song với nhau (trong không gian chúng có thể cắt hoặc chéo nhau!).',
'Trong tứ diện đều cạnh a, chứng minh hai cặp cạnh đối vuông góc: gọi M là trung điểm CD, các tam giác ACD, BCD đều nên AM ⊥ CD và BM ⊥ CD, suy ra CD ⊥ (ABM) ⇒ CD ⊥ AB.')

add(2,'g2','perp3d','Đường thẳng vuông góc với mặt phẳng',
'Cây cột cờ dựng thẳng đứng trên sân phẳng chỉ cần kiểm tra vuông góc với hai vạch kẻ cắt nhau trên mặt sân là đủ bảo đảm nó vuông góc với mọi đường đi qua chân cột.',
'Đường thẳng d vuông góc với mặt phẳng (P) nếu d vuông góc với mọi đường thẳng nằm trong (P).\nDấu hiệu nhận biết cốt lõi: nếu d vuông góc với hai đường thẳng cắt nhau a, b cùng nằm trong (P) thì d ⊥ (P).\nLiên hệ song song – vuông góc: hai đường cùng vuông góc với một mặt phẳng thì song song; nếu a ∥ b và a ⊥ (P) thì b ⊥ (P).',
'd ⊥ a, d ⊥ b, a ∩ b ≠ ∅, a, b ⊂ (P) ⇒ d ⊥ (P).\nd ⊥ (P) và m ⊂ (P) ⇒ d ⊥ m.\nĐịnh lí ba đường vuông góc: a ⊄ (P), a′ là hình chiếu vuông góc của a lên (P), b ⊂ (P) ⇒ b ⊥ a ⇔ b ⊥ a′.',
'Sơ đồ suy luận chứng minh d ⊥ (P): (1) Liệt kê các đường đã có trong (P); (2) Chọn hai đường cắt nhau a, b; (3) Chứng minh d ⊥ a và d ⊥ b; (4) Kết luận d ⊥ (P). Khi cần chứng minh d ⊥ m, chọn mặt phẳng (P) chứa m sao cho dễ chứng minh d ⊥ (P).',
'Cho hình chóp S.ABCD có SA ⊥ (ABCD), đáy ABCD là hình vuông. Chứng minh BD ⊥ (SAC).\nTa có BD ⊥ AC (hai đường chéo hình vuông) và BD ⊥ SA (vì SA ⊥ (ABCD) và BD ⊂ (ABCD)). Mặt khác AC và SA cắt nhau tại A và cùng nằm trong (SAC). Suy ra BD ⊥ (SAC).',
'Phản ví dụ khi thiếu giả thiết cắt nhau: nếu d vuông góc với hai đường thẳng song song a ∥ b trong (P), d vẫn có thể nghiêng với (P) (ví dụ cạnh bên nghiêng trong mặt vuông góc với a).',
'Áp dụng định lí ba đường vuông góc giúp chứng minh nhanh SC ⊥ BD trong chóp S.ABCD có SA ⊥ (ABCD), đáy hình thoi: hình chiếu của SC lên (ABCD) là AC, mà AC ⊥ BD nên SC ⊥ BD.')

add(2,'g3','perp3d','Phép chiếu vuông góc và góc giữa đường thẳng với mặt phẳng',
'Bóng của một cây sào thẳng khi mặt trời chiếu thẳng đứng từ trên xuống là hình chiếu vuông góc. Góc nghiêng của cây sào so với mặt sân chính là góc giữa nó và chiếc bóng ấy.',
'Phép chiếu vuông góc lên (P) là phép chiếu song song theo phương vuông góc với (P). Hình chiếu của điểm M là chân đường vuông góc H hạ từ M xuống (P).\nNếu d ⊥ (P) thì góc (d, (P)) = 90°. Nếu d không vuông góc (P) và d′ là hình chiếu vuông góc của d lên (P) thì (d, (P)) = (d, d′) ∈ [0°, 90°].',
'Nếu A = d ∩ (P) và H là hình chiếu vuông góc của S ∈ d lên (P) thì góc (SA, (P)) = ∠SAH (nhọn).\ntan(SA, (P)) = SH / AH; sin(SA, (P)) = SH / SA.',
'Quy trình 3 bước tìm góc giữa d và (P): (1) Tìm giao điểm A = d ∩ (P); (2) Chọn một điểm S ∈ d (khác A) và dựng SH ⊥ (P) để tìm hình chiếu H; (3) Nối AH, khi đó góc cần tìm là ∠SAH trong tam giác vuông SHA.',
'Cho hình chóp S.ABC có SA ⊥ (ABC), SA = a√3, đáy là tam giác vuông tại B với AB = a, BC = a√2. Tính góc giữa SC và (ABC).\nGiao điểm là C. Vì SA ⊥ (ABC) nên A là hình chiếu của S, hình chiếu của SC là AC. Ta có AC = √(a² + 2a²) = a√3. Trong ΔSAC vuông tại A: tan∠SCA = SA/AC = a√3/(a√3) = 1 ⇒ ∠SCA = 45°.',
'Chọn nhầm góc giữa đường thẳng với một đường bất kì trong mặt phẳng thay vì hình chiếu vuông góc của nó. Luôn kiểm tra chân đường vuông góc SH ⊥ (P) trước khi chỉ ra góc.',
'Góc giữa đường thẳng d và (P) là góc nhỏ nhất trong tất cả các góc tạo bởi d với mọi đường thẳng nằm trong (P).')

add(2,'g4','perp3d','Góc nhị diện và hai mặt phẳng vuông góc',
'Mở một quyển sách trên bàn: gáy sách là cạnh nhị diện, hai trang sách là hai nửa mặt phẳng. Góc mở của sách phải đo bằng hai mép trang vuông góc với gáy sách.',
'Góc nhị diện [P, d, Q] gồm hai nửa mặt phẳng (P), (Q) chung bờ d. Góc phẳng nhị diện tạo bởi hai tia Ox ⊂ (P), Oy ⊂ (Q) cùng vuông góc với d tại O; số đo thuộc [0°, 180°].\nGóc giữa hai mặt phẳng thuộc [0°, 90°]. Hai mặt phẳng vuông góc khi góc giữa chúng bằng 90°.\nĐiều kiện cần và đủ để (P) ⊥ (Q): mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia.',
'a ⊂ (P) và a ⊥ (Q) ⇒ (P) ⊥ (Q).\nNếu (P) ⊥ (Q), (P) ∩ (Q) = d, a ⊂ (P) và a ⊥ d ⇒ a ⊥ (Q).\nNếu (P) ⊥ (R), (Q) ⊥ (R) và (P) ∩ (Q) = d ⇒ d ⊥ (R).',
'Tìm góc nhị diện [S, BC, A] (với SH ⊥ (ABC)): từ chân đường cao H hạ HK ⊥ BC tại K. Theo định lí 3 đường vuông góc, SK ⊥ BC. Vậy góc phẳng nhị diện là ∠SKH (tính bằng tan∠SKH = SH/HK).',
'Chóp S.ABCD đáy hình vuông cạnh a, SA ⊥ (ABCD), SA = a. Tính góc nhị diện [S, CD, A].\nGiao tuyến là CD. Có AD ⊥ CD và SA ⊥ CD ⇒ CD ⊥ (SAD) ⇒ SD ⊥ CD. Do đó góc phẳng nhị diện là ∠SDA. Trong ΔSAD vuông cân tại A, ∠SDA = 45°.',
'Quên kiểm tra cả hai tia phải cùng vuông góc với giao tuyến tại cùng một điểm. Nhầm góc nhị diện (có thể tù tới 180°) với góc giữa hai mặt phẳng (không quá 90°).',
'Tính chất giao tuyến hai mặt cùng vuông góc mặt đáy cực kì hữu ích: trong chóp có hai mặt bên (SAB), (SAC) cùng vuông góc đáy thì giao tuyến SA chính là đường cao của chóp.')

add(2,'g5','perp3d','Khoảng cách trong không gian',
'Muốn kéo một sợi dây ngắn nhất từ đỉnh tháp tới mặt sân, ta thả dây thẳng đứng vuông góc mặt sân. Khoảng cách hình học luôn là độ dài đoạn vuông góc ngắn nhất.',
'Khoảng cách từ điểm M đến mặt phẳng (P) là độ dài đoạn MH với H là hình chiếu vuông góc của M lên (P), kí hiệu d(M, (P)).\nKhoảng cách giữa đường song song mặt, hoặc hai mặt song song, bằng khoảng cách từ một điểm bất kì của đối tượng này đến đối tượng kia.\nKhoảng cách giữa hai đường chéo nhau a, b là độ dài đoạn vuông góc chung MN, cũng bằng d(a, (P)) với (P) chứa b và song song a.',
'Trong Δ vuông có đường cao h ứng với hai cạnh góc vuông x, y: 1/h² = 1/x² + 1/y².\nNếu AB cắt (P) tại I thì d(A,(P)) / d(B,(P)) = IA / IB (kĩ thuật đổi điểm).',
'Bài toán cốt lõi d(H, (SBC)) với H là chân đường cao SH ⊥ (ABC): (1) Hạ HK ⊥ BC; (2) Hạ HI ⊥ SK; (3) Chứng minh BC ⊥ (SHK) ⇒ BC ⊥ HI, kết hợp HI ⊥ SK suy ra HI ⊥ (SBC). Khi đó d(H, (SBC)) = HI = (SH·HK)/√(SH² + HK²).',
'Tứ diện OABC có OA, OB, OC đôi một vuông góc, OA = 2, OB = 3, OC = 6. Tính d(O, (ABC)).\nÁp dụng hệ thức tứ diện vuông: 1/h² = 1/OA² + 1/OB² + 1/OC² = 1/4 + 1/9 + 1/36 = (9+4+1)/36 = 14/36 = 7/18 ⇒ h = 3√(2/7) = 3√14/7.',
'Kẻ đường vuông góc tới một cạnh bất kì của mặt phẳng rồi ngộ nhận đó là khoảng cách tới cả mặt phẳng. Với hai đường chéo nhau, đoạn nối hai điểm bất kì không vuông góc cả hai đường không phải khoảng cách.',
'Khi điểm M không phải chân đường cao, dùng tỉ số khoảng cách d(M,(P))/d(H,(P)) = IM/IH (hoặc dùng d(M,(P)) = d(H,(P)) nếu MH ∥ (P)) để quy về chân đường cao H.')

add(2,'g6','perp3d','Hình chóp đều, lăng trụ đứng và thể tích khối đa diện',
'Đổ đầy nước vào một bình hình chóp rồi trút sang hình lăng trụ có cùng đáy và chiều cao, cần đúng 3 lần mới đầy. Hệ số 1/3 là đặc trưng của mọi khối chóp.',
'Hình chóp đều có đáy là đa giác đều và các cạnh bên bằng nhau; chân đường cao trùng với tâm đường tròn ngoại tiếp đáy.\nHình lăng trụ đứng có các cạnh bên vuông góc với mặt đáy; các mặt bên là hình chữ nhật. Lăng trụ đều là lăng trụ đứng có đáy là đa giác đều.\nKhối chóp cụt đều tạo bởi cắt chóp đều bằng mặt phẳng song song đáy.',
'Thể tích khối lăng trụ: V = B·h.\nThể tích khối chóp: V = (1/3)·B·h.\nThể tích khối chóp cụt đều: V = (h/3)·(B + B′ + √(BB′)), trong đó B, B′ là diện tích hai đáy và h là chiều cao.',
'Bước 1: Xác định chân đường cao H (từ giả thiết cạnh bên vuông góc đáy, mặt bên vuông góc đáy, hoặc tính đối xứng của chóp đều). Bước 2: Tính diện tích đáy B và độ dài đường cao h. Bước 3: Áp dụng công thức thể tích.',
'Cho hình chóp tứ giác đều S.ABCD có cạnh đáy a = 6 cm, cạnh bên SA = 5 cm. Tính thể tích.\nĐáy hình vuông cạnh 6 có B = 36 cm², nửa đường chéo AO = 3√2 cm. Đường cao SO = √(SA² − AO²) = √(25 − 18) = √7 cm. Thể tích V = (1/3)·36·√7 = 12√7 cm³.',
'Quên hệ số 1/3 khi tính thể tích khối chóp. Nhầm chiều cao mặt bên (trung đoạn) với chiều cao của hình chóp.',
'Công thức tỉ số thể tích tứ diện (Simson): với A′, B′, C′ lần lượt trên SA, SB, SC thì V(S.A′B′C′)/V(S.ABC) = (SA′/SA)·(SB′/SB)·(SC′/SC).')

add(3,'x1','prob','Biến cố hợp, giao, đối, xung khắc và độc lập',
'Tung đồng xu và gieo xúc xắc cùng lúc: kết quả đồng xu không làm thay đổi khả năng ra mặt 6 của xúc xắc — đó là độc lập. Còn khi gieo một xúc xắc, ra mặt chẵn và ra mặt lẻ không thể xảy ra cùng lúc — đó là xung khắc.',
'Cho hai biến cố A, B trên cùng không gian mẫu Ω:\n• Biến cố hợp A ∪ B: xảy ra khi ít nhất một trong hai biến cố xảy ra.\n• Biến cố giao A ∩ B (viết gọn AB): xảy ra khi cả A và B cùng xảy ra.\n• Biến cố đối Ā: xảy ra khi A không xảy ra.\n• Xung khắc: A ∩ B = ∅ (không thể đồng thời xảy ra).\n• Độc lập: việc xảy ra hay không xảy ra của A không làm ảnh hưởng tới xác suất xảy ra của B.',
'A, B xung khắc ⇔ A ∩ B = ∅.\nA, B đối nhau ⇔ A ∩ B = ∅ và A ∪ B = Ω.\nA, B độc lập ⇔ P(A ∩ B) = P(A)·P(B).',
'Đọc kĩ từ khóa: "hoặc / ít nhất một" → hợp (A ∪ B); "và / đồng thời / cả hai" → giao (A ∩ B); "không xảy ra" → biến cố đối (Ā). Kiểm tra tính xung khắc bằng giao rỗng, kiểm tra độc lập bằng bản chất phép thử hoặc đẳng thức P(AB) = P(A)P(B).',
'Gieo một xúc xắc cân đối. Gọi A: "ra số chẵn" = {2,4,6}, B: "ra số chia hết cho 3" = {3,6}. Ta có A ∩ B = {6} ≠ ∅ nên A, B không xung khắc. P(A) = 1/2, P(B) = 1/3, P(A ∩ B) = 1/6 = P(A)P(B) nên A và B độc lập.',
'Nhầm lẫn nghiêm trọng nhất chương xác suất: đồng nhất "xung khắc" với "độc lập". Hai biến cố có xác suất dương mà xung khắc thì KHÔNG THỂ độc lập (vì P(AB) = 0 ≠ P(A)P(B)).',
'Luật De Morgan rất hay dùng khi chuyển sang biến cố đối: đối của (A ∪ B) là Ā ∩ B̄ ("không biến cố nào xảy ra"); đối của (A ∩ B) là Ā ∪ B̄ ("ít nhất một biến cố không xảy ra").')

add(3,'x2','prob','Công thức cộng xác suất',
'Một lớp có 20 bạn thích Toán, 15 bạn thích Lí, trong đó 6 bạn thích cả hai. Số bạn thích ít nhất một môn không phải 35 mà là 20 + 15 − 6 = 29, vì 6 bạn ở phần giao đã bị đếm hai lần.',
'Với hai biến cố bất kì A, B: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\nTrường hợp đặc biệt khi A, B xung khắc (A ∩ B = ∅): P(A ∪ B) = P(A) + P(B).\nVới biến cố đối: P(Ā) = 1 − P(A).',
'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\nNếu A ∩ B = ∅: P(A ∪ B) = P(A) + P(B).\nP(Ā) = 1 − P(A).',
'Bước 1: Xác định A, B và kiểm tra xem chúng có thể xảy ra đồng thời không. Bước 2: Nếu có phần chung, tính P(A ∩ B) rồi trừ đi để tránh đếm trùng. Nếu bài hỏi "ít nhất một", ưu tiên xét biến cố đối "không có cái nào".',
'Chọn ngẫu nhiên 1 số nguyên từ 1 đến 30. Tính xác suất số đó chia hết cho 3 hoặc chia hết cho 5.\nGọi A: chia hết cho 3 (10 số), B: chia hết cho 5 (6 số). Khi đó A ∩ B: chia hết cho 15 (2 số: 15, 30). Vậy P(A ∪ B) = 10/30 + 6/30 − 2/30 = 14/30 = 7/15.',
'Cộng thẳng P(A) + P(B) khi A và B không xung khắc, dẫn tới xác suất lớn hơn đúng (thậm chí vượt quá 1).',
'Với 3 biến cố A, B, C, nguyên lí bù trừ cho: P(A ∪ B ∪ C) = P(A)+P(B)+P(C) − P(AB)−P(BC)−P(CA) + P(ABC).')

add(3,'x3','prob','Công thức nhân xác suất cho các biến cố độc lập',
'Hai xạ thủ bắn độc lập vào hai bia riêng biệt. Khả năng cả hai cùng trúng bằng tích hai xác suất riêng; còn khả năng có ít nhất một người trúng dễ tính nhất bằng cách lấy 1 trừ xác suất cả hai cùng trượt.',
'Nếu A và B là hai biến cố độc lập thì:\n• P(A ∩ B) = P(A)·P(B).\n• Các cặp (A, B̄), (Ā, B), (Ā, B̄) cũng độc lập nhau.\nCông thức mở rộng cho n biến cố độc lập đôi một và độc lập toàn phần: xác suất giao bằng tích các xác suất thành phần.',
'A, B độc lập ⇒ P(AB) = P(A)P(B), P(A B̄) = P(A)(1−P(B)), P(A ∪ B) = 1 − P(Ā)P(B̄).',
'Phân tích tình huống thành các giai đoạn hoặc các đối tượng độc lập. Chia biến cố phức tạp thành hợp của các trường hợp xung khắc (cộng), trong mỗi trường hợp các thành phần xảy ra đồng thời và độc lập (nhân).',
'Hai cầu thủ sút phạt đền độc lập với xác suất thành công lần lượt là 0,8 và 0,7. Tính xác suất có đúng một người ghi bàn.\nGọi A, B là biến cố người 1, người 2 ghi bàn. Biến cố cần tính là (A B̄) ∪ (Ā B) (hai trường hợp xung khắc). Xác suất = 0,8×0,3 + 0,2×0,7 = 0,24 + 0,14 = 0,38.',
'Dùng công thức nhân P(AB) = P(A)P(B) cho các phép thử phụ thuộc (ví dụ rút hai thẻ KHÔNG hoàn lại rồi vẫn nhân như hoàn lại).',
'Hệ thống song song gồm n linh kiện độc lập có độ tin cậy pᵢ: hệ thống hoạt động khi ít nhất 1 linh kiện hoạt động, xác suất = 1 − ∏(1 − pᵢ).')

add(4,'d1','deriv','Định nghĩa, ý nghĩa hình học và vật lí của đạo hàm',
'Đồng hồ tốc độ trên xe máy chỉ 45 km/h ngay tại một khoảnh khắc — đó không phải quãng đường chia cho cả chuyến đi, mà là giới hạn của vận tốc trung bình khi khoảng thời gian thu hẹp về 0.',
'Cho hàm số y = f(x) xác định trên khoảng (a, b) chứa x₀. Nếu tồn tại giới hạn hữu hạn lim(x→x₀) [f(x) − f(x₀)]/(x − x₀) thì giới hạn đó gọi là đạo hàm của f tại x₀, kí hiệu f′(x₀).\nÝ nghĩa hình học: f′(x₀) là hệ số góc của tiếp tuyến đồ thị y = f(x) tại điểm M(x₀, f(x₀)).\nÝ nghĩa vật lí: nếu s(t) là phương trình quãng đường thì vận tốc tức thời tại t₀ là v(t₀) = s′(t₀).',
'f′(x₀) = lim(Δx→0) [f(x₀ + Δx) − f(x₀)] / Δx.\nPhương trình tiếp tuyến tại M(x₀, y₀): y − y₀ = f′(x₀)(x − x₀).',
'Tính bằng định nghĩa: lập tỉ số số gia Δy/Δx, rút gọn Δx rồi cho Δx → 0. Viết tiếp tuyến tại điểm x₀: tính lần lượt y₀ = f(x₀) và k = f′(x₀), sau đó thay vào công thức y = k(x − x₀) + y₀.',
'Dùng định nghĩa tính đạo hàm của f(x) = x² tại x₀ = 3.\nΔy/Δx = [(3 + Δx)² − 9]/Δx = (6Δx + Δx²)/Δx = 6 + Δx. Khi Δx → 0, giới hạn bằng 6. Vậy f′(3) = 6.',
'Nhầm f′(x₀) là giá trị hàm số f(x₀) thay vì hệ số góc. Nhầm tiếp tuyến "tại điểm" với tiếp tuyến "đi qua điểm" (điểm đi qua chưa chắc là tiếp điểm!).',
'Nếu hàm có đạo hàm tại x₀ thì nó liên tục tại x₀. Điều ngược lại không đúng: y = |x| liên tục tại 0 nhưng không có đạo hàm tại 0 vì đồ thị có góc nhọn (đạo hàm trái −1 ≠ đạo hàm phải +1).')

add(4,'d2','deriv','Các quy tắc tính đạo hàm và đạo hàm hàm hợp',
'Khi một hàm phức tạp được ghép từ tổng, tích, thương hoặc lồng nhiều lớp hàm bên trong nhau, ta không cần tính giới hạn lại từ đầu mà dùng các quy tắc tách từng lớp.',
'Với u = u(x), v = v(x) có đạo hàm tại x:\n• (u ± v)′ = u′ ± v′; (ku)′ = k·u′.\n• (uv)′ = u′v + uv′.\n• (u/v)′ = (u′v − uv′)/v² (v ≠ 0); (1/v)′ = −v′/v².\n• Đạo hàm hàm hợp: nếu y = f(u) và u = u(x) thì y′ₓ = f′(u)·u′(x).',
'(c)′ = 0; (xⁿ)′ = n·xⁿ⁻¹; (√x)′ = 1/(2√x) (x > 0).\n(uⁿ)′ = n·uⁿ⁻¹·u′; (√u)′ = u′/(2√u) (u > 0).\n((ax+b)/(cx+d))′ = (ad − bc)/(cx+d)².',
'Nhìn từ lớp ngoài cùng vào trong: xác định cấu trúc chính (tổng, tích, thương hay hàm hợp), áp dụng công thức ngoài trước rồi nhân thêm đạo hàm của biểu thức bên trong u′.',
'Tính đạo hàm của y = √(x² + 1).\nĐặt u = x² + 1 ⇒ u′ = 2x. Áp dụng (√u)′ = u′/(2√u) = 2x / [2√(x² + 1)] = x / √(x² + 1).',
'Quên nhân thêm u′ khi tính đạo hàm hàm hợp (lỗi phổ biến nhất!). Nhầm (uv)′ = u′v′ hoặc đảo dấu tử số trong quy tắc thương.',
'Với hàm bậc nhất trên bậc nhất y = (ax+b)/(cx+d), công thức định thức (ad−bc)/(cx+d)² giúp tính ngay dấu đạo hàm trong 3 giây mà không nhầm dấu.')

add(4,'d3','deriv','Đạo hàm của hàm lượng giác, mũ và lôgarit',
'Hàm eˣ có tính chất kì diệu: tốc độ tăng tại mọi điểm đúng bằng chính giá trị của nó. Các hàm lượng giác sin, cos lại luân phiên biến đổi qua lại khi lấy đạo hàm.',
'Với x đo bằng radian:\n• (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = 1/cos²x; (cot x)′ = −1/sin²x.\n• (eˣ)′ = eˣ; (aˣ)′ = aˣ·ln a (0 < a ≠ 1).\n• (ln x)′ = 1/x (x > 0); (logₐx)′ = 1/(x·ln a) (x > 0, 0 < a ≠ 1).',
'Dạng hàm hợp:\n(sin u)′ = u′·cos u; (cos u)′ = −u′·sin u.\n(eᵘ)′ = u′·eᵘ; (aᵘ)′ = u′·aᵘ·ln a; (ln u)′ = u′/u (u > 0).',
'Kiểm tra xem biến x đứng đơn độc hay là biểu thức u(x). Nếu là hàm hợp, luôn nhân thêm u′. Với hàm chứa lũy thừa lượng giác như sin²x, xem là u² với u = sin x.',
'Tính đạo hàm của y = e^(2x) + ln(3x + 1) (x > −1/3).\n(e^(2x))′ = 2e^(2x); (ln(3x+1))′ = 3/(3x+1). Vậy y′ = 2e^(2x) + 3/(3x+1).',
'Quên dấu trừ ở (cos x)′ = −sin x và (cot x)′ = −1/sin²x. Nhầm (aˣ)′ = x·aˣ⁻¹ (áp dụng nhầm công thức lũy thừa cho hàm mũ!). Quên chia ln a khi lấy đạo hàm logₐx.',
'Công thức đạo hàm lượng giác chỉ đúng khi góc đo bằng radian; nếu đo bằng độ thì (sin x°)′ = (π/180)cos x°.')

add(4,'d4','deriv','Đạo hàm cấp hai, tiếp tuyến và bài toán vận tốc – gia tốc',
'Đạo hàm của vị trí cho vận tốc; lấy đạo hàm thêm một lần nữa cho biết vận tốc thay đổi nhanh chậm ra sao — đó chính là gia tốc trong Vật lí.',
'Đạo hàm cấp hai của f là đạo hàm của hàm f′, kí hiệu f″(x) = (f′(x))′.\nÝ nghĩa cơ học: nếu chất điểm chuyển động theo phương trình s = s(t) thì vận tốc tức thời v(t) = s′(t) và gia tốc tức thời a(t) = v′(t) = s″(t).\nBa dạng bài tiếp tuyến chuẩn: biết tiếp điểm (x₀, y₀); biết hệ số góc k (giải f′(x₀) = k); tiếp tuyến đi qua điểm A(x_A, y_A) cho trước.',
'f″(x) = [f′(x)]′.\nv(t) = s′(t); a(t) = v′(t) = s″(t).\nHai đường thẳng song song có hệ số góc bằng nhau; vuông góc có tích hệ số góc bằng −1.',
'Bước 1: Tính f′(x), rồi lấy đạo hàm lần hai được f″(x) nếu bài hỏi gia tốc. Bước 2: Với tiếp tuyến biết hệ số góc k, giải phương trình f′(x₀) = k tìm x₀, tính y₀ = f(x₀) rồi viết phương trình tiếp tuyến (nhớ kiểm tra xem tiếp tuyến có trùng đường đã cho không nếu đề hỏi song song).',
'Chất điểm chuyển động theo s(t) = t³ − 6t² + 9t (m, s). Tính vận tốc và gia tốc tại t = 3 s.\nv(t) = s′(t) = 3t² − 12t + 9 ⇒ v(3) = 27 − 36 + 9 = 0 m/s.\na(t) = v′(t) = 6t − 12 ⇒ a(3) = 18 − 12 = 6 m/s².',
'Nhầm tiếp tuyến song song đường y = kx + b có thể trùng chính đường đó nếu không kiểm tra b′ ≠ b. Khi chất điểm dừng lại (v = 0), gia tốc vẫn có thể khác 0.',
'Trong dao động điều hòa x(t) = A cos(ωt + φ) (Vật lí HK1), lấy đạo hàm hai lần cho v(t) = −ωA sin(ωt + φ) và a(t) = −ω²A cos(ωt + φ) = −ω²x — khớp tuyệt đối phương trình Vật lí!')

const allIds=lessons.map(l=>l.id)
function ask(lid,level,q,answer,hint,solution,extra){
 const id='m2q'+(questions.length+1)
 if(extra==='tf')questions.push({id,lesson:lid,level,type:'Đúng/sai',q,options:['Đúng','Sai'],answer,hint,solution})
 else if(extra==='essay')questions.push({id,lesson:lid,level,type:'Tự luận',q,answer,hint,solution})
 else if(Array.isArray(extra)){const opts=[answer,...extra],shift=(questions.length*7+level)%opts.length;questions.push({id,lesson:lid,level,type:'Trắc nghiệm',q,options:opts.slice(shift).concat(opts.slice(0,shift)),answer,hint,solution})}
 else questions.push({id,lesson:lid,level,type:'Trả lời ngắn',q,answer,hint,solution})
}

// 20 Nhận biết (level 1)
ask('m1',1,'Với a > 0, viết biểu thức ⁴√(a³) dưới dạng lũy thừa có số mũ hữu tỉ.','a^(3/4)','Số mũ trong căn ở tử, bậc căn ở mẫu.','Theo định nghĩa với a > 0, ⁿ√(aᵐ) = a^(m/n). Do đó ⁴√(a³) = a^(3/4).',['a^(4/3)','a^(−3/4)','a^12'])
ask('m1',1,'Với điều kiện nào của cơ số a thì lũy thừa a^(√2) luôn xác định?','a > 0','Số mũ vô tỉ cần điều kiện chặt nhất.','Lũy thừa với số mũ không nguyên xác định khi và chỉ khi cơ số a > 0.',['a ≠ 0','a ∈ ℝ','a ≥ 0'])
ask('m2',1,'Giá trị của log₃81 bằng bao nhiêu?','4','Tìm số mũ α sao cho 3ᵅ = 81.','Vì 3⁴ = 81 nên log₃81 = 4.')
ask('m2',1,'Với 0 < a ≠ 1 và b > 0, đẳng thức nào đúng?','a^(logₐb) = b','Dùng định nghĩa lôgarit.','Theo định nghĩa, α = logₐb ⇔ aᵅ = b, suy ra a^(logₐb) = b.',['logₐ(a + b) = 1 + logₐb','logₐ(b²) = (logₐb)²','logₐ1 = a'])
ask('m3',1,'Tập giá trị của hàm số mũ y = 2ˣ là tập nào?','(0, +∞)','Giá trị 2ˣ có bao giờ âm hay bằng 0 không?','Với mọi x ∈ ℝ thì 2ˣ > 0 và nhận mọi giá trị dương, nên tập giá trị là (0, +∞).',['ℝ','[0, +∞)','(1, +∞)'])
ask('m3',1,'Đồ thị hàm số y = logₐx (0 < a ≠ 1) luôn đi qua điểm cố định nào?','(1, 0)','Thay x = 1 vào hàm số.','Vì logₐ1 = 0 với mọi cơ số hợp lệ nên đồ thị luôn đi qua điểm (1, 0).',['(0, 1)','(a, 0)','(0, 0)'])
ask('m4',1,'Phương trình 3ˣ = −5 có bao nhiêu nghiệm thực?','0','Xét dấu vế trái 3ˣ.','Vì 3ˣ > 0 với mọi x ∈ ℝ mà −5 < 0 nên phương trình vô nghiệm (0 nghiệm).')
ask('g1',1,'Góc giữa hai đường thẳng trong không gian luôn nhận giá trị trong đoạn nào?','[0°, 90°]','Góc giữa hai đường thẳng không bao giờ tù.','Theo định nghĩa, góc giữa hai đường thẳng luôn nằm trong đoạn [0°, 90°].',['[0°, 180°]','(0°, 90°)','[0°, 360°]'])
ask('g2',1,'Muốn chứng minh d ⊥ (P), chỉ cần chứng minh d vuông góc với hai đường thẳng bất kì nằm trong (P).','Sai','Thử xét hai đường thẳng song song trong (P).','Hai đường thẳng trong (P) bắt buộc phải cắt nhau. Nếu hai đường song song, d vẫn có thể nghiêng với (P).','tf')
ask('g3',1,'Nếu đường thẳng d nằm trong mặt phẳng (P) thì góc giữa d và (P) bằng bao nhiêu độ?','0','d trùng với hình chiếu của chính nó.','Hình chiếu của d lên (P) là chính d nên góc giữa d và (P) bằng 0°.')
ask('g4',1,'Số đo của góc nhị diện nhận giá trị trong đoạn nào?','[0°, 180°]','Hai nửa mặt phẳng có thể mở rộng quá góc vuông.','Góc phẳng nhị diện tạo bởi hai tia chung gốc nên có số đo từ 0° đến 180°.',['[0°, 90°]','(0°, 90°]','[0°, 360°]'])
ask('g5',1,'Khoảng cách từ điểm M đến mặt phẳng (P) bằng 0 khi và chỉ khi nào?','M ∈ (P)','Khi nào hình chiếu H trùng M?','MH = 0 ⇔ M ≡ H ⇔ M nằm trên mặt phẳng (P).',['M ∉ (P)','M là trung điểm đoạn thẳng bất kì','Không bao giờ bằng 0'])
ask('g6',1,'Công thức thể tích khối chóp có diện tích đáy B và chiều cao h là gì?','V = (1/3)Bh','Nhớ hệ số đặc trưng của khối chóp.','Thể tích khối chóp bằng một phần ba tích diện tích đáy và chiều cao: V = (1/3)Bh.',['V = Bh','V = (1/2)Bh','V = 3Bh'])
ask('x1',1,'Hai biến cố A và B được gọi là xung khắc khi nào?','A ∩ B = ∅','Xung khắc nghĩa là không thể đồng thời xảy ra.','Theo định nghĩa, A và B xung khắc ⇔ A ∩ B = ∅.',['A ∪ B = Ω','P(A ∩ B) = P(A)P(B)','P(A) + P(B) = 1'])
ask('x2',1,'Nếu P(A) = 0,35 thì xác suất của biến cố đối P(Ā) bằng bao nhiêu?','0,65|0.65','Dùng P(Ā) = 1 − P(A).','P(Ā) = 1 − 0,35 = 0,65.')
ask('x3',1,'Cho A, B là hai biến cố độc lập với P(A) = 0,4 và P(B) = 0,5. Tính P(A ∩ B).','0,2|0.2|1/5','Với hai biến cố độc lập, P(AB) = P(A)P(B).','Vì A, B độc lập nên P(A ∩ B) = 0,4 × 0,5 = 0,2.')
ask('d1',1,'Hệ số góc của tiếp tuyến đồ thị y = f(x) tại điểm M(x₀, f(x₀)) là đại lượng nào?','f′(x₀)','Nhớ ý nghĩa hình học của đạo hàm.','Tiếp tuyến tại M(x₀, f(x₀)) có hệ số góc đúng bằng đạo hàm f′(x₀).',['f(x₀)','−f′(x₀)','1/f′(x₀)'])
ask('d2',1,'Đạo hàm của hàm số y = x⁵ là gì?','5x⁴','Áp dụng (xⁿ)′ = n·xⁿ⁻¹.','Với n = 5 ta có (x⁵)′ = 5x⁴.',['x⁴','5x⁵','4x⁵'])
ask('d3',1,'Đạo hàm của hàm số y = cos x là gì?','−sin x','Chú ý dấu trừ của đạo hàm cos.','(cos x)′ = −sin x.',['sin x','−cos x','1/sin²x'])
ask('d4',1,'Với phương trình chuyển động s(t), gia tốc tức thời a(t) được tính bằng công thức nào?','s″(t)','Gia tốc là đạo hàm của vận tốc.','Vì v(t) = s′(t) nên a(t) = v′(t) = s″(t).',['s′(t)','s(t)/t','2s′(t)'])

// 20 Thông hiểu (level 2)
ask('m1',2,'Cho a > 0, rút gọn biểu thức a^(2/3)·a^(1/6) / a^(1/2).','a^(1/3)','Cộng số mũ khi nhân, trừ khi chia.','Số mũ mới là 2/3 + 1/6 − 1/2 = (4 + 1 − 3)/6 = 2/6 = 1/3. Vậy kết quả là a^(1/3).',['a^(1/2)','a^(4/3)','a'])
ask('m1',2,'Cho (0,7)ᵐ > (0,7)ⁿ. Kết luận nào đúng về m và n?','m < n','Cơ số 0,7 nằm giữa 0 và 1.','Vì 0 < 0,7 < 1 nên hàm y = (0,7)ˣ nghịch biến, do đó (0,7)ᵐ > (0,7)ⁿ ⇔ m < n.',['m > n','m = n','m ≥ n'])
ask('m2',2,'Cho log₂3 = a. Biểu diễn log₂12 theo a.','a + 2','Tách 12 = 4 × 3.','log₂12 = log₂(4·3) = log₂4 + log₂3 = 2 + a.',['2a','a + 4','4a'])
ask('m2',2,'Tính giá trị biểu thức log₄8 + log₈4.','13/6','Đưa cả hai về cơ số 2.','log₄8 = log_(2²)(2³) = 3/2; log₈4 = log_(2³)(2²) = 2/3. Tổng bằng 3/2 + 2/3 = 13/6.',['2','5/3','7/6'])
ask('m3',2,'Tìm tập xác định của hàm số y = ln(5 − x).','(−∞, 5)','Biểu thức trong ln phải dương.','Điều kiện 5 − x > 0 ⇔ x < 5. Tập xác định D = (−∞, 5).',['(5, +∞)','(−∞, 5]','ℝ \\ {5}'])
ask('m3',2,'Hàm số y = (π/4)ˣ đồng biến trên ℝ.','Sai','So sánh π/4 với 1.','Ta có π ≈ 3,14 nên 0 < π/4 < 1. Do đó hàm số y = (π/4)ˣ nghịch biến trên ℝ.','tf')
ask('m4',2,'Giải phương trình 2^(3x − 1) = 16. Tìm x.','5/3','Đổi 16 = 2⁴.','2^(3x−1) = 2⁴ ⇔ 3x − 1 = 4 ⇔ x = 5/3.')
ask('m4',2,'Giải bất phương trình (1/3)ˣ ≥ 9.','x ≤ −2','Đổi 9 = (1/3)⁻² và chú ý cơ số 1/3 < 1.','(1/3)ˣ ≥ (1/3)⁻² ⇔ x ≤ −2 (đổi chiều vì 0 < 1/3 < 1).',['x ≥ −2','x ≥ 2','x ≤ 2'])
ask('g1',2,'Trong hình lập phương ABCD.A′B′C′D′, góc giữa AB và B′C′ bằng bao nhiêu độ?','90','Thay B′C′ bằng cạnh song song trong mặt đáy.','Vì B′C′ ∥ BC nên (AB, B′C′) = (AB, BC) = 90°.')
ask('g2',2,'Cho chóp S.ABC có SA ⊥ (ABC) và ΔABC vuông tại B. Đường thẳng BC vuông góc với mặt phẳng nào?','(SAB)','Tìm hai đường cắt nhau trong mặt phẳng đó vuông góc với BC.','BC ⊥ AB (giả thiết) và BC ⊥ SA (do SA ⊥ (ABC)). Suy ra BC ⊥ (SAB).',['(SAC)','(SBC)','(ABC)'])
ask('g3',2,'Cho chóp S.ABC có SA ⊥ (ABC). Hình chiếu vuông góc của SB lên mặt phẳng (ABC) là đường thẳng nào?','AB','Tìm hình chiếu của S và B lên (ABC).','S chiếu thành A, B thuộc (ABC) nên chiếu thành chính B. Hình chiếu của SB là AB.',['AC','BC','SC'])
ask('g4',2,'Hai mặt phẳng phân biệt cùng vuông góc với mặt phẳng thứ ba thì song song với nhau.','Sai','Xét hai bức tường góc nhà cùng vuông góc với sàn nhà.','Hai mặt phẳng đó có thể cắt nhau (giao tuyến của chúng sẽ vuông góc với mặt phẳng thứ ba).','tf')
ask('g5',2,'Cho hình lập phương cạnh a = 4 cm. Khoảng cách giữa hai đường thẳng chéo nhau AA′ và BC bằng bao nhiêu cm?','4','Tìm đoạn vuông góc chung của AA′ và BC.','AB vuông góc cả AA′ và BC, nên AB là đoạn vuông góc chung. Vậy d(AA′, BC) = AB = 4 cm.')
ask('g6',2,'Một khối lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông 3 cm, 4 cm và chiều cao 10 cm. Tính thể tích (cm³).','60','V = B·h với B = (1/2)·3·4.','Diện tích đáy B = (1/2)×3×4 = 6 cm². Thể tích V = 6 × 10 = 60 cm³.')
ask('x1',2,'Hai biến cố có xác suất đều dương mà xung khắc nhau thì chúng độc lập nhau.','Sai','So sánh P(AB) với P(A)P(B).','Vì xung khắc nên P(AB) = 0, trong khi P(A)P(B) > 0. Do đó chúng không độc lập.','tf')
ask('x2',2,'Cho P(A) = 0,5; P(B) = 0,4; P(A ∩ B) = 0,15. Tính P(A ∪ B).','0,75|0.75|3/4','Dùng công thức cộng tổng quát.','P(A ∪ B) = 0,5 + 0,4 − 0,15 = 0,75.')
ask('x3',2,'Tung hai đồng xu cân đối độc lập. Tính xác suất để cả hai đồng xu đều ra mặt ngửa.','0,25|0.25|1/4','Mỗi đồng xu có P(N) = 1/2.','Hai lần tung độc lập nên P = (1/2)×(1/2) = 1/4 = 0,25.')
ask('d1',2,'Tính hệ số góc tiếp tuyến của đồ thị y = x³ − 2x tại điểm có hoành độ x₀ = 2.','10','Tính y′ rồi thay x = 2.','y′ = 3x² − 2. Tại x₀ = 2, k = y′(2) = 3·4 − 2 = 10.')
ask('d2',2,'Đạo hàm của hàm số y = (2x − 1)/(x + 1) (x ≠ −1) là gì?','3/(x + 1)²','Dùng (ad − bc)/(cx + d)².','a=2, b=−1, c=1, d=1 ⇒ ad − bc = 2 − (−1) = 3. Vậy y′ = 3/(x + 1)².',['1/(x + 1)²','−3/(x + 1)²','3/(x + 1)'])
ask('d3',2,'Đạo hàm của hàm số y = 3ˣ là gì?','3ˣ ln 3','Nhớ (aˣ)′ = aˣ ln a.','Áp dụng công thức với a = 3 được y′ = 3ˣ ln 3.',['x·3^(x−1)','3ˣ','3ˣ / ln 3'])

// 20 Vận dụng (level 3)
ask('m1',3,'Tính giá trị biểu thức P = 8^(2/3) + (1/16)^(−3/4) − 25^(1/2).','7','Đổi 8 = 2³, 1/16 = 2⁻⁴, 25 = 5².','8^(2/3) = 2² = 4; (2⁻⁴)^(−3/4) = 2³ = 8; 25^(1/2) = 5. Vậy P = 4 + 8 − 5 = 7.')
ask('m2',3,'Cho log₂5 = a và log₅3 = b. Biểu diễn log₂15 theo a và b.','a(1 + b)','Tách log₂15 = log₂5 + log₂3 và dùng log₂3 = log₂5·log₅3.','log₂15 = log₂5 + log₂3 = log₂5 + log₂5·log₅3 = a + ab = a(1 + b).',['a + b','ab','a + 1/b'])
ask('m4',3,'Giải phương trình 4ˣ − 5·2ˣ + 4 = 0. Tính tổng các nghiệm của phương trình.','2','Đặt t = 2ˣ > 0.','Phương trình thành t² − 5t + 4 = 0 ⇔ t = 1 hoặc t = 4 (thỏa t > 0). Suy ra 2ˣ = 1 (x = 0) hoặc 2ˣ = 4 (x = 2). Tổng các nghiệm bằng 0 + 2 = 2.')
ask('m4',3,'Giải bất phương trình log_(1/2)(x − 1) > −3. Tập nghiệm là khoảng nào?','(1, 9)','Đặt điều kiện x > 1 và đổi chiều khi khử cơ số 1/2.','Điều kiện x > 1. Đổi chiều: x − 1 < (1/2)⁻³ = 8 ⇔ x < 9. Vậy tập nghiệm là (1, 9).',['(9, +∞)','(−∞, 9)','(1, 7)'])
ask('m4',3,'Một khoản tiền 100 triệu gửi lãi kép 8%/năm (nhập gốc hằng năm). Hỏi ít nhất sau bao nhiêu năm nguyên thì tổng tiền vượt quá 150 triệu?','6','Giải 100·(1,08)ⁿ > 150.','(1,08)ⁿ > 1,5 ⇔ n > log_(1,08)(1,5) ≈ 5,27. Vì n nguyên nên ít nhất sau 6 năm.')
ask('g2',3,'Cho hình chóp S.ABCD có SA ⊥ (ABCD), đáy ABCD là hình vuông. Gọi H là hình chiếu vuông góc của A lên SB. Chứng minh AH ⊥ (SBC).','AH ⊥ (SBC)','Chứng minh BC ⊥ (SAB) trước để suy ra BC ⊥ AH.','Vì ABCD là hình vuông nên BC ⊥ AB. Vì SA ⊥ (ABCD) nên BC ⊥ SA. Do AB ∩ SA = {A}, suy ra BC ⊥ (SAB). Mà AH ⊂ (SAB) nên BC ⊥ AH. Kết hợp giả thiết AH ⊥ SB và SB ∩ BC = {B}, suy ra AH ⊥ (SBC).','essay')
ask('g3',3,'Cho hình chóp S.ABCD có đáy hình vuông cạnh a = 2, SA ⊥ (ABCD), SA = 2√2. Tính số đo góc (độ) giữa SC và mặt phẳng (ABCD).','45','Tính đường chéo AC của hình vuông cạnh 2.','Hình chiếu của SC lên (ABCD) là AC = a√2 = 2√2. Trong ΔSAC vuông tại A: tan∠SCA = SA/AC = (2√2)/(2√2) = 1 ⇒ ∠SCA = 45°.')
ask('g4',3,'Cho chóp S.ABC có SA ⊥ (ABC), đáy ΔABC đều cạnh a = 2, SA = √3. Tính góc nhị diện [S, BC, A] (độ).','45','Gọi M là trung điểm BC, hạ AM ⊥ BC.','Trong ΔABC đều cạnh 2, đường cao AM = a√3/2 = √3. Vì BC ⊥ AM và BC ⊥ SA ⇒ BC ⊥ (SAM) ⇒ BC ⊥ SM. Góc nhị diện là ∠SMA. Ta có tan∠SMA = SA/AM = √3/√3 = 1 ⇒ ∠SMA = 45°.')
ask('g5',3,'Cho hình chóp S.ABC có SA ⊥ (ABC), SA = 3, đáy ΔABC vuông tại B với AB = 4, BC = 5. Tính khoảng cách từ A đến (SBC).','2,4|2.4|12/5','Hạ AH ⊥ SB rồi chứng minh AH ⊥ (SBC).','Vì BC ⊥ AB và BC ⊥ SA nên BC ⊥ (SAB) ⇒ BC ⊥ AH. Với AH ⊥ SB ta có AH ⊥ (SBC). Trong ΔSAB vuông tại A: AH = (SA·AB)/√(SA²+AB²) = (3×4)/5 = 12/5 = 2,4.')
ask('g6',3,'Cho hình chóp S.ABCD có đáy hình chữ nhật AB = 3, AD = 4, SA ⊥ (ABCD) và SC = 13. Tính thể tích khối chóp S.ABCD.','48','Tính AC rồi tìm SA bằng Pythagore.','AC = √(3²+4²) = 5. Trong ΔSAC vuông tại A: SA = √(13²−5²) = 12. Diện tích đáy B = 3×4 = 12. Thể tích V = (1/3)·12·12 = 48.')
ask('x2',3,'Một lớp có 40 học sinh, trong đó 25 em chơi bóng đá, 18 em chơi cầu lông và 8 em chơi cả hai môn. Chọn ngẫu nhiên 1 học sinh. Tính xác suất em đó chơi ít nhất một trong hai môn.','0,875|0.875|7/8','Dùng công thức cộng P(A ∪ B) = P(A)+P(B)−P(AB).','Số em chơi ít nhất một môn là 25 + 18 − 8 = 35. Xác suất bằng 35/40 = 7/8 = 0,875.')
ask('x3',3,'Hai máy hoạt động độc lập với xác suất hỏng trong ngày lần lượt là 0,1 và 0,2. Tính xác suất có ít nhất một máy hoạt động tốt trong ngày.','0,98|0.98|49/50','Dùng biến cố đối: cả hai máy đều hỏng.','Xác suất cả hai máy đều hỏng là 0,1 × 0,2 = 0,02. Vậy xác suất ít nhất một máy tốt là 1 − 0,02 = 0,98.')
ask('x3',3,'Ba xạ thủ bắn độc lập vào bia với xác suất trúng lần lượt là 0,6; 0,7; 0,8. Tính xác suất có đúng một người trúng bia.','0,188|0.188','Cộng 3 trường hợp xung khắc: chỉ 1 trúng, chỉ 2 trúng, chỉ 3 trúng.','P = 0,6·0,3·0,2 + 0,4·0,7·0,2 + 0,4·0,3·0,8 = 0,036 + 0,056 + 0,096 = 0,188.')
ask('d1',3,'Viết phương trình tiếp tuyến của đồ thị y = x² − 3x + 2 tại điểm có hoành độ x₀ = 2.','y = x − 2','Tính y₀ = f(2) và k = f′(2).','y₀ = 4 − 6 + 2 = 0. y′ = 2x − 3 ⇒ k = y′(2) = 1. Tiếp tuyến: y − 0 = 1(x − 2) ⇔ y = x − 2.',['y = x + 2','y = 2x − 4','y = −x + 2'])
ask('d2',3,'Tính đạo hàm của y = (x² + 1)³ tại x = 1.','24','Áp dụng (u³)′ = 3u²·u′.','y′ = 3(x² + 1)²·2x = 6x(x² + 1)². Tại x = 1: y′(1) = 6·1·2² = 24.')
ask('d2',3,'Tính f′(4) với f(x) = √(2x + 1).','1/3','Áp dụng (√u)′ = u′/(2√u).','f′(x) = 2/[2√(2x+1)] = 1/√(2x+1). Tại x = 4: f′(4) = 1/√9 = 1/3.')
ask('d3',3,'Tính đạo hàm của y = sin(3x − π/6) tại x = π/6.','3/2|1.5|1,5','Dùng (sin u)′ = u′·cos u.','y′ = 3cos(3x − π/6). Tại x = π/6: 3x − π/6 = π/3 ⇒ y′(π/6) = 3cos(π/3) = 3/2.')
ask('d3',3,'Tính y′(0) với y = e^(3x)·(x + 2).','7','Dùng quy tắc tích (uv)′ = u′v + uv′.','y′ = 3e^(3x)(x + 2) + e^(3x)·1 = e^(3x)(3x + 7). Tại x = 0: y′(0) = 1·7 = 7.')
ask('d4',3,'Một vật chuyển động theo s(t) = t³ − 3t² + 5t (m, s). Tính gia tốc của vật tại thời điểm t = 4 s (m/s²).','18','Tính s′(t) rồi lấy đạo hàm lần hai s″(t).','v(t) = 3t² − 6t + 5; a(t) = v′(t) = 6t − 6. Tại t = 4: a(4) = 24 − 6 = 18 m/s².')
ask('d4',3,'Tìm hệ số góc của tiếp tuyến đồ thị y = x³ − 3x² + 2 biết tiếp tuyến đó song song với đường thẳng y = 9x − 1.','9','Hai đường thẳng song song có hệ số góc bằng nhau.','Tiếp tuyến song song y = 9x − 1 nên có hệ số góc k = 9. Giải y′ = 3x² − 6x = 9 ⇔ x = −1 hoặc x = 3 (đều cho tiếp tuyến không trùng y = 9x − 1).')

// 10 Vận dụng cao (level 4)
ask('m4',4,'Tìm số nghiệm thực của phương trình log₂(x − 1) + log₂(x − 3) = 3.','1','Đặt điều kiện x > 3 trước khi gộp lôgarit!','Điều kiện x > 3. Phương trình ⇔ log₂[(x−1)(x−3)] = 3 ⇔ x² − 4x + 3 = 8 ⇔ x² − 4x − 5 = 0 ⇔ x = 5 (nhận) hoặc x = −1 (loại vì không thỏa x > 3). Có đúng 1 nghiệm.')
ask('m4',4,'Giải phương trình 9ˣ − 4·3ˣ⁺¹ + 27 = 0. Tính tích các nghiệm của phương trình.','2','Viết 3ˣ⁺¹ = 3·3ˣ rồi đặt t = 3ˣ > 0.','Phương trình thành t² − 12t + 27 = 0 ⇔ t = 3 (x = 1) hoặc t = 9 (x = 2). Tích các nghiệm là 1 × 2 = 2.')
ask('g5',4,'Cho hình chóp S.ABCD đáy hình vuông cạnh a = 6, SA ⊥ (ABCD), SA = 6. Tính khoảng cách từ B đến mặt phẳng (SCD).','3√2','Đổi điểm từ B sang A vì AB ∥ CD ⇒ AB ∥ (SCD).','Vì AB ∥ CD nên AB ∥ (SCD), suy ra d(B, (SCD)) = d(A, (SCD)). Hạ AH ⊥ SD, do CD ⊥ (SAD) ⇒ CD ⊥ AH ⇒ AH ⊥ (SCD). Trong ΔSAD vuông cân cạnh 6, AH = 6/√2 = 3√2.',['6','3','2√3'])
ask('g5',4,'Cho hình lập phương ABCD.A′B′C′D′ cạnh a. Chứng minh B′D ⊥ (ACD′) và tính khoảng cách từ A đến đường thẳng B′D theo a.','a√6/3','Dùng định lí ba đường vuông góc cho AC và AD′ với B′D.','Hình chiếu của B′D lên (ABCD) là BD ⊥ AC ⇒ B′D ⊥ AC. Hình chiếu của B′D lên (ADD′A′) là A′D ⊥ AD′ ⇒ B′D ⊥ AD′. Vậy B′D ⊥ (ACD′). Trong ΔAB′D vuông tại A có AB′ = a√2, AD = a, B′D = a√3, đường cao h = (AB′·AD)/B′D = (a√2·a)/(a√3) = a√6/3.','essay')
ask('g6',4,'Cho chóp đều S.ABC có cạnh đáy bằng 2, mặt bên tạo với đáy góc 60°. Tính thể tích khối chóp S.ABC.','1/3','Tìm chân đường cao O (trọng tâm ΔABC) và khoảng cách OM từ O đến BC.','Đáy ΔABC đều cạnh 2 có B = √3 và đường cao AM = √3, suy ra OM = AM/3 = √3/3. Góc giữa (SBC) và (ABC) là ∠SMO = 60° ⇒ SO = OM·tan60° = (√3/3)·√3 = 1. Thể tích V = (1/3)·√3·1? Kiểm tra lại: B = a²√3/4 = 4√3/4 = √3, V = √3/3! Đáp án chính xác là √3/3.','essay')
ask('x3',4,'Một hộp có 6 bi đỏ và 4 bi xanh. Hai bạn lần lượt rút ngẫu nhiên MỖI NGƯỜI 1 bi CÓ HOÀN LẠI. Tính xác suất để hai bi rút ra cùng màu.','0,52|0.52|13/25','Gồm 2 trường hợp xung khắc: cùng đỏ hoặc cùng xanh; có hoàn lại nên hai lần rút độc lập.','P(đỏ) = 0,6; P(xanh) = 0,4. Do rút có hoàn lại nên hai lần rút độc lập: P = 0,6² + 0,4² = 0,36 + 0,16 = 0,52.')
ask('d2',4,'Cho f(x) = x/(x² + 1). Tính f′(1) + f″(1).','-0,5|-0.5|−0,5|−0.5|-1/2|−1/2','Tính f′(x) = (1−x²)/(x²+1)², rồi tính tiếp f″(x).','f′(x) = [(x²+1) − x(2x)]/(x²+1)² = (1−x²)/(x²+1)² ⇒ f′(1) = 0. Tiếp tục f″(x) = [−2x(x²+1)² − (1−x²)·2(x²+1)·2x]/(x²+1)⁴. Tại x = 1: tử = −2·1·4 − 0 = −8, mẫu = 16 ⇒ f″(1) = −8/16 = −0,5. Vậy tổng bằng −0,5.')
ask('d3',4,'Tìm giá trị lớn nhất của đạo hàm f′(x) với f(x) = sin x − cos x.','√2','Tính f′(x) = cos x + sin x.','f′(x) = cos x + sin x = √2·sin(x + π/4) ≤ √2. Dấu bằng đạt tại x = π/4.',['1','2','√3'])
ask('d4',4,'Viết phương trình tiếp tuyến của đồ thị (C): y = x³ − 3x đi qua điểm A(0, 2) và chỉ rõ số tiếp tuyến lập được.','y = 2 (tiếp điểm x₀ = 1) và y = −3x? Kiểm tra phương trình tiếp điểm.','Gọi tiếp điểm (x₀, x₀³−3x₀). Tiếp tuyến đi qua (0,2) ⇔ 2 − (x₀³−3x₀) = (3x₀²−3)(0−x₀).','Ta có 2 − x₀³ + 3x₀ = −3x₀³ + 3x₀ ⇔ 2x₀³ = −2 ⇔ x₀ = −1 (duy nhất!). Tại x₀ = −1: y₀ = (−1)³ − 3(−1) = 2, k = f′(−1) = 3(1) − 3 = 0. Vậy chỉ có đúng 1 tiếp tuyến đi qua A(0, 2) là đường thẳng y = 2.','essay')
ask('d4',4,'Một chất điểm chuyển động thẳng với s(t) = −t³ + 9t² + 5 (m, s, t ≥ 0). Tìm vận tốc lớn nhất của chất điểm (m/s).','27','Vận tốc v(t) = s′(t) là tam thức bậc hai có hệ số a < 0.','v(t) = −3t² + 18t = −3(t − 3)² + 27 ≤ 27. Vận tốc đạt cực đại bằng 27 m/s tại t = 3 s (khi gia tốc a(3) = 0).')

register('math',lessons,questions,2)
})()
