(()=>{
const lessons=[],questions=[],chapters=['Cân bằng hóa học','Nitrogen và sulfur','Đại cương về hóa học hữu cơ']
function add(ch,id,lab,title,intro,core,formula,method,example,trap,advanced){
lessons.push({id,chapter:chapters[ch-1],lab,title,intro,core,formula,method,example,trap,advanced})
}
add(1,'eq','eq','1 · Phản ứng thuận nghịch và Kc',
'Hai hàng người đi qua một cánh cửa theo hai chiều. Nếu mỗi phút có cùng số người đi và về thì số người mỗi bên ổn định, dù cửa vẫn rất nhộn nhịp.',
'Trong hệ kín, phản ứng thuận nghịch xảy ra theo hai chiều ở cùng điều kiện. Ban đầu chỉ có chất đầu, tốc độ thuận lớn hơn tốc độ nghịch. Khi sản phẩm tích lũy, phản ứng nghịch tăng tốc. Ở cân bằng động, tốc độ hai chiều bằng nhau, nồng độ từng chất không đổi theo thời gian.\nVới aA + bB ⇌ cC + dD, dùng nồng độ cân bằng (mol/L) của khí và chất tan. Bỏ chất rắn, lỏng tinh khiết và dung môi nước trong dung dịch loãng.',
'Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) ở nhiệt độ xác định. Kc lớn cho biết cân bằng thiên về sản phẩm theo biểu thức đã viết.',
'Viết đúng hệ số. Lập ba dòng ban đầu → biến thiên → cân bằng. Đặt thay đổi theo hệ số, chuyển mol sang mol/L rồi thay vào Kc.',
'H₂ + I₂ ⇌ 2HI (đều ở thể khí). Ban đầu mỗi chất đầu 1 M và chưa có HI. Ở cân bằng [HI] = 1,2 M nên mỗi chất đầu giảm 0,6 M, còn 0,4 M. Kc = 1,2²/0,4² = 9.',
'Tốc độ bằng nhau không kéo theo nồng độ bằng nhau. Không lấy nồng độ ban đầu thay vào Kc.',
'Đảo phản ứng thì K mới = 1/K cũ. Nhân mọi hệ số với n thì K mới = Kⁿ. Đây là hệ quả trực tiếp của biểu thức lũy thừa.')
add(1,'shift','eq','1 · Dự đoán chuyển dịch cân bằng',
'Thêm chất đầu thường làm hệ tiêu thụ bớt nó. Hệ chỉ bù lại một phần tác động, nên trạng thái cuối thường khác trạng thái trước.',
'Theo Le Chatelier, hệ chuyển theo chiều làm giảm tác động bên ngoài. Thêm một chất tan hay khí ở thể tích cố định ưu tiên chiều tiêu thụ nó. Lấy bớt ưu tiên chiều tạo ra nó. Nén đẳng nhiệt ưu tiên phía ít mol khí hơn. Tăng nhiệt độ ưu tiên chiều thu nhiệt. Xúc tác làm hệ nhanh tới cân bằng mà không đổi thành phần cân bằng.',
'Ở cùng nhiệt độ, Kc của một phản ứng xác định không đổi. ΔH thuận < 0 ⇒ tăng nhiệt độ làm Kc giảm.',
'Chỉ xét đúng yếu tố bị thay đổi. Với nén khí, cộng hệ số các chất khí ở mỗi vế. Với nhiệt, tưởng tượng nhiệt là sản phẩm ở chiều tỏa nhiệt.',
'N₂ + 3H₂ ⇌ 2NH₃, chiều thuận tỏa nhiệt. Nén làm 4 mol khí chuyển về phía 2 mol khí. Tăng nhiệt độ lại ưu tiên chiều phân hủy NH₃.',
'Tăng áp suất do thêm khí trơ ở thể tích và nhiệt độ không đổi không làm đổi nồng độ các khí phản ứng trong mô hình khí lí tưởng.',
'Thay nồng độ tức thời vào biểu thức Kc được Qc. Nếu Qc < Kc, hệ đi theo chiều thuận. Nếu Qc > Kc, hệ đi theo chiều nghịch.')
add(1,'ion','weak','2 · Điện li và sự chuyển proton',
'Nước đường có phân tử đường phân tán. Nước muối có các hạt mang điện chuyển động tự do. Chính ion làm dung dịch dẫn điện.',
'Điện li là sự phân li chất thành ion khi tan trong nước. Chất điện li mạnh như NaCl, HCl và NaOH tạo ion gần như hoàn toàn trong dung dịch loãng. Acid yếu như CH₃COOH chỉ điện li một phần.\nTheo Brønsted–Lowry, acid cho proton H⁺, base nhận proton. H₂O có thể đóng cả hai vai trò. H⁺ trong nước là cách viết gọn của ion đã được hydrat hóa, thường biểu diễn bằng H₃O⁺.',
'HA + H₂O ⇌ A⁻ + H₃O⁺. HA/A⁻ là một cặp acid–base liên hợp, khác nhau đúng một H⁺.',
'Để viết phương trình ion rút gọn, tách chất điện li mạnh tan thành ion. Giữ chất yếu, kết tủa, khí và nước. Khử các ion giống nhau ở hai vế rồi kiểm tra điện tích.',
'CH₃COOH + NaOH → CH₃COONa + H₂O. Bỏ Na⁺ ở cả hai vế được CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. OH⁻ nhận proton nên là base.',
'Mạnh hay yếu nói về mức độ điện li. Đặc hay loãng nói về lượng chất tan trong một thể tích.',
'HCO₃⁻ có thể nhận H⁺ thành H₂CO₃ hoặc cho H⁺ thành CO₃²⁻. Muốn gọi nó là acid hay base phải xét phản ứng cụ thể.')
add(1,'ph','acid','2 · pH và chuẩn độ acid–base',
'Thang pH nén các nồng độ cách nhau nhiều bậc. pH giảm một đơn vị thì nồng độ H⁺ tăng mười lần trong mô hình dung dịch loãng.',
'Ở 25 °C, nước trung tính có [H⁺] = [OH⁻] = 10⁻⁷ M. Dung dịch acid có pH < 7, dung dịch base có pH > 7. Quỳ tím chuyển đỏ trong môi trường đủ acid và xanh trong môi trường đủ base. Phenolphthalein đổi từ không màu sang hồng trong khoảng pH xấp xỉ 8,2–10.\nChuẩn độ suy ra nồng độ chưa biết từ lượng chất chuẩn phản ứng vừa đủ. Điểm tương đương xác định theo tỉ lệ mol. Điểm kết thúc được nhận biết bằng tín hiệu như đổi màu.',
'pH ≈ −log₁₀[H⁺], [H⁺][OH⁻] ≈ 10⁻¹⁴ ở 25 °C. C tính theo mol/L, V theo L, n = CV (mol). pH không có đơn vị.',
'Trong bài acid mạnh và base mạnh, tính số mol H⁺ và OH⁻ rồi trừ theo H⁺ + OH⁻ → H₂O. Chia phần dư cho tổng thể tích. Nếu OH⁻ dư, tính [H⁺] từ tích số ion của nước.',
'20 mL HCl 0,10 M vừa đủ với 25 mL NaOH. HCl cho 0,020 × 0,10 = 0,002 mol H⁺. Suy ra C(NaOH) = 0,002/0,025 = 0,080 M.',
'Chỉ dùng C₁V₁ = C₂V₂ trực tiếp khi hai chất phản ứng theo tỉ lệ 1:1. Không lấy trung bình hai pH.',
'Với acid mạnh đơn chức cực loãng, phải tính cả nước. Từ [H⁺] − [OH⁻] = C và tích số ion, suy ra [H⁺] = (C + √(C² + 4Kw))/2.')
add(2,'n','redox','4 · Nitrogen và chu trình nitrogen',
'Không khí chứa gần 78% N₂ theo thể tích nhưng phần lớn cây không lấy được trực tiếp nguồn nitrogen này. Liên kết ba giữa hai nguyên tử N rất bền.',
'N₂ là khí không màu, ít tan trong nước và khá trơ ở nhiệt độ thường. Trong N₂, N có số oxi hóa 0 nên có thể nhận hoặc nhường electron. Một số vi sinh vật chuyển nitrogen khí quyển thành dạng cây sử dụng được. Cây chủ yếu hấp thụ NH₄⁺ và NO₃⁻. Nitrogen đi vào protein, quay lại đất qua phân giải và có thể trở về khí quyển qua phản nitrate hóa.',
'Số mol nguyên tử N = số mol phân tử × số nguyên tử N trong mỗi phân tử.',
'So sánh số oxi hóa của N trước và sau. Giảm là nhận e, N₂ đóng vai trò chất oxi hóa. Tăng là nhường e, N₂ là chất khử.',
'N₂ + O₂ ⇌ 2NO ở nhiệt độ cao. Mỗi N từ 0 lên +2 nên một phân tử N₂ nhường tổng cộng 4e theo quy ước. Mỗi O từ 0 xuống −2.',
'Khá trơ ở điều kiện thường không có nghĩa là N₂ không thể phản ứng. Khí nitrogen không duy trì hô hấp.',
'Trong phản ứng N₂ + 3H₂ ⇌ 2NH₃, một mol N₂ nhận 6 mol e theo cách đếm số oxi hóa. Cùng một chất có thể đổi vai trò khi đổi đối tác.')
add(2,'nh','weak','5 · Ammonia và muối ammonium',
'NH₃ còn một cặp electron chưa liên kết trên N nên có thể nhận proton. Sau khi nhận, nó trở thành NH₄⁺.',
'NH₃ có dạng chóp tam giác, phân cực và tạo liên kết hydrogen với nước nên tan tốt. Đây là khí không màu, kích ứng. Trong nước NH₃ là base yếu. N có số oxi hóa −3 nên NH₃ còn có tính khử. Muối ammonium thường dễ tan, điện li mạnh và nhiều muối kém bền nhiệt. Chúng cung cấp nitrogen cho cây.',
'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺.',
'Phân biệt phân tử NH₃ và ion NH₄⁺. Với muối, viết phương trình phân li trước rồi xét ion nào phản ứng với nước.',
'NH₄Cl → NH₄⁺ + Cl⁻. Cl⁻ gần như không nhận H⁺ từ nước, còn NH₄⁺ nhường một phần proton cho nước tạo H₃O⁺. Vì thế dung dịch có pH dưới 7 ở 25 °C.',
'Không suy ra mọi dung dịch muối ammonium đều acid vì anion cũng có thể là base. Không nhận biết hóa chất bằng cách ngửi.',
'Dấu hiệu nhận biết NH₄⁺ trên bài toán mô phỏng là phản ứng NH₄⁺ + OH⁻ → NH₃ + H₂O. Số oxi hóa N vẫn là −3, nên đây là chuyển proton.')
add(2,'no','redox','6 · Oxide của nitrogen, nitric acid và phú dưỡng',
'Mưa có thể đưa sản phẩm biến đổi của khí thải trở lại đất và nước. Dinh dưỡng dư thừa trong nước cũng có thể gây hại cho cả hệ sinh thái.',
'NO không màu, bị oxygen oxi hóa thành NO₂ nâu đỏ. Các oxide này góp phần tạo mưa acid và sương mù quang hóa. HNO₃ là acid mạnh, có tính oxi hóa mạnh do N ở +5. Muối nitrate thường tan tốt trong nước.\nDư nitrate và phosphate làm tảo phát triển mạnh. Khối tảo chết bị vi sinh vật phân giải, tiêu thụ oxygen hòa tan, khiến cá có thể thiếu oxygen. Kiểm soát nguồn thải giúp hạn chế phú dưỡng.',
'2NO + O₂ → 2NO₂. N tăng từ +2 lên +4, mỗi nguyên tử N nhường 2e.',
'Tách phần chuyển proton và phần thay đổi số oxi hóa. Trong bài môi trường, chỉ ra chất ban đầu, biến đổi trung gian và hệ quả.',
'Trong phản ứng HNO₃ + NaOH → NaNO₃ + H₂O, N đều +5. Phản ứng chứng minh tính acid, chưa cho thấy tính oxi hóa của N.',
'Không áp dụng máy móc quy tắc kim loại + acid sinh H₂ cho HNO₃. Không đồng nhất phú dưỡng với mưa acid.',
'Phân biệt N tổng và nitrate. Với 62 mg NO₃⁻, phần khối lượng của N là 14/62 nên chỉ có 14 mg N.')
add(2,'s','redox','7 · Sulfur và sulfur dioxide',
'S có thể đứng ở nhiều bậc oxi hóa. Vì vậy muốn đoán vai trò của sulfur phải biết cả chất ban đầu lẫn sản phẩm.',
'Sulfur là chất rắn màu vàng, hầu như không tan trong nước. Dạng phổ biến gồm các vòng S₈. Sulfur được dùng trong lưu hóa cao su. Trong sulfide thông thường S ở −2, trong đơn chất ở 0, trong SO₂ ở +4 và trong sulfate ở +6.\nSO₂ là khí không màu, độc, tan trong nước, là oxide acid và góp phần tạo mưa acid. S ở +4 có thể bị oxi hóa lên +6 hoặc bị khử xuống mức thấp hơn.',
'S(0) → S(+4) + 4e và S(+4) → S(+6) + 2e là sơ đồ biến thiên số oxi hóa, không biểu diễn ion tự do.',
'Gán O thường bằng −2 và H thường bằng +1. Tổng số oxi hóa của các nguyên tử bằng điện tích toàn tiểu phân. Nhân độ thay đổi với số nguyên tử liên quan.',
'2SO₂ + O₂ ⇌ 2SO₃. Hai S tăng từ +4 lên +6, nhường 4e. Hai O trong O₂ nhận 4e. SO₂ là chất khử.',
'SO₂ + 2OH⁻ → SO₃²⁻ + H₂O không đổi mức +4 của S. Đây là phản ứng của oxide acid.',
'Trong mô hình trung hòa SO₂, tỉ lệ mol OH⁻/SO₂ bằng 1 cho HSO₃⁻, bằng 2 cho SO₃²⁻. Nếu ở giữa, đặt hai ẩn và bảo toàn S cùng điện tích để tính lượng mỗi ion.')
add(2,'sulf','redox','8 · Sulfuric acid và sulfate',
'Cùng công thức H₂SO₄ nhưng dung dịch loãng và acid đặc có thể cho những biểu hiện rất khác nhau.',
'H₂SO₄ là acid hai nấc. Dung dịch loãng có tính acid mạnh, phản ứng với base, oxide base và một số kim loại. Acid đặc có tính oxi hóa mạnh và háo nước, rất nguy hiểm. Sulfuric acid có vai trò trong sản xuất phân bón.\nNhiều muối sulfate tan trong nước, riêng BaSO₄ rất ít tan. Trong bài nhận biết, kết tủa trắng với ion Ba²⁺ ở môi trường acid thích hợp gợi ý sulfate khi đã loại trừ chất gây nhiễu.',
'Ba²⁺ + SO₄²⁻ → BaSO₄↓. Một mol kết tủa ứng với một mol sulfate đã phản ứng.',
'Viết phương trình ion. So sánh số mol theo hệ số để tìm chất giới hạn trước khi đổi lượng kết tủa ra khối lượng.',
'Mẫu có 0,010 mol sulfate phản ứng hết với lượng dư Ba²⁺. Có 0,010 mol BaSO₄, M = 137 + 32 + 64 = 233 g/mol. Khối lượng là 2,33 g.',
'Không coi mọi kết tủa trắng đều là BaSO₄. Không suy từ hai proton của H₂SO₄ rằng nấc hai điện li hoàn toàn ở mọi nồng độ.',
'Nếu sulfate là nguồn S duy nhất và được thu hồi hết dưới dạng BaSO₄ thì m(S) = m(BaSO₄) × 32/233. Quan hệ này không cần biết cation ban đầu.')
add(3,'ir','spec','10 · Hợp chất hữu cơ và tín hiệu IR',
'Các liên kết dao động ở những vùng tần số riêng. Khi ánh sáng hồng ngoại bị hấp thụ, phổ để lại dấu hiệu giúp ta khoanh vùng nhóm chức.',
'Hóa học hữu cơ nghiên cứu các hợp chất của carbon, trừ một số hợp chất thường xếp vào vô cơ như CO, CO₂, muối carbonate và carbide. Hydrocarbon chỉ gồm C và H. Dẫn xuất có thêm nguyên tố khác. Liên kết cộng hóa trị phổ biến. Nhiều chất hữu cơ ít tan trong nước, dễ bay hơi hoặc dễ cháy, nhưng có ngoại lệ.\nNhóm chức là nguyên tử hay nhóm nguyên tử gây tính chất hóa học đặc trưng. Các ví dụ gồm –OH của alcohol, –CHO của aldehyde, >C=O của ketone, –COOH của acid và –COO– của ester.',
'IR theo số sóng (cm⁻¹). O–H alcohol có liên kết hydrogen thường rộng khoảng 3200–3600. C=O thường mạnh gần 1700–1750. Đây là vùng gợi ý.',
'Đọc nhãn trục đứng. Trên phổ độ truyền qua, tín hiệu hấp thụ là vùng lõm. Đối chiếu nhiều tín hiệu rồi loại công thức không phù hợp.',
'Giữa CH₃CH₂OH và CH₃OCH₃, chỉ công thức đầu có liên kết O–H. Dải rộng gần 3350 cm⁻¹ ở mẫu tinh khiết ủng hộ công thức đầu.',
'Một tín hiệu C=O không xác định duy nhất ketone. Nhiều nhóm chức khác cũng có liên kết này.',
'O–H của carboxylic acid có thể trải rất rộng, khoảng 2500–3300 cm⁻¹. Dải này cùng tín hiệu C=O giúp phân biệt acid và alcohol trong một tập ứng viên đơn giản.')
add(3,'sep','sep','11 · Tách biệt và tinh chế',
'Một hỗn hợp có thể tách được khi ta tìm ra tính chất khiến các thành phần di chuyển, bay hơi hay kết tinh khác nhau.',
'Chưng cất khai thác chênh lệch độ bay hơi, pha hơi thường giàu chất dễ bay hơi hơn. Chiết lỏng–lỏng dựa vào sự phân bố chất giữa hai dung môi ít hòa tan lẫn nhau. Kết tinh dựa vào độ tan thay đổi, thường theo nhiệt độ. Sắc kí dựa trên mức độ tương tác khác nhau với pha tĩnh và pha động.',
'Khối lượng tan tối đa = S × m(dung môi)/100 khi S tính bằng g chất tan trên 100 g dung môi.',
'Chất lỏng trộn lẫn và khác độ bay hơi → chưng cất. Hai lớp không trộn lẫn → chiết. Chất rắn có độ tan thay đổi mạnh → kết tinh. Hỗn hợp nhiều cấu tử cần phân tích → sắc kí.',
'100 g nước chứa 50 g chất tan. Nếu độ tan cuối bằng 20 g trên 100 g nước và nước không hao hụt, còn 20 g tan. Thu được 50 − 20 = 30 g tinh thể khan.',
'Lớp hữu cơ không nhất thiết ở trên. Vị trí lớp phụ thuộc khối lượng riêng. Sau kết tinh, vẫn còn chất tan trong dung dịch mẹ.',
'Trong sắc kí phẳng, Rf = quãng đường tâm vết / quãng đường mặt trước dung môi, đo từ cùng vạch xuất phát. Chỉ so sánh trong cùng điều kiện.')
add(3,'mf','spec','12 · Công thức phân tử và phổ MS',
'Công thức đơn giản nhất cho biết tỉ lệ. Khối lượng phân tử cho biết phải nhân tỉ lệ ấy lên bao nhiêu lần.',
'Công thức phân tử (CTPT) cho biết số nguyên tử mỗi nguyên tố trong một phân tử. Công thức đơn giản nhất (CTĐGN) rút các chỉ số về bộ số nguyên tối giản. Phổ khối lượng MS phân tách ion theo tỉ số khối lượng trên điện tích m/z. Với ion phân tử M⁺• mang một điện tích dương, m/z cho khối lượng phân tử danh định khi bỏ qua khối lượng electron.',
'x:y:z = %C/12 : %H/1 : %O/16. CTPT = (CTĐGN)ₖ với k = M/M(CTĐGN). Dùng cùng đơn vị g/mol cho hai khối lượng mol.',
'Giả sử có 100 g chất. Đổi từng khối lượng thành mol, chia cho giá trị nhỏ nhất rồi nhân chung để khử phần lẻ. Xác định k nguyên dương, kiểm tra tổng khối lượng và phần trăm.',
'40% C, 6,67% H, còn lại O. Số mol tỉ lệ 3,33 : 6,67 : 3,33 ≈ 1 : 2 : 1. CTĐGN là CH₂O, M = 30 g/mol. Nếu M⁺• ở 60 thì k = 2, được C₂H₄O₂.',
'Đỉnh mạnh nhất là đỉnh cơ sở, có thể là ion mảnh. Không tự động chọn đỉnh cao nhất hoặc ngoài cùng làm ion phân tử.',
'Nếu chỉ có C, H, O thì khi đốt cháy hoàn toàn, n(C) = n(CO₂), n(H) = 2n(H₂O). Tính m(O) bằng hiệu khối lượng vì oxygen trong sản phẩm còn đến từ O₂.')
add(3,'struct','mol','13 · Cấu tạo, đồng đẳng và đồng phân',
'Cùng một bộ nguyên tử nhưng nối khác vị trí có thể tạo các chất có tính chất khác hẳn nhau.',
'Trong phân tử hữu cơ, nguyên tử liên kết theo hóa trị và một thứ tự nhất định. Carbon hóa trị IV có thể tạo mạch thẳng, nhánh hoặc vòng. Tính chất phụ thuộc thành phần và cấu tạo.\nĐồng đẳng có cấu tạo tương tự, tính chất hóa học tương tự, thành phần hơn kém một hay nhiều nhóm CH₂. Đồng phân có cùng CTPT nhưng cấu tạo hoặc cách sắp xếp trong không gian khác nhau. Ở đây chỉ xét đồng phân cấu tạo.',
'Kiểm tra hóa trị thông thường của phân tử trung hòa đơn giản. C có 4, O có 2 và H có 1 đơn vị liên kết. Liên kết đôi tính 2.',
'Vẽ các khung carbon khác nhau. Đặt nhóm chức ở các vị trí không tương đương. Xét nhóm chức khác nếu đề cho phép. Bổ sung H, kiểm tra CTPT và loại hình trùng khi lật mạch.',
'C₃H₈O có hai vị trí –OH khác nhau cho CH₃CH₂CH₂OH và CH₃CH(OH)CH₃. Chia ba C sang hai phía O cho CH₃OCH₂CH₃. Tổng cộng ba đồng phân cấu tạo.',
'Viết ngược CH₃CH₂OH thành HOCH₂CH₃ không thay đổi liên kết. Hơn kém CH₂ nhưng khác loại nhóm chức chưa đủ để kết luận đồng đẳng.',
'Để kiểm tra hai hình có trùng nhau, đánh dấu nguyên tử O rồi liệt kê các nguyên tử kề nó. Nếu một hình có O gắn H còn hình kia có O gắn hai C, chúng không thể trùng.')

// Mỗi dòng chứa bài, đề, đáp án, gợi ý, giải thích và phương án nhiễu (nếu có).
const bank=[
`eq;Dấu hiệu vi mô của cân bằng động là gì?;Hai tốc độ bằng nhau và khác 0;Nghĩ về dòng người qua cửa.;Hai chiều vẫn diễn ra. Vì lượng tạo ra đúng bằng lượng bị tiêu thụ nên nồng độ ổn định.;Mọi phân tử dừng lại;Hai nồng độ bằng nhau;Sản phẩm đã hết
eq;Với A(g) ⇌ 2B(g), Kc có biểu thức nào?;[B]²/[A];Xem hệ số của B.;Hệ số 2 trở thành số mũ của nồng độ B ở tử số. Hệ số A bằng 1.;2[B]/[A];[A]/[B]²;[B]/[A]
shift;Trong các yếu tố sau, yếu tố nào có thể làm đổi Kc của một phản ứng xác định?;Nhiệt độ;Phân biệt tốc độ và hằng số cân bằng.;Hằng số cân bằng phụ thuộc nhiệt độ. Xúc tác và nồng độ không thay đổi Kc ở cùng nhiệt độ.;Xúc tác;Nồng độ chất đầu;Thể tích bình
ion;Trong phản ứng NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, chất nhận proton ở chiều thuận là gì?;NH₃;Tìm chất tăng một H.;NH₃ nhận một H⁺ thành NH₄⁺ nên là base. H₂O mất H⁺ thành OH⁻.;H₂O;NH₄⁺;OH⁻
ion;Chất nào là chất điện li yếu trong nước?;CH₃COOH;Phân biệt tan và điện li.;CH₃COOH chỉ phân li một phần. NaCl, KOH là chất điện li mạnh, đường không điện li.;NaCl;KOH;Đường tinh khiết
ph;Trong nước trung tính ở 25 °C, [OH⁻] bằng bao nhiêu mol/L?;10⁻⁷;Hai ion có nồng độ bằng nhau.;Tích hai nồng độ bằng 10⁻¹⁴. Lấy căn dương thu được 10⁻⁷ M cho mỗi ion.;10⁻¹⁴;7;0
ph;Chỉ thị nào đổi từ không màu sang hồng khi tăng pH qua vùng 8,2–10?;Phenolphthalein;Xét màu ở môi trường base.;Phenolphthalein chuyển hồng trong vùng base này. Quỳ tím chuyển xanh và methyl orange chuyển vàng ở pH lớn.;Quỳ tím;Methyl orange
n;Vì sao N₂ khá trơ ở nhiệt độ thường?;Liên kết ba rất bền;Đếm cặp electron chung.;Hai nguyên tử N dùng chung ba cặp electron. Phá liên kết này đòi hỏi năng lượng lớn.;N₂ không có electron;N₂ là khí hiếm;N₂ không có liên kết
nh;Hình dạng phân tử NH₃ là gì?;Chóp tam giác;Đếm cặp electron riêng của N.;Ba liên kết N–H và một cặp electron riêng tạo bốn vùng electron. Ba H tạo đáy, N nằm ngoài mặt phẳng ấy.;Tam giác phẳng;Thẳng;Vuông phẳng
nh;Ion nào có thể cho một proton để thành NH₃?;NH₄⁺;Kiểm tra điện tích.;NH₄⁺ mất H⁺ cho NH₃ trung hòa. Các ion còn lại không có đủ bốn H.;NO₃⁻;NO₂⁻;OH⁻
no;Khí nào có màu nâu đỏ?;NO₂;Phân biệt NO và NO₂.;NO không màu. Sau khi bị oxi hóa thành NO₂, khí có màu nâu đỏ. Chỉ xét mô tả trên giấy.;NO;N₂;O₂
no;Số oxi hóa của N trong nitrate là bao nhiêu?;+5;Tổng bằng −1.;Đặt số oxi hóa là x. x + 3(−2) = −1 nên x = +5.;+3;−3;+6
s;Trong vòng S₈, số oxi hóa của mỗi S là bao nhiêu?;0;Xét đơn chất.;Liên kết giữa các nguyên tử giống nhau không gây chênh lệch khi quy electron. S trong đơn chất có số oxi hóa 0.;−2;+4;+6
sulf;Công thức của barium sulfate là gì?;BaSO₄;Ghép Ba²⁺ với sulfate.;Ba²⁺ và SO₄²⁻ trung hòa điện tích theo tỉ lệ 1:1, tạo BaSO₄ ít tan.;BaSO₃;Ba₂SO₄;Ba(SO₄)₂
ir;Chất nào thường được xếp vào hợp chất vô cơ?;Na₂CO₃;Nhớ ngoại lệ chứa carbon.;Na₂CO₃ là muối carbonate nên thuộc vô cơ. Ba chất kia là các hợp chất hữu cơ.;CH₄;CH₃OH;CH₃COOH
ir;Nhóm –CHO đặc trưng cho loại chất nào?;Aldehyde;Quan sát H gắn với carbonyl.;Trong –CHO, C của C=O gắn trực tiếp với H. Đây là nhóm chức aldehyde.;Ketone;Ester;Alcohol
sep;Phương pháp nào có pha tĩnh và pha động?;Sắc kí;Một pha di chuyển qua pha kia.;Sự phân bố khác nhau giữa hai pha khiến các chất đi được quãng đường khác nhau trong cùng thời gian.;Chưng cất;Kết tinh;Lọc
mf;Trục ngang của phổ khối lượng thường biểu diễn gì?;m/z;Xét ion mang điện.;MS phân biệt ion theo tỉ số khối lượng trên số đơn vị điện tích. Số sóng thường dùng cho IR.;Số sóng;Nhiệt độ;pH
struct;Cặp nào có cùng công thức phân tử nhưng khác cấu tạo?;CH₃OCH₃ và CH₃CH₂OH;Đếm nguyên tử rồi xét hàng xóm của O.;Cả hai đều là C₂H₆O. Một O gắn hai C, O còn lại gắn C và H nên đó là đồng phân.;CH₄ và C₂H₆;CH₃OH và CH₃CH₂OH;CH₃CH₂OH và HOCH₂CH₃
struct;Hai chất kế tiếp trong cùng dãy đồng đẳng hơn kém nhau bao nhiêu g/mol về khối lượng mol?;14;Xét nhóm CH₂.;Một nhóm CH₂ có khối lượng mol 12 + 2 × 1 = 14 g/mol.;12;16;28`,
`eq;Khi CaCO₃(r) ⇌ CaO(r) + CO₂(k) có đủ hai chất rắn tinh khiết, biểu thức Kc là gì?;[CO₂];Xác định pha.;Hai chất rắn tinh khiết không xuất hiện trong biểu thức. Hệ số CO₂ bằng 1 nên Kc = [CO₂].;[CaO][CO₂];1/[CO₂];[CaCO₃]
eq;Nếu Kc của A ⇌ B bằng 4 thì Kc của 2B ⇌ 2A bằng bao nhiêu?;1/16;Đảo chiều rồi nhân đôi.;Đảo chiều cho 1/4. Nhân đôi hệ số làm biểu thức được bình phương nên kết quả là 1/16.;1/4;8;16
shift;Nén đẳng nhiệt hệ H₂(k) + I₂(k) ⇌ 2HI(k) lí tưởng làm cân bằng chuyển thuận.;Sai;Đếm tổng mol khí.;Hai phía có cùng tổng hệ số khí là 2. Khi mọi nồng độ tăng cùng hệ số, tử và mẫu cùng nhân bình phương hệ số ấy, nên không chuyển dịch.
shift;Phản ứng thuận tỏa nhiệt. Khi làm lạnh, cân bằng chuyển theo chiều nào?;Thuận;Hệ có xu hướng bù nhiệt.;Giảm nhiệt độ ưu tiên chiều giải phóng nhiệt. Đây là chiều thuận dù tốc độ phản ứng có thể giảm.;Nghịch;Không đổi
shift;Thêm xúc tác có thể rút ngắn thời gian đạt cân bằng mà không đổi thành phần cân bằng ở cùng nhiệt độ.;Đúng;Xúc tác tác động lên cả hai chiều.;Xúc tác làm tăng tốc độ đạt cân bằng. Kc và thành phần cân bằng không đổi khi giữ nguyên các điều kiện khác.
ion;HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻. Trong chiều thuận, HCO₃⁻ là gì?;Base;So số H ở hai vế.;HCO₃⁻ nhận một H⁺ từ nước để tạo H₂CO₃. Theo Brønsted–Lowry đó là base.;Acid;Chất oxi hóa;Chất khử
ion;Vì sao dung dịch glucose tinh khiết dẫn điện rất kém?;Glucose tan thành phân tử trung hòa;Hạt nào tải điện?;Glucose không điện li thành ion. Chủ yếu chỉ còn rất ít ion từ sự tự điện li của nước.;Glucose không tan;Glucose là muối;Glucose mất mọi electron
ph;Ở 25 °C, dung dịch pH 3 có [H⁺] gấp mấy lần dung dịch pH 5?;100;So sánh hai lũy thừa 10.;Tỉ số bằng 10⁻³/10⁻⁵ = 10² = 100. pH nhỏ hơn ứng với [H⁺] lớn hơn.;2;10;0,01
ph;Mọi điểm tương đương acid–base đều có pH 7 ở 25 °C.;Sai;Xét ion liên hợp của acid yếu.;Khi acid yếu được trung hòa bởi base mạnh, anion liên hợp có thể nhận proton từ nước và tạo OH⁻. Vì thế điểm tương đương có thể có pH trên 7.
n;Trong phản ứng N₂ + 3H₂ ⇌ 2NH₃, N₂ là chất gì trong chiều thuận?;Chất oxi hóa;Theo dõi N từ 0 xuống −3.;Mỗi N giảm số oxi hóa nên nhận 3e theo quy ước. Chất nhận electron là chất oxi hóa.;Chất khử;Xúc tác;Chất trơ
nh;Vì sao NH₄Cl tan trong nước cho môi trường acid?;NH₄⁺ chuyển proton sang nước;Xét riêng từng ion.;NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺. Cl⁻ là base liên hợp rất yếu của HCl nên ảnh hưởng không đáng kể.;Cl⁻ giải phóng H⁺;NH₄⁺ tạo OH⁻;Muối nào cũng acid
no;Vì sao phú dưỡng có thể làm cá thiếu oxygen sau khi tảo chết?;Vi sinh vật phân giải tiêu thụ oxygen;Tìm khâu làm giảm oxygen hòa tan.;Sinh khối chết tăng làm hô hấp của các vi sinh vật phân hủy tăng. O₂ hòa tan có thể bị tiêu thụ nhanh hơn tốc độ bổ sung.;Nước tự ngừng hòa tan mọi khí;Nitrate hấp thụ toàn bộ ánh sáng;Cá ngừng cần oxygen
no;HNO₃ + KOH → KNO₃ + H₂O là phản ứng trung hòa, không có sự thay đổi số oxi hóa.;Đúng;So sánh số oxi hóa trước và sau.;N vẫn +5, K vẫn +1, H vẫn +1 và O vẫn −2. Chỉ có sự trung hòa H⁺ và OH⁻.
s;SO₂ vừa có tính khử vừa có tính oxi hóa vì sao?;S ở mức oxi hóa trung gian;Đặt +4 giữa 0 và +6.;Từ +4, S có thể nhường 2e lên +6 hoặc nhận electron xuống mức thấp hơn. Hướng cụ thể phụ thuộc chất phản ứng.;S ở mức cao nhất;O luôn nhường electron;SO₂ là đơn chất
sulf;Trong mô hình ion có cả CO₃²⁻ và SO₄²⁻, kết tủa trắng với Ba²⁺ chứng minh riêng sulfate.;Sai;Xét BaCO₃.;Cả BaSO₄ và BaCO₃ đều ít tan và màu trắng. Phải kiểm soát ion gây nhiễu mới suy luận được.
ir;Phổ IR của chất C₂H₆O tinh khiết có dải O–H rộng ở 3350 cm⁻¹. Chọn cấu tạo phù hợp.;CH₃CH₂OH;Xem O có gắn H không.;Chỉ CH₃CH₂OH vừa có hai C, sáu H, một O vừa có O–H. Ether không có O–H và CH₃OH thiếu một C.;CH₃OCH₃;CH₃OH
sep;Muốn thu dung môi dễ bay hơi từ dung dịch chứa muối không bay hơi, chọn nguyên lí nào?;Chưng cất;Pha hơi chứa chất nào?;Pha hơi chứa chủ yếu dung môi. Ngưng tụ pha hơi cho chất lỏng tách khỏi muối. Lọc không giữ được ion hòa tan.;Lọc giấy;Gạn hai lớp;Dùng nam châm
sep;Trong sắc kí phẳng, chất bám pha tĩnh mạnh hơn thường đi ngắn hơn khi các yếu tố khác như nhau.;Đúng;Xét thời gian đi cùng pha động.;Chất được giữ lâu hơn ở pha tĩnh có ít thời gian đi theo pha động. Vì vậy nó thường đi ngắn hơn.
mf;Phổ MS có đỉnh cơ sở 31 và ion phân tử đơn điện tích xác định ở 46. Khối lượng phân tử danh định bằng bao nhiêu u?;46;Phân biệt cường độ với m/z.;Đỉnh cơ sở mạnh nhất có thể là mảnh. Ion phân tử có z = 1 nên khối lượng danh định bằng 46 u.;31;77;15
struct;CH₃CH₂OH và CH₃OCH₃ có phải đồng đẳng không?;Không, chúng là đồng phân;Xét cả thành phần và nhóm chức.;Hai chất cùng C₂H₆O nhưng khác kiểu liên kết của O. Cùng công thức phân tử không thể hơn kém nhau một hay nhiều CH₂.;Có, vì cùng số C;Có, vì đều có O;Không, chúng là cùng một chất`,
`eq;Phản ứng A + B ⇌ C trong dung dịch có [A] = 0,2 M, [B] = 0,5 M, [C] = 0,3 M ở cân bằng. Tính giá trị số của Kc.;3;Dùng hệ số 1:1:1.;Kc = [C]/([A][B]) = 0,3/(0,2 × 0,5) = 3. Dùng đúng nồng độ cân bằng.
eq;H₂ + I₂ ⇌ 2HI (khí). Ban đầu trong 2 L có 2 mol H₂ và 1 mol I₂, không có HI. Ở cân bằng có 1 mol HI. Còn bao nhiêu mol H₂?;1,5|1.5;Hai mol HI cần một mol H₂.;Tạo 1 mol HI tiêu thụ 0,5 mol mỗi chất đầu. Còn 2 − 0,5 = 1,5 mol H₂ và 0,5 mol I₂. Đề hỏi mol nên chưa chia thể tích.
shift;Với A ⇌ B trong dung dịch, Kc = 4. Tại một thời điểm [A] = 0,2 M và [B] = 0,6 M. Hệ sẽ biến đổi thế nào?;Tạo thêm B;So Qc với Kc.;Qc = 0,6/0,2 = 3 < 4. Tạo B từ A vừa làm tăng tử vừa giảm mẫu cho tới khi đạt Kc.;Tạo thêm A;Đã cân bằng
ion;0,020 mol CaCl₂ điện li hoàn toàn trong 0,50 L dung dịch. Tính [Cl⁻] theo mol/L.;0,08|0.08;Đếm số ion chloride trong một đơn vị muối.;CaCl₂ → Ca²⁺ + 2Cl⁻. n(Cl⁻) = 2 × 0,020 = 0,040 mol. Chia cho 0,50 L được 0,080 M.
ion;Dung dịch chỉ xét Na⁺ 0,12 M, Mg²⁺ 0,04 M và Cl⁻. Tính [Cl⁻] theo mol/L, bỏ qua ion của nước.;0,2|0.2;Cân bằng điện tích, không cân bằng số hạt.;Mỗi Mg²⁺ mang hai điện tích dương. [Cl⁻] = 0,12 + 2 × 0,04 = 0,20 mol/L để tổng điện tích bằng 0.
ph;Dung dịch NaOH 0,001 M ở 25 °C có pH bao nhiêu?;11;Tính [H⁺] bằng tích số ion.;NaOH điện li hoàn toàn cho [OH⁻] ≈ 10⁻³ M. [H⁺] ≈ 10⁻¹⁴/10⁻³ = 10⁻¹¹ M. pH = 11, phù hợp môi trường base.
ph;Pha loãng HCl pH 2 từ 10 mL thành 1 L ở 25 °C. Tính pH cuối, bỏ qua sự điện li của nước.;4;Số mol HCl không đổi.;[H⁺] đầu = 10⁻² M. Thể tích tăng 100 lần nên nồng độ giảm 100 lần còn 10⁻⁴ M. pH cuối là 4.
ph;20 mL HCl được trung hòa vừa đủ bởi 15 mL NaOH 0,20 M. Tính C của HCl theo mol/L.;0,15|0.15;Đổi mL sang L.;HCl + NaOH → NaCl + H₂O. n(HCl) = n(NaOH) = 0,015 × 0,20 = 0,003 mol. C = 0,003/0,020 = 0,15 M.
n;Giả sử toàn bộ N trong 0,25 mol N₂ chuyển thành NO. Có bao nhiêu gam NO? Cho N = 14, O = 16.;15;Bảo toàn nguyên tử N.;Một N₂ chứa hai N. n(NO) = 2 × 0,25 = 0,50 mol. M(NO) = 30 g/mol nên m = 15 g.
nh;Tính phần trăm khối lượng N trong (NH₄)₂SO₄, làm tròn đến 0,1%. Nhập số không kèm %. Cho H = 1, N = 14, S = 32, O = 16.;21,2|21.2;Đếm cả hai nhóm ammonium.;M = 2 × 18 + 32 + 64 = 132 g/mol. Mỗi mol chứa 28 g N. Tỉ lệ 28/132 × 100 ≈ 21,2%, nhỏ hơn 100%.
no;Mẫu nước có 31 mg NO₃⁻/L. Tính số mg N từ nitrate trong 2 L mẫu. Cho N = 14, O = 16.;14;Đổi từ nitrate sang N bằng tỉ lệ khối lượng.;2 L có 62 mg nitrate. Phần khối lượng N là 14/(14 + 3 × 16) = 14/62. Kết quả 62 × 14/62 = 14 mg N.
no;Theo 2NO + O₂ → 2NO₂, khi 0,4 mol NO chuyển hóa hoàn toàn, bao nhiêu mol electron được trao đổi theo quy ước?;0,8|0.8;Xét một nguyên tử N.;N từ +2 lên +4 nhường 2e. 0,4 mol NO nhường 0,8 mol e. O₂ nhận đúng lượng này nên không cộng thêm.
s;Trong SO₃²⁻, số oxi hóa của S bằng bao nhiêu?;4|+4;Tổng số oxi hóa bằng điện tích ion.;x + 3 × (−2) = −2 nên x = +4. Đây là sulfite, khác sulfate có S ở +6.
sulf;Mẫu có 0,015 mol SO₄²⁻ và 0,010 mol Ba²⁺. Tính gam kết tủa nếu phản ứng hoàn toàn. Cho M(BaSO₄) = 233 g/mol.;2,33|2.33;Tìm ion giới hạn.;Ba²⁺ + SO₄²⁻ → BaSO₄. Tỉ lệ 1:1 nên Ba²⁺ hết trước. m = 0,010 × 233 = 2,33 g. Sulfate dư 0,005 mol.
sulf;0,025 mol H₂SO₄ được trung hòa hoàn toàn thành muối sulfate bằng bao nhiêu mol OH⁻?;0,05|0.05;Đếm proton có thể trung hòa.;H₂SO₄ + 2OH⁻ → SO₄²⁻ + 2H₂O. Trung hòa hoàn toàn cần 2 × 0,025 = 0,050 mol OH⁻.
ir;Mẫu C₂H₄O₂ có dải rất rộng ở 2500–3300 cm⁻¹ và dải C=O mạnh gần 1710 cm⁻¹. Chọn chất phù hợp nhất.;CH₃COOH;Xét đồng thời hai vùng IR.;Nhóm –COOH có cả O–H acid và C=O. HCOOCH₃ có C=O nhưng thiếu O–H. CH₃CH₂OH không có C=O và sai CTPT.;HCOOCH₃;CH₃CH₂OH
sep;Độ tan giảm từ 60 xuống 20 g trên 100 g nước. Dung dịch ban đầu bão hòa với 150 g nước. Bao nhiêu gam tinh thể khan tách ra, bỏ qua bay hơi?;60;Tính lượng tan ở từng trạng thái.;Ban đầu tan 60 × 1,5 = 90 g. Cuối cùng còn tan 20 × 1,5 = 30 g. Tách được 90 − 30 = 60 g.
sep;Từ vạch xuất phát, mặt trước dung môi đi được 8 cm, tâm vết đi 6 cm. Tính Rf.;0,75|0.75;Dùng cùng gốc đo.;Rf = 6/8 = 0,75. Hai độ dài cùng đơn vị nên Rf không có đơn vị và nằm trong khoảng 0 đến 1.
mf;Chất có CTĐGN CH₂O và khối lượng mol 180 g/mol. Phân tử có mấy nguyên tử H? Cho C = 12, H = 1, O = 16.;12;Tìm hệ số nhân cho tất cả chỉ số.;M(CH₂O) = 30 g/mol nên k = 180/30 = 6. CTPT C₆H₁₂O₆ chứa 2 × 6 = 12 nguyên tử H.
struct;Có bao nhiêu đồng phân cấu tạo của C₃H₈O chứa nhóm –OH?;2;So sánh hai đầu mạch.;Ba C chỉ tạo một khung mạch hở. –OH ở đầu mạch hoặc ở C giữa. Đầu còn lại đối xứng nên không tạo chất thứ ba. Ether bị loại bởi đề.`,
`eq;A(k) ⇌ 2B(k). Ban đầu [A] = 1 M, [B] = 0. Giá trị số Kc = 2. Tính [A] cân bằng theo mol/L.;0,5|0.5;Gọi x là nồng độ A đã mất.;[A] = 1 − x, [B] = 2x. Do đó 4x²/(1 − x) = 2 hay (2x − 1)(x + 1) = 0. Loại x = −1, nhận x = 0,5. [A] còn 0,5 M. Kiểm tra 1²/0,5 = 2.
shift;Hệ khí lí tưởng 2A ⇌ B đang cân bằng. Giảm thể tích còn một nửa ở nhiệt độ cố định. Giải thích Qc ngay sau nén và chiều dịch chuyển.;Tự luận;Xét lúc chưa kịp phản ứng.;Một điểm cho nhận xét cả hai nồng độ tăng gấp đôi. Một điểm cho Qc mới = 2[B]/(2[A])² = Kc/2. Một điểm cho kết luận Qc < Kc nên hệ tạo thêm B, phù hợp chiều giảm số mol khí.
ph;Trộn 40 mL HCl 0,040 M với 60 mL NaOH 0,010 M ở 25 °C. Giả sử thể tích cộng được. Tính pH.;2;Tính mol dư rồi chia tổng thể tích.;H⁺ + OH⁻ → H₂O. Ban đầu có 1,6 mmol H⁺ và 0,6 mmol OH⁻. Dư 1 mmol H⁺ trong 100 mL, tức 10⁻² M. Vậy pH = 2.
ph;Một dung dịch chỉ chứa HCl nồng độ 10⁻⁸ M ở 25 °C. Vì sao tính pH = 8 là sai? Ước lượng pH theo mô hình lí tưởng.;Tự luận;Đặt h = [H⁺] rồi dùng cân bằng điện tích.;Một điểm cho việc tính cả nước vì C nhỏ hơn 10⁻⁷ M. Một điểm cho h = 10⁻⁸ + 10⁻¹⁴/h. Một điểm cho nghiệm dương h ≈ 1,051 × 10⁻⁷ M, pH ≈ 6,98. Dung dịch vẫn hơi acid.
nh;Dung dịch mô hình NH₃ 0,020 M có pH 10,8 ở 25 °C. Tính phần trăm NH₃ đã nhận proton, bỏ qua OH⁻ do nước tự điện li. Làm tròn 0,1%, nhập số.;3,2|3.2;Mỗi NH₄⁺ sinh ra đi kèm một OH⁻.;[H⁺] = 10^(−10,8) M nên [OH⁻] ≈ 10^(−3,2) ≈ 0,000631 M. NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Phần trăm là 0,000631/0,020 × 100 ≈ 3,2%.
no;Trong mô hình, 0,20 mol nguyên tử N ban đầu ở +5 chuyển hết về hai mức +2 và +4, nhận tổng cộng 0,36 mol e. Bao nhiêu mol N về +2?;0,08|0.08;Mỗi nhánh nhận lần lượt 3e và 1e.;Gọi x mol N về +2. Bảo toàn N cho 0,20 − x mol về +4. Bảo toàn e cho 3x + 0,20 − x = 0,36. Suy ra x = 0,08 mol, còn lại 0,12 mol.
s;Trong mô hình dung dịch, 0,10 mol SO₂ tương tác hết với 0,16 mol OH⁻ chỉ tạo HSO₃⁻, SO₃²⁻ và nước. Tính mol SO₃²⁻.;0,06|0.06;Bảo toàn S và điện tích.;Gọi x và y là mol HSO₃⁻ và SO₃²⁻. Bảo toàn S cho x + y = 0,10. Điện tích cho x + 2y = 0,16. Trừ hai dòng được y = 0,06 mol, x = 0,04 mol.
sep;Dung dịch bão hòa ban đầu nặng 140 g, độ tan 40 g trên 100 g nước. Sau khi mất 20 g nước, độ tan cuối là 15 g trên 100 g nước. Tính khối lượng tinh thể khan tách ra theo gam.;28;Tách riêng khối lượng nước và chất tan.;Ban đầu có 100 g nước và 40 g chất tan. Sau bay hơi còn 80 g nước nên chỉ hòa tan 15 × 80/100 = 12 g. Tách ra 28 g. Kiểm tra 80 + 12 + 28 + 20 = 140.
mf;Đốt cháy hoàn toàn 4,6 g chất chỉ chứa C, H, O cho 8,8 g CO₂ và 5,4 g H₂O. Ion phân tử đơn điện tích có m/z = 46. Xác định CTPT. Cho C = 12, H = 1, O = 16.;Tự luận;Tính m(C), m(H) trước, rồi lấy hiệu để tìm m(O).;Một điểm cho n(C) = 8,8/44 = 0,2 mol và n(H) = 2 × 5,4/18 = 0,6 mol. Một điểm cho m(O) = 4,6 − 2,4 − 0,6 = 1,6 g, n(O) = 0,1 mol. Một điểm cho tỉ lệ 2:6:1, M(C₂H₆O) = 46 g/mol khớp MS nên CTPT là C₂H₆O.
struct;X có CTPT C₃H₈O, phổ IR đủ rõ không cho dải O–H. Lập luận để tìm cấu tạo phù hợp và giải thích vì sao viết ngược mạch không thêm đồng phân.;Tự luận;Xét hai cách nối của O hóa trị II.;Một điểm cho loại hai alcohol do không có tín hiệu O–H. Một điểm cho O nối hai gốc carbon, chỉ có cách chia 3 thành 1 + 2. Một điểm cho CH₃OCH₂CH₃. Đổi trái phải vẫn giữ nguyên các cặp nguyên tử liên kết nên chỉ có một ether.`]
bank.forEach((block,i)=>block.split('\n').forEach((line,j)=>{
 const [lesson,q,sol,hint,solution,...wrong]=line.split(';')
 const tf=['Đúng','Sai'].includes(sol),manual=sol==='Tự luận'
 const options=tf?['Đúng','Sai']:wrong.length?wrong:undefined
 if(options&&!tf)options.splice((j*7+i*3+2)%(wrong.length+1),0,sol)
 questions.push({id:'c'+(i+1)+'-'+(j+1),lesson,q,level:i+1,type:manual?'Tự luận':tf?'Đúng/sai':options?'Trắc nghiệm':'Trả lời ngắn',options,answer:manual?'Xem hướng dẫn chấm':sol,hint,solution})
}))
function table(id,heading,rows){
 const [heads,...body]=rows.split('|').map(row=>row.split('~'))
 const cells=(row,tag)=>'<tr>'+row.map(x=>'<'+tag+'>'+x+'</'+tag+'>').join('')+'</tr>'
 lessons.find(l=>l.id===id).html='<h3>'+heading+'</h3><div class="scroll"><table><thead>'+cells(heads,'th')+'</thead><tbody>'+body.map(r=>cells(r,'td')).join('')+'</tbody></table></div>'
}
table('eq','Bảng nồng độ cho ví dụ H₂ + I₂ ⇌ 2HI','mol/L~H₂~I₂~HI|Ban đầu~1~1~0|Thay đổi~−x~−x~+2x|Cân bằng~1 − x~1 − x~2x|Với x = 0,6~0,4~0,4~1,2')
table('shift','Thử với N₂ + 3H₂ ⇌ 2NH₃, chiều thuận tỏa nhiệt','Thay đổi riêng lẻ~Dịch chuyển~Kc|Thêm H₂ ở thể tích cố định~Thuận~Không đổi|Lấy bớt NH₃~Thuận~Không đổi|Tăng thể tích bình~Nghịch~Không đổi|Hạ nhiệt độ~Thuận~Tăng|Thêm xúc tác~Không dịch chuyển~Không đổi')
table('ion','Nhìn tiểu phân để phân biệt','Chất tan~Tiểu phân do chất tan tạo ra~Phân loại|KCl~K⁺, Cl⁻~Điện li mạnh|CH₃COOH~Chủ yếu CH₃COOH, ít CH₃COO⁻ và H₃O⁺~Điện li yếu|Glucose~Các phân tử glucose~Không điện li')
table('ph','Đọc nhanh đường chuẩn độ ở 25 °C','25 mL acid mạnh 0,10 M, một nấc~Base mạnh 0,10 M một nấc đã thêm~pH|Ban đầu~0 mL~1,00|Còn 0,50 mmol H⁺ dư~20 mL~1,95|Vừa đủ~25 mL~7,00|Dư 0,50 mmol OH⁻~30 mL~11,96')
table('n','Nitrogen đi qua những dạng nào?','Quá trình~Chuyển đổi chính|Cố định nitrogen sinh học~N₂ thành dạng ammonia hoặc ammonium|Nitrate hóa~NH₄⁺ qua NO₂⁻ thành NO₃⁻|Đồng hóa~Dạng vô cơ vào chất hữu cơ của tế bào|Ammonium hóa~Nitrogen hữu cơ trở lại dạng ammonium|Phản nitrate hóa hoàn toàn~Nitrate trở thành N₂')
table('nh','Hai tiểu phân gần tên, khác hành vi','Đặc điểm~NH₃~NH₄⁺|Cấu trúc~Chóp tam giác~Tứ diện|Cặp electron riêng trên N~Một~Không còn|Trong nước~Nhận H⁺~Cho H⁺|Số oxi hóa của N~−3~−3')
table('no','Phân biệt hai vấn đề môi trường','Mắt xích~Mưa acid~Phú dưỡng|Nguồn~NOₓ và SO₂ trong khí quyển~Nitrogen và phosphorus dư trong nước|Biến đổi~Tạo các acid trong khí quyển~Tảo tăng mạnh rồi chết, sinh khối bị phân giải|Hậu quả~Nước và đất bị acid hóa, công trình bị ăn mòn~Oxygen hòa tan giảm, động vật thủy sinh dễ chết|Giảm tác động~Giảm phát thải khí gây ô nhiễm~Xử lí nước thải, hạn chế thất thoát dinh dưỡng')
table('s','Cùng nguyên tố S, nhiều mức oxi hóa','Dạng~Số oxi hóa của S~Vai trò có thể có của S|Sulfide S²⁻~−2~Nhường electron|Sulfur S₈~0~Nhận hoặc nhường electron|Sulfur dioxide SO₂~+4~Nhận hoặc nhường electron|Sulfate SO₄²⁻~+6~Chỉ có thể giảm nếu số oxi hóa của S thay đổi')
table('sulf','Bốn phương trình ion thường gặp trên giấy','Tình huống~Phương trình ion rút gọn|Trung hòa~H⁺ + OH⁻ → H₂O|Oxide base gặp acid~CuO + 2H⁺ → Cu²⁺ + H₂O|Carbonate gặp acid dư~CO₃²⁻ + 2H⁺ → CO₂ + H₂O|Tạo kết tủa~Ba²⁺ + SO₄²⁻ → BaSO₄↓')
table('ir','Khoanh vùng nhóm chức từ cấu tạo','Loại~Ví dụ~Điểm nhận ra|Alcohol~CH₃OH~O–H, không có C=O|Ether~CH₃OCH₃~C–O–C, không có C=O|Aldehyde~CH₃CHO~C=O ở đầu mạch gắn H|Ketone~CH₃COCH₃~C=O nằm giữa hai C|Carboxylic acid~CH₃COOH~C=O và O–H cùng gắn trên một carbon|Ester~HCOOCH₃~Có liên kết C(=O)–O–C')
table('sep','Chọn theo mục tiêu cần thu','Tình huống~Phương pháp~Dữ kiện quyết định|Thu nước từ nước muối~Chưng cất~Muối không bay hơi đáng kể|Chuyển chất tan sang pha thứ hai~Chiết~Chất tan phân bố khác nhau giữa hai pha|Thu tinh thể từ dung dịch~Kết tinh~Độ tan biến đổi|Phân biệt sắc tố trong một vết màu~Sắc kí~Khác ái lực với hai pha')
table('mf','Câu hỏi mà mỗi nguồn dữ kiện trả lời được','Dữ kiện~Có thể suy ra~Chưa chắc suy ra|Phần trăm khối lượng~Tỉ lệ mol tối giản~Số nguyên tử thật|Ion phân tử đơn điện tích~Khối lượng phân tử danh định~Trật tự liên kết|Phổ IR~Một số liên kết và nhóm chức~Mọi chi tiết cấu tạo')
table('struct','Đếm đồng phân C₃H₈O bằng vị trí của O','O nối với~Cấu tạo~Số chất|Một H, một C đầu mạch~CH₃CH₂CH₂OH~1|Một H, một C giữa mạch~CH₃CH(OH)CH₃~1|Hai nguyên tử C~CH₃OCH₂CH₃~1')
register('chemistry',lessons,questions)
})()




