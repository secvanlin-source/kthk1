;(()=>{
const lessons=[],questions=[]
function lesson(n,title,lab,intro,core,formula,method,example,trap,advanced){
 lessons.push({id:'b'+n,title:'Bài '+n+' · '+title,lab,intro,core,formula,method,example,trap,advanced,chapter:n<14?'1. Trao đổi chất và chuyển hóa năng lượng ở sinh vật':'2. Cảm ứng ở sinh vật'})
}
lesson(1,'Trao đổi chất và chuyển hóa năng lượng','energy',
'Cây non lớn lên dù lượng đất trong chậu gần như không đổi. Carbon trong thân lá đến chủ yếu từ CO₂ trong không khí. Ánh sáng cung cấp năng lượng để cây xây dựng chất hữu cơ.',
'Cơ thể lấy chất từ môi trường, vận chuyển, biến đổi rồi thải sản phẩm. Trong tế bào, đồng hóa tổng hợp chất phức tạp và cần năng lượng. Dị hóa phân giải chất, giải phóng năng lượng, một phần được tích lũy trong ATP để cung cấp cho hoạt động sống.\nSinh vật tự dưỡng lấy carbon chủ yếu từ CO₂, dùng năng lượng ánh sáng hoặc năng lượng hóa học. Sinh vật dị dưỡng sử dụng nguồn carbon hữu cơ có sẵn.',
'Nguồn carbon quyết định kiểu tự dưỡng hay dị dưỡng. ATP chuyển năng lượng giữa các phản ứng.',
'Tách hai câu hỏi. Carbon được lấy từ đâu? Năng lượng để tổng hợp chất đến từ đâu? Xét riêng từng câu rồi ghép kết luận.',
'Tảo lục ngoài nắng dùng CO₂ tạo đường nên quang tự dưỡng. Nấm nhận đường từ gỗ mục nên dị dưỡng dù cả hai cùng nhận nước và muối khoáng.',
'Cây tự dưỡng vẫn phải hô hấp để chuyển năng lượng trong chất hữu cơ thành ATP dùng cho tế bào.',
'Vật chất có thể quay lại môi trường và được sinh vật khác tái sử dụng. Năng lượng truyền qua các bậc dinh dưỡng, một phần phân tán dưới dạng nhiệt ở mỗi bậc.')
lesson(2,'Nước, khoáng và hai dòng vận chuyển','water',
'Khi không khí khô, lá mất nước nhanh. Nếu rễ hút bù không kịp, tế bào giảm sức trương và lá rũ xuống.',
'Nước đi qua màng bằng thẩm thấu từ nơi có thế nước cao tới thấp. Ion khoáng đi thụ động theo gradient điện hóa hoặc được vận chuyển chủ động nhờ năng lượng. Nước và ion đi qua gian bào hoặc tế bào chất của vỏ rễ. Đai Caspary ở nội bì chặn đường gian bào, buộc dòng đi qua màng chọn lọc.\nMạch gỗ gồm chủ yếu tế bào dẫn chết. Lực hút do thoát hơi nước qua khí khổng, lực liên kết giữa các phân tử nước và với thành mạch, cùng áp suất rễ giúp duy trì dòng lên. Mạch rây có ống rây sống và tế bào kèm, vận chuyển sucrose từ cơ quan nguồn đến nơi sử dụng hoặc dự trữ nhờ chênh lệch áp suất.\nRễ nhận nitrogen chủ yếu ở dạng NO₃⁻ và NH₄⁺. Nitrate được khử thành ammonium trước khi tích hợp vào amino acid. N có trong protein, Mg trong diệp lục, P trong ATP, K tham gia điều tiết khí khổng.',
'Cân bằng nước trong một khoảng thời gian ≈ nước hấp thụ − nước mất đi.',
'Xác định chất di chuyển, nơi xuất phát và nơi nhận. Sau đó tìm động lực. Tách nước thoát qua khí khổng khỏi phần nhỏ thoát qua lớp cutin.',
'Trưa nắng cây nhận 24 mL và mất 30 mL trong cùng một giờ. Lượng nước giảm 6 mL. Khí khổng có xu hướng khép giúp giảm mất nước nhưng CO₂ cũng khó vào lá hơn.',
'Đất ướt vẫn có thể gây hạn sinh lí nếu quá mặn, vì thế nước đất thấp. Mạch rây có thể dẫn lên chồi non.',
'Ở một cây, củ là nơi nhận đường khi tích lũy và có thể thành nguồn lúc nảy mầm. Chiều dòng trong các ống rây khác nhau vì vậy có thể khác nhau.')
lesson(3,'Thực hành đọc dữ liệu về nước và khoáng','water',
'Một bó mạch đổi màu cho biết đường nước đi. Muốn biết nước mất nhanh hay chậm cần thêm đại lượng đo theo thời gian.',
'Màu đi theo nước giúp nhận biết mô dẫn trên lát cắt. Sự giảm khối lượng hệ cây và chậu có bề mặt đất được che phản ánh chủ yếu lượng nước thoát qua cây trong thời gian ngắn. So sánh cây đủ khoáng với nhóm thiếu một nguyên tố giúp khảo sát vai trò nguyên tố đó.',
'Tốc độ mất nước trung bình = (khối lượng đầu − khối lượng cuối) / thời gian.',
'Chọn nhóm đối chứng. Giữ giống, diện tích lá, ánh sáng và thời gian tương đương trừ yếu tố khảo sát. Ghi đơn vị, tính tốc độ rồi mới so sánh.',
'A giảm 6 g trong 30 phút, B giảm 9 g trong 60 phút. A mất 0,20 g/phút, B mất 0,15 g/phút. A nhanh hơn dù tổng lượng nhỏ hơn.',
'Nước rễ hút vào có thể được giữ lại trong mô. Tốc độ hút nước chỉ là đại lượng thay thế gần đúng cho thoát hơi nước.',
'Khi diện tích lá khác nhau, chia tốc độ cho tổng diện tích lá. Báo cáo trung bình nhiều cây để giảm ảnh hưởng sai khác cá thể.')
lesson(4,'Quang hợp ở thực vật','photo',
'Lá dùng ánh sáng để tách nước và tích lũy năng lượng hóa học. Nhờ đó lá có thể ghép carbon từ CO₂ vào hợp chất hữu cơ.',
'Ở màng thylakoid, hệ sắc tố gồm diệp lục và carotenoid thu ánh sáng. Pha sáng phân li nước, giải phóng O₂, tạo ATP và NADPH. Trong chất nền lục lạp, chu trình Calvin cố định CO₂ vào RuBP, khử sản phẩm nhờ ATP và NADPH rồi tái sinh RuBP. Một phần đường ba carbon (G3P) dùng tổng hợp carbohydrate.\nC3 như lúa có sản phẩm ổn định đầu tiên là hợp chất 3C. C4 như ngô cố định CO₂ ban đầu thành chất 4C ở tế bào thịt lá, giải phóng CO₂ ở tế bào bao bó mạch cho Calvin. CAM như dứa thường mở khí khổng ban đêm, dự trữ acid hữu cơ và giải phóng CO₂ ban ngày cho Calvin.\nÁnh sáng và CO₂ chỉ giúp tăng cường độ quang hợp đến mức bão hòa khi các yếu tố khác thích hợp. Nhiệt độ chi phối enzyme, thiếu nước có thể làm khí khổng đóng.',
'Phương trình gộp đơn giản hóa khi có ánh sáng và hệ sắc tố\n6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. O₂ thoát ra có nguồn gốc từ nước.',
'Khi so sánh ba nhóm, ghi lần lượt chất cố định đầu tiên, nơi và lúc nhận CO₂, nơi diễn ra Calvin. Với đồ thị, phân biệt điểm bù (trao đổi CO₂ ròng bằng 0) và bão hòa (tăng ánh sáng không còn làm tốc độ tăng đáng kể).',
'Cây nhận CO₂ chủ yếu ban đêm, lượng acid hữu cơ tăng tới sáng rồi giảm trong ngày. Hai dấu hiệu khớp CAM vì acid tích lũy ban đêm được dùng làm nguồn CO₂ nội sinh ban ngày.',
'Tên “pha tối” dễ gây nhầm. Calvin không cần photon trực tiếp nhưng thường diễn ra ban ngày nhờ sản phẩm pha sáng. C4 và CAM đều có Calvin.',
'Trong môi trường nóng sáng, việc tập trung CO₂ gần Rubisco giúp C4 hạn chế quang hô hấp. Cơ chế này cần thêm ATP nên không phải lúc nào C4 cũng có lợi thế.')
lesson(5,'Thực hành phân tích bằng chứng quang hợp','photo',
'Nếu chỉ phần lá được chiếu sáng tích lũy tinh bột, ánh sáng có thể là nguyên nhân. Cần biết trước đó lá có sẵn tinh bột hay chưa.',
'Trong mô hình dữ liệu lớp học, phản ứng màu xanh tím với iodine cho biết có tinh bột. Hình ảnh sắc kí cho thấy các sắc tố có độ di chuyển khác nhau. Lượng O₂ ròng do cây thủy sinh giải phóng phản ánh quang hợp sau khi trừ phần tiêu thụ do hô hấp.',
'Trao đổi O₂ ròng = O₂ tạo ra − O₂ tiêu thụ trong cùng thời gian.',
'Kiểm tra nền tinh bột ban đầu, so sánh vùng sáng và vùng bị che trên cùng lá. Với bảng khí, quy đổi về cùng thời gian và lượng mô.',
'Vùng sáng chuyển xanh tím, vùng che không đổi, nền ban đầu không có tinh bột. Kết luận ánh sáng cần cho tích lũy tinh bột ở lá này trong điều kiện đang xét.',
'Đếm bọt khí có sai số vì kích thước bọt khác nhau. Không xem mỗi bọt là một thể tích cố định khi chưa kiểm chứng.',
'Nếu giả sử hô hấp trong sáng bằng trong tối, có thể ước lượng O₂ tạo ra bằng lượng thoát ròng trong sáng cộng lượng tiêu thụ trong tối trên cùng đơn vị thời gian.')
lesson(6,'Hô hấp ở thực vật','resp',
'Hạt đang nảy mầm chưa có lá xanh vẫn lớn nhờ phân giải chất dự trữ. Một phần năng lượng được giữ trong ATP, phần còn lại tỏa nhiệt.',
'Đường phân trong tế bào chất biến glucose thành hai pyruvate và thu ròng 2 ATP. Khi đủ O₂, pyruvate được chuyển thành acetyl-CoA, đi vào chu trình Krebs trong chất nền ti thể. CO₂ được giải phóng và các chất mang electron chuyển electron đến chuỗi truyền ở màng trong ti thể. O₂ nhận electron cuối cùng, tạo nước. Phần lớn ATP hình thành tại giai đoạn này.\nKhi thiếu O₂, một số mô thực vật chuyển sang lên men, tái tạo NAD⁺ để đường phân tiếp tục. Nước, nhiệt độ, O₂ và CO₂ đều ảnh hưởng hô hấp.',
'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + năng lượng (ATP và nhiệt).',
'Xét điều kiện O₂, xác định con đường và hiệu quả thu ATP. Nếu cần tính khí trao đổi, kiểm tra đề có cho oxy hóa hoàn toàn glucose hay không.',
'Ở rễ bị ngập, O₂ khuếch tán chậm. Hô hấp hiếu khí giảm làm thiếu ATP cho vận chuyển ion chủ động. Dù thừa nước cây vẫn có thể héo.',
'Ban ngày cây vừa quang hợp vừa hô hấp. Thấy CO₂ đi vào lá chỉ cho biết quang hợp đang mạnh hơn hô hấp.',
'Quang hợp cung cấp chất hữu cơ và O₂, hô hấp cung cấp CO₂ và nước. Hai quá trình có hệ enzyme và trung gian riêng. Chúng không phải một chuỗi phản ứng chạy thuận rồi chạy ngược.')
lesson(7,'Thực hành phân tích hô hấp ở hạt','resp',
'Nhiệt độ và thành phần khí có thể tiết lộ hạt đang tiêu thụ chất dự trữ dù chưa nhìn thấy mầm.',
'Đối chiếu dữ liệu hạt nảy mầm với mẫu đối chứng không hô hấp có khối lượng tương đương. Hô hấp hiếu khí làm lượng O₂ giảm, CO₂ tăng và tỏa nhiệt. Mỗi chỉ số phản ánh một khía cạnh của quá trình.',
'Hiệu ứng đã hiệu chỉnh = biến thiên mẫu nghiên cứu − biến thiên đối chứng.',
'Đọc giá trị ban đầu và cuối của từng nhóm riêng. Tính chênh lệch rồi xét điều kiện chung và các nguồn sai số.',
'Nhiệt độ mẫu mầm tăng 3°C, mẫu đối chứng tăng 1°C. Phần tăng thêm 2°C phù hợp với tỏa nhiệt do hô hấp nếu hai mẫu trao đổi nhiệt tương đương.',
'Một nhiệt độ cuối cao hơn chưa đủ kết luận khi hai mẫu khởi đầu ở nhiệt độ khác nhau.',
'Thể tích tổng khí có thể gần như không đổi dù O₂ giảm vì CO₂ sinh ra bù vào. Cần dữ liệu riêng cho từng khí.')
lesson(8,'Dinh dưỡng và tiêu hóa ở động vật','digest',
'Miếng cơm không đi nguyên vẹn vào máu. Co bóp và enzyme biến thức ăn thành các phân tử đủ nhỏ để hấp thụ.',
'Động vật lấy thức ăn, tiêu hóa, hấp thụ, đồng hóa rồi thải bã. Ở bọt biển, tiêu hóa nội bào diễn ra trong không bào. Thủy tức có túi tiêu hóa một lỗ, kết hợp tiêu hóa ngoại bào với nội bào. Ống tiêu hóa có hai đầu, các vùng chuyên hóa và thức ăn đi theo một chiều.\nỞ người, miệng nghiền và amylase bắt đầu thủy phân tinh bột. Dạ dày co bóp, môi trường acid hỗ trợ pepsin phân giải protein. Ruột non nhận dịch tụy, mật và dịch ruột, hoàn tất phần lớn tiêu hóa và hấp thụ. Ruột già tiếp tục hấp thụ nước, hình thành phân.',
'Tinh bột → đường đơn. Protein → amino acid. Triglyceride → chủ yếu acid béo và monoglyceride ở ruột non.',
'Xác định cơ chất, phân biệt biến đổi cơ học với thủy phân, sau đó xác định nơi hấp thụ.',
'Mật phân tán khối mỡ thành nhiều giọt nhỏ, tăng diện tích tiếp xúc. Lipase tiếp cận được nhiều phân tử hơn nên tốc độ thủy phân tăng.',
'Mật không chứa enzyme tiêu hóa lipid. Nhũ tương hóa chỉ chia nhỏ giọt mỡ.',
'Lông ruột và vi nhung mao tăng diện tích hấp thụ. Phần lớn đường đơn và amino acid vào mao mạch máu, nhiều sản phẩm lipid chuỗi dài được đóng gói rồi vào mao mạch bạch huyết.')
lesson(9,'Trao đổi khí ở động vật','gas',
'O₂ từ môi trường muốn đến tế bào cần vượt một bề mặt mỏng và ẩm. Thông khí thay mới môi trường tiếp xúc để duy trì chênh lệch khí.',
'Khí khuếch tán từ nơi có phân áp cao đến nơi có phân áp thấp. Bề mặt rộng, mỏng, ẩm và được thông khí hiệu quả giúp trao đổi nhanh. Giun đất dùng da, côn trùng dùng hệ ống khí tới gần tế bào, cá dùng mang, thú dùng phổi có phế nang.\nỞ cá, nước và máu qua phiến mang ngược chiều giúp duy trì chênh lệch O₂. Ở người khi hít vào, cơ hoành co, thể tích lồng ngực tăng, áp suất trong phế nang giảm dưới áp suất ngoài nên khí đi vào.',
'Thông khí đưa khí tới bề mặt. Khuếch tán đưa khí qua bề mặt. Hô hấp tế bào giải phóng năng lượng.',
'Xác định hai phía của bề mặt. So sánh phân áp riêng từng khí rồi vẽ hai mũi tên độc lập.',
'Nếu phân áp O₂ ở phế nang là 100 mmHg và máu đến là 40 mmHg, O₂ đi vào máu theo chênh lệch 60 mmHg. Chiều CO₂ phải suy từ dữ liệu CO₂.',
'Không phải mọi động vật đều dùng máu để chở phần lớn O₂. Hệ ống khí ở côn trùng dẫn khí trực tiếp tới gần mô.',
'Phổi chim có dòng khí qua các ống khí ở phổi theo một chiều nhờ hoạt động của các túi khí. Phần trao đổi khí chính nằm ở phổi.')
lesson(10,'Tuần hoàn và chu kì tim','heart',
'Mỗi lần thất co, máu được đẩy vào hai vòng tuần hoàn. Chênh áp làm van mở hoặc đóng để dòng máu đi đúng chiều.',
'Tuần hoàn hở có dịch tuần hoàn rời mạch vào xoang cơ thể. Tuần hoàn kín giữ máu trong hệ mạch. Ở cá xương, mỗi vòng máu qua tim một lần. Ở thú, vòng phổi và vòng cơ thể nối tiếp, máu qua tim hai lần.\nTim người có hai tâm nhĩ nhận máu và hai tâm thất đẩy máu. Nút xoang nhĩ phát nhịp, tín hiệu đi qua nút nhĩ thất, bó His và mạng Purkinje giúp nhĩ co trước thất. Ở mô hình 75 nhịp/phút, nhĩ co 0,1 s, thất co 0,3 s và dãn chung 0,4 s.\nHuyết áp giảm dần dọc dòng máu do sức cản. Tổng tiết diện mao mạch lớn làm vận tốc máu trung bình ở đây thấp, thuận lợi cho trao đổi.',
'Chu kì T (s) = 60 / nhịp mỗi phút. Cung lượng tim (mL/phút) = nhịp mỗi phút × thể tích tống máu một thất mỗi nhịp (mL).',
'Đi từ tĩnh mạch chủ tới tim phải, phổi, tim trái rồi động mạch chủ. Dựa vào chiều đến hay rời tim để gọi tên mạch.',
'Nhịp 75 lần/phút, mỗi thất tống 70 mL mỗi nhịp. T = 60/75 = 0,8 s. Cung lượng = 75 × 70 = 5 250 mL/phút = 5,25 L/phút.',
'Không cộng thể tích hai thất để tính cung lượng của một vòng. Động mạch phổi chở máu nghèo O₂.',
'Khi nhịp tăng, thời gian dãn thường rút ngắn nhiều hơn thời gian co. Không nhân cố định mọi pha với cùng một hệ số nếu chỉ biết nhịp mới.')
lesson(11,'Thực hành đọc mạch và huyết áp','heart',
'Đếm được 18 nhịp chưa cho biết tim đập nhanh hay chậm. Luôn đọc kèm khoảng thời gian quan sát.',
'Mỗi đợt thất trái tống máu tạo sóng áp lực lan theo thành động mạch. Huyết áp tâm thu là mức cao nhất, huyết áp tâm trương là mức thấp nhất của chu kì trong động mạch đang xét. Có thể so sánh dữ liệu lúc nghỉ, vận động và hồi phục trên cùng cá thể.',
'Nhịp/phút = số nhịp đếm được × 60 / thời gian đếm (s). Hiệu áp = huyết áp tâm thu − huyết áp tâm trương.',
'Quy đổi về cùng đơn vị. So sánh với nền nghỉ của chính cá thể đó. Nếu có lặp, xem cả giá trị trung bình và độ dao động.',
'18 nhịp trong 15 s tương ứng 72 nhịp/phút. Sau hoạt động có 26 nhịp trong 15 s, tức 104 nhịp/phút. Mức tăng là 32 nhịp/phút.',
'Nhịp tim và huyết áp có đơn vị khác nhau. Không suy ra chẩn đoán từ một số liệu trong bài tập.',
'Đếm sai một nhịp trong 15 s làm kết quả quy đổi lệch 4 nhịp/phút. Nếu cửa sổ đo dài 30 s, sai lệch do cùng lỗi đếm chỉ còn 2 nhịp/phút.')
lesson(12,'Miễn dịch ở người và động vật','immune',
'Da nguyên vẹn hạn chế tác nhân xâm nhập. Nếu hàng rào này bị vượt qua, cơ thể còn nhiều lớp đáp ứng phối hợp.',
'Miễn dịch bẩm sinh phản ứng nhanh với đặc điểm chung, gồm hàng rào da và niêm mạc, thực bào và phản ứng viêm. Miễn dịch thích ứng nhận diện kháng nguyên đặc hiệu. Tế bào trình diện kháng nguyên giúp hoạt hóa tế bào T phù hợp.\nTrong đáp ứng dịch thể, tế bào B được hoạt hóa có thể biệt hóa thành tương bào tiết kháng thể. Trong đáp ứng tế bào, T gây độc nhận diện và loại bỏ tế bào đích bất thường. T hỗ trợ điều phối nhiều đáp ứng. Một số tế bào B và T tồn tại dưới dạng tế bào nhớ.',
'Kháng nguyên được nhận diện. Kháng thể liên kết đặc hiệu. Tế bào nhớ giúp đáp ứng lại nhanh hơn.',
'Xác định đối tượng ở dịch ngoại bào hay nằm trong tế bào đích. Tiếp theo xác định thành phần trực tiếp thực hiện đáp ứng.',
'Gặp lại cùng kháng nguyên, quần thể tế bào nhớ phù hợp được huy động nhanh, làm mức kháng thể tăng sớm hơn lần đầu. Đây là nền tảng của trí nhớ miễn dịch.',
'Tế bào T gây độc không tiết kháng thể. Kháng thể do tương bào tạo ra.',
'Miễn dịch chủ động hình thành khi chính cơ thể tạo đáp ứng. Nhận sẵn kháng thể là miễn dịch thụ động, có tác dụng tức thời nhưng không tự tạo trí nhớ đặc hiệu cho bên nhận.')
lesson(13,'Bài tiết và cân bằng nội môi','balance',
'Khi mất nước, cơ thể có thể giảm nước mất thêm qua nước tiểu. Đây là một vòng phản hồi điều chỉnh môi trường quanh tế bào.',
'Bài tiết loại sản phẩm chuyển hóa và chất dư. Phổi thải CO₂, thận thải urea và điều hòa nước, ion, pH. Tại nephron, cầu thận lọc huyết tương, ống thận tái hấp thu chất cần giữ và bài tiết thêm một số chất vào dịch ống.\nCân bằng nội môi duy trì các chỉ số trong khoảng phù hợp. Bộ phận nhận kích thích gửi thông tin về bộ phận điều khiển, bộ phận thực hiện tạo đáp ứng. Trong phản hồi âm, đáp ứng làm giảm sai lệch ban đầu.',
'Lượng thải qua nước tiểu = lượng lọc − lượng tái hấp thu + lượng bài tiết thêm vào ống thận.',
'Ghi chỉ số tăng hay giảm rồi chọn tác động đưa nó về gần mức ban đầu. Xác định đúng chiều từ máu vào ống hay từ ống về máu.',
'Áp suất thẩm thấu máu tăng khi cơ thể thiếu nước. Tín hiệu làm tăng giải phóng ADH, tăng tái hấp thu nước ở ống góp. Nước tiểu ít và cô đặc hơn, góp phần giảm sai lệch.',
'Thải bã thức ăn chưa tiêu hóa khác với bài tiết chất do chuyển hóa tạo ra. Cân bằng động vẫn có dao động.',
'Khi glucose máu tăng, insulin giúp nhiều mô thu nhận glucose và thúc đẩy dự trữ glycogen. Khi giảm, glucagon tác động chủ yếu lên gan giúp tăng cung cấp glucose vào máu.')
lesson(14,'Từ kích thích đến đáp ứng','reflex',
'Chồi cây cong về cửa sổ và mắt chớp khi có vật tiến sát đều biểu hiện khả năng cảm ứng dù tốc độ khác nhau.',
'Cảm ứng là khả năng tiếp nhận và đáp lại kích thích bên trong hoặc bên ngoài. Tiếp nhận, truyền thông tin, xử lí và thực hiện đáp ứng giúp sinh vật điều chỉnh hoạt động để thích nghi.',
'Kích thích → tiếp nhận → truyền và xử lí → đáp ứng.',
'Tách tác nhân ban đầu khỏi phản ứng quan sát được rồi mô tả lợi ích trong hoàn cảnh đó.',
'Ánh sáng từ một phía là kích thích. Hai phía chồi tăng trưởng lệch nhau là cơ chế. Chồi cong về sáng là đáp ứng, giúp lá đón sáng.',
'Không phải mọi cảm ứng đều có cung phản xạ. Thực vật không có hệ thần kinh.',
'Nếu chỉ quan sát một cây cong mà không biết hướng chiếu sáng hay trọng lực, chưa thể khẳng định tác nhân. Cần thay đổi một yếu tố và so với đối chứng.')
lesson(15,'Hướng động và ứng động','plant',
'Đổi phía chiếu sáng có thể đổi hướng cong của chồi. Đổi phía chạm lá trinh nữ vẫn khiến lá cụp theo cấu trúc có sẵn.',
'Hướng động là vận động sinh trưởng có hướng liên quan đến hướng kích thích. Hướng dương là hướng tới, hướng âm là tránh xa. Các tác nhân gồm ánh sáng, trọng lực, nước, hóa chất và tiếp xúc. Ở chồi non, auxin phân bố nhiều hơn phía tối kích thích phía này kéo dài mạnh hơn.\nỨng động có hướng đáp ứng không phụ thuộc hướng kích thích. Có thể do hai phía sinh trưởng khác nhau hoặc do thay đổi sức trương nhanh tại các tế bào vận động.',
'Xét quan hệ giữa hướng tác nhân và hướng phản ứng trước khi xét tốc độ.',
'Đảo hướng tác nhân trong suy nghĩ. Nếu hướng đáp ứng đổi một cách tương ứng, xét hướng động. Nếu phản ứng theo cấu tạo cơ quan, xét ứng động.',
'Đặt cây nằm ngang, rễ chính có xu hướng cong xuống và chồi cong lên. Rễ hướng trọng lực dương, chồi hướng trọng lực âm.',
'Dương và âm chỉ hướng so với kích thích, không biểu thị tốt hay xấu cho cây.',
'Cùng sự tích lũy auxin ở phía dưới khi nằm ngang có thể thúc đẩy kéo dài ở chồi nhưng ức chế kéo dài ở rễ do độ nhạy khác nhau.')
lesson(16,'Thực hành phân tích hướng động','plant',
'Ánh sáng và trọng lực thường cùng tác động. Nếu thay đổi cả hai một lúc, khó biết vì sao cây cong.',
'So sánh hướng trục ban đầu với hướng sau quan sát. Góc lệch có dấu cho biết phía cong. Đối chứng chiếu đều giúp tách ảnh hưởng của ánh sáng một phía khi giữ tư thế cây như nhau.',
'Góc lệch = góc cuối − góc đầu, dùng cùng mốc và quy ước dấu.',
'Ghi nhận hướng nguồn sáng, tư thế cây, thời gian, độ dài và góc. So sánh nhiều cây và kiểm tra các yếu tố gây nhiễu.',
'Chọn bên phải là dương. Hai nhóm ban đầu thẳng, nhóm chiếu phải lệch +18°, nhóm chiếu trái lệch −17°. Hướng cong đảo theo nguồn sáng, phù hợp với hướng sáng dương của chồi.',
'Tăng chiều dài toàn thân chưa chứng minh có hướng động. Phải có dữ liệu hướng.',
'Hai cây lệch +20° và −20° có trung bình đại số bằng 0°. Cả hai vẫn cong. Cần phân nhóm theo phía kích thích trước khi tính trung bình.')
lesson(17,'Neuron, synapse và phản xạ','nerve',
'Khi tay chạm vật nóng, cơ có thể co rút tay trước lúc ta ý thức rõ cơn đau. Tủy sống xử lí nhanh tín hiệu đã nhận.',
'Hệ thần kinh dạng lưới ở thủy tức tạo đáp ứng lan rộng. Dạng chuỗi hạch ở nhiều động vật phân đốt giúp phối hợp từng vùng. Dạng ống ở động vật có xương sống gồm não và tủy sống thuộc trung ương, cùng các dây và hạch ngoại biên.\nNeuron thường có sợi nhánh nhận tín hiệu, thân chứa nhân, sợi trục dẫn xung tới cúc tận cùng. Khi nghỉ, mặt trong màng âm so với ngoài nhờ phân bố ion và tính thấm chọn lọc. Bơm Na⁺/K⁺ duy trì gradient ion. Đạt ngưỡng, Na⁺ đi vào gây khử cực, sau đó K⁺ đi ra giúp tái phân cực. Ở sợi có myelin, điện thế hoạt động tái sinh tại các eo Ranvier.\nTại synapse hóa học, xung đến làm Ca²⁺ đi vào cúc, kích thích giải phóng chất truyền tin. Chất này gắn thụ thể màng sau, làm thay đổi hoạt động tế bào đích.',
'Cung phản xạ điển hình gồm thụ thể → đường cảm giác → trung ương → đường vận động → cơ quan đáp ứng.',
'Đánh dấu chiều tín hiệu và nơi bị gián đoạn. Xét riêng khả năng tiếp nhận, dẫn truyền và thực hiện đáp ứng.',
'Nếu đường vận động tới cơ bị gián đoạn nhưng đường cảm giác nguyên vẹn, trung ương vẫn nhận tin. Lệnh không đến cơ theo đường đó nên cơ không co theo phản xạ đang xét.',
'Ở một sợi trục, kích thích trên ngưỡng mạnh hơn thường làm tăng tần số xung, không làm mỗi xung cao hơn tương ứng.',
'Điện thế hoạt động không giảm biên độ dọc sợi vì được tái sinh. Thời kì trơ ở đoạn vừa hoạt động giúp xung trong điều kiện sinh lí đi về phía tận cùng.')
lesson(18,'Tập tính và học tập ở động vật','behavior',
'Nhện non có thể giăng tơ khi chưa quan sát nhện khác. Một con vật học được đường đi ngắn hơn sau nhiều lần khám phá.',
'Tập tính là chuỗi đáp ứng giúp động vật kiếm ăn, bảo vệ lãnh thổ, sinh sản, di cư và sống xã hội. Tập tính bẩm sinh có cơ sở di truyền, tập tính học được phụ thuộc trải nghiệm. Nhiều hành vi phối hợp cả hai.\nQuen nhờn là giảm đáp ứng với kích thích lặp lại vô hại. In vết diễn ra mạnh trong giai đoạn nhạy cảm. Học liên hệ gồm liên hệ hai kích thích hoặc liên hệ hành vi với hệ quả. Học không gian giúp ghi nhớ vị trí. Học xã hội thông qua quan sát đồng loại. Học giải quyết vấn đề phối hợp hiểu biết trong tình huống mới.',
'Hai kích thích gắn nhau → điều kiện hóa đáp ứng. Hành động gắn với hệ quả → điều kiện hóa hành động.',
'Tìm thay đổi do kinh nghiệm. Xác định con vật liên hệ tín hiệu với sự kiện, hay hành động của nó quyết định hệ quả.',
'Âm báo luôn xuất hiện trước bữa ăn, sau đó chỉ nghe âm đã tiết nước bọt. Âm trở thành tín hiệu dự đoán thức ăn, đây là điều kiện hóa đáp ứng.',
'Hành vi lặp lại thường xuyên chưa đủ chứng minh bẩm sinh. Cần biết lịch sử học tập.',
'Quen nhờn có thể làm tín hiệu xua đuổi lặp lại mất hiệu lực. Để phân biệt với mệt cơ, xem con vật còn phản ứng với một tín hiệu mới hay không.')
const counts={}
function ask(n,level,q,choices,hint,solution){
 let id='b'+n+'q'+(counts[n]=(counts[n]||0)+1),options,answer,type
 if(Array.isArray(choices)){
  answer=choices[0];options=choices.slice(1)
  options.splice((n*7+counts[n]*3+n*counts[n])%choices.length,0,answer)
  type=choices.length===2?'Đúng/sai':'Trắc nghiệm'
 }else if(choices==='*'){type='Tự luận';answer='Đối chiếu lời giải theo từng ý.'}
 else{type='Trả lời ngắn';answer=choices}
 questions.push({id,lesson:'b'+n,level,type,q,options,answer,hint,solution})
}
const T=['Đúng','Sai'],F=['Sai','Đúng']
ask(1,1,'Quá trình nào trực tiếp xây dựng protein từ amino acid?',['Đồng hóa','Dị hóa','Bài tiết','Khuếch tán'],'So kích thước phân tử trước và sau.','Các amino acid được nối thành chuỗi lớn hơn, cần năng lượng. Đây là đồng hóa. Dị hóa sẽ phân giải chuỗi.')
ask(1,2,'Một sinh vật dùng năng lượng hóa học để tổng hợp chất hữu cơ từ CO₂. Nó phải là sinh vật dị dưỡng. Đúng hay sai?',F,'Xét nguồn carbon.','Carbon đến từ CO₂ nên sinh vật tự dưỡng. Năng lượng hóa học thay cho ánh sáng làm nó thuộc nhóm hóa tự dưỡng.')
ask(1,3,'Cây nhận 100 đơn vị năng lượng, cố định 8 trong chất hữu cơ và dùng 3 trong số đó cho hô hấp. Bao nhiêu đơn vị còn tích lũy nếu không có thất thoát khác?','5','Chỉ xét phần đã cố định.','Trong 100 đơn vị nhận vào chỉ 8 được cố định. Trừ 3 dùng cho hô hấp, phần tích lũy là 8 − 3 = 5 đơn vị.')
ask(1,1,'Phân tử trực tiếp cung cấp năng lượng cho nhiều hoạt động tế bào là gì?',['ATP','CO₂','N₂','H₂O'],'Nghĩ đến dạng chuyển năng lượng trong tế bào.','Thủy phân ATP giải phóng năng lượng tự do có thể ghép với các quá trình cần năng lượng như vận chuyển chủ động.')
ask(2,1,'Mô nào vận chuyển chủ yếu sucrose từ lá trưởng thành đến quả?',['Mạch rây','Mạch gỗ','Biểu bì','Tầng bần'],'Quả đang tích lũy đường.','Lá là nguồn tạo sucrose và quả là nơi nhận. Dòng đi trong ống rây, còn mạch gỗ chủ yếu dẫn nước và khoáng.')
ask(2,2,'Rễ đa số cây có thể trực tiếp dùng N₂ trong không khí để tổng hợp amino acid. Đúng hay sai?',F,'Phân biệt N₂ với nitrogen khoáng.','Đa số cây nhận NO₃⁻ hoặc NH₄⁺ qua rễ. Ngay cả khi có vi sinh vật cộng sinh, chính vi sinh vật đảm nhận cố định N₂.')
ask(2,3,'Nồng độ muối ngoài rễ tăng mạnh đến mức thế nước bên ngoài thấp hơn bên trong. Nước ròng qua màng sẽ đi đâu?',['Ra khỏi tế bào','Vào tế bào','Không đi vì có muối','Luôn đi lên chồi'],'So sánh thế nước.','Nước thẩm thấu từ nơi có thế nước cao đến thấp. Ở đây nước ra ngoài làm tế bào giảm sức trương và dễ héo.')
ask(2,4,'Trong một mô hình, dòng qua mạch rây từ toàn bộ lá xuống rễ bị ngắt nhưng mạch gỗ còn nguyên. Dự đoán thay đổi sớm của đường trên chỗ ngắt và hậu quả muộn đối với hút khoáng ở rễ.','*','Liên hệ đường với ATP của rễ.','Ý 1. Đường từ lá khó xuống rễ nên tích lũy phía trên chỗ ngắt. Ý 2. Rễ tiêu dần dự trữ nên thiếu cơ chất hô hấp và ATP, làm giảm hấp thu ion chủ động. Dòng nước ban đầu vẫn có thể lên qua mạch gỗ.')
ask(3,1,'Màu hòa tan đi theo dòng nước từ rễ lên thân tập trung chủ yếu ở đâu?',['Mạch gỗ','Ống rây','Khí khổng','Lớp cutin'],'Xác định đường vận chuyển nước lên.','Chất màu theo dòng nước vận chuyển đường dài qua mạch gỗ. Trên lát cắt vùng mạch gỗ vì vậy nổi màu.')
ask(3,2,'Vì sao trong phép cân hệ cây và chậu cần loại trừ lượng nước bốc hơi trực tiếp từ đất?',['Để tránh tính nhầm vào lượng cây thoát','Để loại mọi hô hấp','Để tăng diện tích lá','Để nước ngừng đi qua rễ'],'Có hai đường mất nước.','Bốc hơi từ đất và thoát nước qua cây đều làm hệ nhẹ đi. Không tách hai nguồn này sẽ ước tính cao lượng thoát qua cây.')
ask(3,3,'Cây có 200 cm² lá làm hệ giảm 4 g trong 2 giờ. Bỏ qua các nguồn mất khác. Tính tốc độ mất nước theo mg/(cm²·giờ), chỉ nhập số.','10','Đổi g sang mg trước khi chia.','4 g = 4 000 mg. Chia cho diện tích và thời gian được 4 000 / (200 × 2) = 10 mg/(cm²·giờ).')
ask(3,2,'So hai nhóm cây vừa khác ánh sáng vừa khác lượng khoáng có đủ để quy toàn bộ chênh lệch sinh trưởng cho khoáng không?', ['Không đủ','Đủ khi hai nhóm cùng tuổi','Đủ nếu cùng loại chậu'],'Kiểm tra biến độc lập.','Ánh sáng cũng làm đổi tốc độ quang hợp. Muốn tách tác động dinh dưỡng khoáng cần giữ ánh sáng tương đương hoặc thiết kế các nhóm kết hợp.')
ask(4,1,'O₂ do pha sáng giải phóng trực tiếp từ đâu?',['H₂O','CO₂','RuBP','Glucose'],'Xét quá trình cung cấp electron cho pha sáng.','Phân li nước cung cấp electron, H⁺ và giải phóng O₂. Carbon của CO₂ được cố định ở chu trình Calvin.')
ask(4,2,'Tại sao Calvin thường giảm mạnh khi cây ở trong tối kéo dài?',['Thiếu ATP và NADPH từ pha sáng','Không còn chất nền lục lạp','CO₂ biến mất hoàn toàn','Calvin trực tiếp hấp thụ photon'],'Tìm sản phẩm pha sáng mà Calvin sử dụng.','Không có ánh sáng, dòng cung cấp ATP và NADPH từ pha sáng giảm. Các bước khử và tái sinh chất nhận CO₂ vì vậy bị hạn chế.')
ask(4,3,'Một cây hình thành chất 4C ở thịt lá rồi chuyển đến tế bào bao bó mạch để cung cấp CO₂ cho Calvin. Cây thuộc nhóm nào?',['C4','CAM điển hình','C3','Dị dưỡng'],'Chú ý sự phân tách theo không gian.','Hai loại tế bào chia nhau các bước nhận và tái giải phóng CO₂, đặc trưng C4. CAM điển hình tách hai bước theo thời gian.')
ask(4,4,'Đồ thị hấp thụ CO₂ ròng theo ánh sáng đi ngang ở 12 đơn vị. Giữ ánh sáng tại vùng này và tăng CO₂ thì tốc độ lên 17. Có thể kết luận gì về giới hạn trước và sau khi tăng CO₂?','*','Chỉ suy từ yếu tố đã được thay đổi.','Ý 1. Trước điều chỉnh, thêm ánh sáng không giúp nhưng thêm CO₂ làm tốc độ tăng, cho thấy CO₂ là một yếu tố giới hạn. Ý 2. Sau điều chỉnh chưa biết yếu tố nào giới hạn vì chưa thử thay đổi tiếp các yếu tố ở điều kiện mới.')
ask(5,1,'Vùng lá chuyển xanh tím trong phép thử với iodine chứng tỏ có chất nào?',['Tinh bột','O₂','Protein','Nước'],'Đây là dạng dự trữ carbohydrate.','Iodine tạo màu đặc trưng với tinh bột. Kết quả không trực tiếp định lượng glucose hoặc lượng khí giải phóng.')
ask(5,2,'Hai cây tạo cùng số bọt khí mỗi phút nên chắc chắn tạo cùng thể tích O₂ mỗi phút. Đúng hay sai?',F,'Quan sát kích thước từng bọt.','Thể tích phụ thuộc cả số bọt và thể tích trung bình mỗi bọt. Hai nhóm có thể cùng số nhưng kích thước khác nhau.')
ask(5,3,'Mẫu lá giải phóng ròng 14 mL O₂/giờ trong sáng và tiêu thụ 3 mL O₂/giờ trong tối. Giả sử hô hấp như nhau, quang hợp tạo bao nhiêu mL O₂/giờ?','17','Khôi phục phần O₂ đã bị sử dụng.','O₂ ròng bằng O₂ tạo ra trừ tiêu thụ. Gọi tốc độ tạo là x thì x − 3 = 14 nên x = 17 mL/giờ.')
ask(5,3,'Vùng sáng và vùng che đều có tinh bột sau quan sát. Nền tinh bột ban đầu chưa biết. Chọn kết luận hợp lí.',['Chưa tách được phần tinh bột có từ trước','Vùng tối chắc chắn tự quang hợp','Ánh sáng luôn vô ích'],'Phép thử có cho biết tuổi của tinh bột không?','Màu chỉ cho biết tinh bột đang có mặt. Cần dữ liệu nền ban đầu trước khi quy sự tích lũy cho điều kiện chiếu sáng.')
ask(6,1,'Đường phân diễn ra ở đâu trong tế bào thực vật?',['Tế bào chất','Màng trong ti thể','Chất nền lục lạp','Nhân'],'Đây là giai đoạn chung trước khi phân nhánh.','Glucose được phân giải thành pyruvate ở tế bào chất. Các giai đoạn hiếu khí sau đó mới cần ti thể ở thực vật.')
ask(6,2,'Trong chuỗi truyền electron hô hấp hiếu khí, O₂ có vai trò gì?',['Nhận electron cuối cùng','Cung cấp carbon','Tạo trực tiếp pyruvate','Phân giải tinh bột trong miệng'],'Xét sự hình thành nước.','O₂ nhận electron và kết hợp với H⁺ tạo nước. Thiếu chất nhận cuối cùng sẽ làm chuỗi truyền electron bị hạn chế.')
ask(6,3,'Oxy hóa hoàn toàn 0,5 mol glucose cần bao nhiêu mol O₂?','3','Cân bằng số nguyên tử oxygen.','Một mol glucose phản ứng với 6 mol O₂ tạo 6 mol CO₂ và 6 mol nước. Với 0,5 mol cần 0,5 × 6 = 3 mol O₂.')
ask(6,4,'Cây bị ngập kéo dài có lá héo dù đất dư nước. Giải thích bằng chuỗi liên hệ giữa O₂, ATP, ion và nước.','*','Xét vận chuyển chủ động ở rễ.','Nước lấp khoảng khí trong đất làm nguồn O₂ đến rễ giảm. Hô hấp hiếu khí giảm, ATP giảm, rễ khó tích lũy ion chủ động. Khả năng tạo chênh lệch thế nước và hút nước giảm. Khi mất nước ở lá vượt lượng hút vào, cây héo.')
ask(7,1,'Chỉ số nào thường tăng khi hạt nảy mầm hô hấp hiếu khí trong mô hình không trao đổi khí với ngoài?',['Lượng CO₂','Lượng O₂','Khối lượng glucose dự trữ','Tổng lượng tinh bột dự trữ'],'Đọc phía sản phẩm của hô hấp.','Phân giải chất hữu cơ tạo CO₂ và tiêu thụ O₂. Hạt đang sử dụng dự trữ để cung cấp năng lượng.')
ask(7,2,'Vì sao tổng thể tích khí gần như không đổi chưa chứng minh hạt ngừng hô hấp?',['CO₂ sinh ra có thể bù O₂ đã dùng','O₂ không có thể tích','Khí không liên quan đến hô hấp'],'So hệ số hai khí khi oxy hóa glucose.','Oxy hóa hoàn toàn glucose dùng 6 mol O₂ và sinh 6 mol CO₂ mỗi mol glucose. Nếu hai khí đều ở pha khí, tổng số mol có thể giữ nguyên.')
ask(7,3,'Mẫu hạt sống tăng từ 22 lên 27°C, đối chứng tăng từ 23 lên 25°C. Tính mức tăng thêm đã hiệu chỉnh, đơn vị °C.','3','Trừ hai độ biến thiên.','Nhóm hạt sống tăng 27 − 22 = 5°C. Đối chứng tăng 25 − 23 = 2°C. Mức tăng thêm là 5 − 2 = 3°C.')
ask(7,2,'Mẫu đối chứng khác khối lượng hạt rất nhiều vẫn luôn phù hợp để so sánh nhiệt độ. Đúng hay sai?',F,'Khối lượng ảnh hưởng đến nhiệt dung.','Khối lượng khác làm năng lượng cần để tăng cùng một mức nhiệt khác nhau. So sánh trực tiếp nhiệt độ như vậy chưa tách được ảnh hưởng của hô hấp.')
ask(8,1,'Thủy tức tiêu hóa thức ăn theo cách nào?',['Ngoại bào rồi nội bào','Chỉ nội bào','Chỉ ở ruột non','Chỉ trong dạ dày có tuyến vị'],'Xét cả khoang tiêu hóa và tế bào lót khoang.','Enzyme giải phóng vào khoang phân giải bước đầu. Các mảnh nhỏ được tế bào thu vào để tiếp tục tiêu hóa nội bào.')
ask(8,2,'Mật trực tiếp thủy phân triglyceride thành acid béo. Đúng hay sai?',F,'Phân biệt phân tán giọt và cắt liên kết.','Muối mật nhũ tương hóa mỡ, tăng diện tích tiếp xúc. Enzyme lipase mới xúc tác thủy phân triglyceride.')
ask(8,3,'Nếu vi nhung mao ruột non bị giảm mạnh nhưng lượng enzyme không đổi, chức năng nào bị ảnh hưởng trực tiếp nhất?',['Hấp thụ dưỡng chất','Nghiền bằng răng','Co bóp dạ dày','Tiết nước bọt'],'Vai trò chính của diện tích bề mặt là gì?','Ít vi nhung mao làm giảm diện tích tiếp xúc giữa biểu mô ruột với chất đã tiêu hóa. Lượng dưỡng chất hấp thụ trong cùng thời gian có thể giảm.')
ask(8,1,'Sản phẩm cuối được hấp thụ chủ yếu sau tiêu hóa tinh bột ở người là gì?',['Glucose','Acid béo','Amino acid','Glycerol'],'Tinh bột được cấu tạo từ đơn phân nào?','Tinh bột là chuỗi đơn vị glucose. Các enzyme thủy phân lần lượt thành đường ngắn hơn rồi thành glucose để hấp thụ.')
ask(9,1,'Côn trùng trên cạn thường đưa O₂ đến mô chủ yếu bằng hệ nào?',['Ống khí','Phế nang','Da trần ẩm','Mao mạch phổi'],'Tìm hệ phân nhánh từ lỗ thở.','Ống khí phân nhánh tới gần tế bào. Dịch tuần hoàn của đa số côn trùng không phải phương tiện chính chở O₂.')
ask(9,2,'Dòng nước và máu ngược chiều ở mang cá có lợi gì?',['Duy trì chênh lệch phân áp O₂ dọc phiến mang','Làm máu không cần đi qua mang','Làm O₂ đi từ thấp tới cao'],'So sánh từng cặp vị trí đối diện.','Khi hai dòng ngược chiều, máu đã nhận nhiều O₂ lại gặp nước giàu O₂ hơn. O₂ có thể tiếp tục khuếch tán vào máu trên phần lớn bề mặt.')
ask(9,3,'Phân áp CO₂ máu đến phổi là 46 mmHg và ở phế nang là 40 mmHg. Chọn hướng và độ chênh.',['Máu → phế nang, 6 mmHg','Phế nang → máu, 6 mmHg','Máu → phế nang, 86 mmHg'],'Khí khuếch tán theo chiều giảm phân áp.','46 lớn hơn 40 nên CO₂ từ máu vào phế nang. Độ chênh bằng 46 − 40 = 6 mmHg.')
ask(9,4,'Mô hình khuếch tán cho tốc độ tỉ lệ thuận diện tích và chênh lệch phân áp, tỉ lệ nghịch độ dày. Diện tích còn 75%, chênh lệch tăng gấp đôi và độ dày tăng gấp 3. Tốc độ còn bao nhiêu phần trăm?','50','Nhân các hệ số của tử rồi chia hệ số của mẫu.','Tốc độ mới chia tốc độ cũ bằng 0,75 × 2 / 3 = 0,5. Vì vậy còn 50% dù chênh lệch khí đã tăng.')
ask(10,1,'Ở người, mạch nào dẫn máu từ tim đến phổi?',['Động mạch phổi','Tĩnh mạch phổi','Tĩnh mạch chủ','Động mạch chủ'],'Xét chiều so với tim.','Thất phải tống máu vào động mạch phổi. Mạch này rời tim dù mang máu nghèo O₂.')
ask(10,2,'Vì sao máu chảy chậm qua mạng mao mạch dù từng mao mạch rất hẹp?',['Tổng tiết diện mạng lớn','Không có chênh lệch áp suất','Mỗi mao mạch rộng hơn động mạch chủ'],'Tính tổng tiết diện các nhánh song song.','Cùng một lưu lượng được chia cho nhiều mao mạch. Tổng tiết diện tăng làm vận tốc trung bình giảm, tạo thời gian cho trao đổi chất.')
ask(10,3,'Tim đập 80 lần/phút. Một chu kì dài bao nhiêu giây?','0,75|0.75','Một phút có 60 giây.','Thời gian mỗi chu kì là tổng thời gian chia số chu kì. T = 60 / 80 = 0,75 s.')
ask(10,4,'Lúc nghỉ tim đập 70 lần/phút, tống 70 mL/nhịp. Khi vận động nhịp tăng 50%, thể tích tống tăng 20%. Cung lượng tăng bao nhiêu phần trăm?','80','Cung lượng là tích hai đại lượng.','Cung lượng đầu là 70 × 70 = 4 900 mL/phút. Sau đó là 105 × 84 = 8 820 mL/phút. Tỉ số bằng 1,8 nên mức tăng là 80%, không phải tổng hai tỉ lệ.')
ask(11,1,'Đơn vị thường dùng khi báo cáo huyết áp động mạch là gì?',['mmHg','Nhịp/phút','mL/nhịp','m/s'],'Đây là một đại lượng áp suất.','mmHg là milimét thủy ngân, đơn vị áp suất. Nhịp/phút mô tả tần số, mL/nhịp mô tả thể tích.')
ask(11,2,'Tại sao đo cùng một người lúc nghỉ và sau vận động có lợi khi so sánh?',['Hạn chế khác biệt giữa cá thể','Loại bỏ hoàn toàn mọi sai số','Làm thời gian đếm không còn quan trọng'],'Xác định yếu tố nào được giữ nguyên.','So sánh cặp trên cùng người tránh nhầm khác biệt nền giữa hai người với tác động của hoạt động. Vẫn cần quy đổi thời gian đếm.')
ask(11,3,'Đếm được 42 nhịp trong 30 s. Đổi ra số nhịp mỗi phút.','84','60 s dài gấp đôi 30 s.','Tần số trung bình là 42 / 30 = 1,4 nhịp/s. Nhân 60 thu được 84 nhịp/phút.')
ask(11,3,'Bảng số liệu cho huyết áp 118/74 mmHg. Tính hiệu áp theo mmHg.','44','Lấy mức tâm thu trừ mức tâm trương.','Giá trị đầu là mức tâm thu 118, giá trị sau là mức tâm trương 74. Hiệu áp bằng 118 − 74 = 44 mmHg.')
ask(12,1,'Tế bào nào trực tiếp tiết lượng lớn kháng thể?',['Tương bào','Hồng cầu','T gây độc','Tiểu cầu'],'Xét dạng biệt hóa của tế bào B.','Tế bào B sau hoạt hóa có thể biệt hóa thành tương bào chuyên tiết kháng thể. T gây độc tác động lên tế bào đích.')
ask(12,2,'Da nguyên vẹn bảo vệ cơ thể bằng miễn dịch đặc hiệu do ghi nhớ từng kháng nguyên. Đúng hay sai?',F,'Xét cách một hàng rào vật lí hoạt động.','Da hạn chế nhiều tác nhân khác nhau ngay từ ban đầu. Đây là hàng rào bẩm sinh và không cần quá trình ghi nhớ từng kháng nguyên.')
ask(12,3,'Sơ đồ cho thấy một tế bào nhận diện dấu hiệu bất thường trên tế bào đích và kích hoạt sự chết của tế bào đích. Nhánh nào phù hợp nhất nếu tác nhân trực tiếp là T gây độc?',['Miễn dịch tế bào','Đáp ứng dịch thể do kháng thể','Hàng rào da'],'Xác định tế bào thực hiện.','T gây độc trực tiếp nhận diện và loại tế bào đích. Đó là miễn dịch tế bào, khác cơ chế kháng thể lưu hành trong dịch.')
ask(12,4,'Đồ thị giả định có hai kháng nguyên A và B. Cơ thể từng gặp A, nay gặp lại A và lần đầu gặp B. Vì sao đường kháng thể chống A có thể tăng sớm hơn đường chống B?','*','Trí nhớ miễn dịch có đặc hiệu không?','Lần đầu gặp A tạo quần thể tế bào nhớ đặc hiệu A. Gặp lại A huy động quần thể này nhanh. Với B khác hẳn A, cơ thể cần khởi động đáp ứng sơ cấp nên có độ trễ dài hơn.')
ask(13,1,'Bước nào đưa nước và chất tan nhỏ từ máu vào bao cầu thận?',['Lọc cầu thận','Tái hấp thu','Thải phân','Thông khí'],'Xác định vị trí đầu nephron.','Áp lực lọc đẩy nước và chất nhỏ qua hàng rào lọc vào bao cầu thận. Tái hấp thu diễn ra sau đó theo chiều về máu.')
ask(13,2,'Phản hồi âm có đặc điểm nào?',['Đáp ứng làm giảm sai lệch ban đầu','Luôn làm đại lượng giảm','Luôn khuếch đại kích thích'],'Xét cả khi chỉ số thấp hơn mức cần duy trì.','Khi chỉ số quá thấp, phản hồi âm có thể làm nó tăng. Điểm chung là đáp ứng chống lại độ lệch khỏi vùng điều hòa.')
ask(13,3,'Trong một khoảng thời gian, 120 mg chất X được lọc, 95 mg được tái hấp thu và 8 mg được bài tiết thêm vào ống thận. Lượng thải ra tính bằng mg?','33','Phân biệt chiều đi của ba dòng.','Lọc đưa vào 120 mg, tái hấp thu lấy lại 95 mg nên còn 25 mg. Bài tiết thêm 8 mg cho tổng 33 mg.')
ask(13,4,'Áp suất thẩm thấu máu tăng, lượng ADH tăng nhưng ống góp trong mô hình không đáp ứng ADH. So với ống góp bình thường, lượng nước tiểu và khả năng sửa sai lệch thay đổi thế nào?','*','Phân biệt tín hiệu điều khiển với tác dụng tại cơ quan đích.','Ống góp không đáp ứng nên không tăng tái hấp thu nước theo ADH. So với bình thường, nhiều nước hơn đi ra theo nước tiểu, nước tiểu loãng hơn. Phản hồi giữ nước yếu nên sai lệch khó được bù qua cơ chế này.')
ask(14,1,'Cảm ứng gồm hai khả năng cơ bản nào?',['Tiếp nhận và đáp ứng kích thích','Chỉ sinh trưởng và sinh sản','Chỉ hấp thụ và bài tiết'],'Cần phát hiện thay đổi trước khi phản ứng.','Sinh vật nhận tín hiệu từ môi trường ngoài hoặc bên trong rồi đáp ứng. Các hoạt động khác không tự bao quát hai bước này.')
ask(14,2,'Cây không có neuron nên không thể cảm ứng. Đúng hay sai?',F,'Nghĩ tới chồi hướng sáng.','Cây vẫn tiếp nhận ánh sáng và điều chỉnh sinh trưởng qua các tín hiệu trong mô. Hệ thần kinh không phải điều kiện bắt buộc cho mọi cảm ứng.')
ask(14,3,'Khi ánh sáng tăng, đồng tử co lại. Trong hiện tượng này đâu là kích thích?',['Ánh sáng tăng','Đồng tử co','Lượng ánh sáng vào mắt giảm sau co'],'Tìm biến đổi xuất hiện đầu tiên.','Ánh sáng tăng là tín hiệu đầu vào. Đồng tử co là đáp ứng giúp hạn chế lượng ánh sáng vào mắt.')
ask(15,1,'Vận động sinh trưởng hướng về tác nhân kích thích được gọi là gì?',['Hướng động dương','Hướng động âm','Ứng động không sinh trưởng'],'Từ khóa là hướng về.','Có sự tăng trưởng định hướng theo tác nhân nên đây là hướng động. Hướng tới tác nhân được quy ước là dương.')
ask(15,2,'Vì sao lá trinh nữ cụp khi chạm được xếp vào ứng động?',['Chiều cụp không do hướng chạm quyết định','Vì mọi đáp ứng nhanh đều là ứng động','Vì cây luôn cong về nơi chạm'],'Tưởng tượng chạm từ hai phía đối diện.','Dù chạm từ phía nào, lá vẫn cụp theo cấu tạo của bộ phận vận động. Thay đổi sức trương tạo đáp ứng nhanh.')
ask(15,3,'Chồi non nhận sáng từ trái, phía phải kéo dài nhanh hơn. Chồi cong về phía nào?',['Trái','Phải','Thẳng vì hai bên đều dài ra'],'Phía phát triển nhanh tạo cung dài hơn.','Phía phải kéo dài mạnh và nằm ở cung ngoài. Chồi cong sang phía ngắn hơn là trái, tức phía sáng.')
ask(15,4,'Cùng nằm ngang và có nhiều auxin ở mặt dưới, vì sao chồi cong lên còn rễ cong xuống?','*','So độ nhạy của hai cơ quan với auxin.','Với chồi, nồng độ auxin phía dưới thúc đẩy kéo dài nên mặt dưới dài hơn, chồi cong lên. Rễ nhạy hơn, cùng mức auxin có thể kìm hãm kéo dài mặt dưới. Mặt trên rễ dài hơn nên rễ cong xuống.')
ask(16,1,'Muốn khảo sát hướng sáng một phía của chồi, nhóm đối chứng phù hợp nhất nhận ánh sáng thế nào?',['Chiếu đều với tổng lượng sáng tương đương','Chiếu cùng phía như nhóm nghiên cứu','Chiếu đều và đồng thời tăng nhiệt độ'],'Chỉ thay đổi tính định hướng của ánh sáng.','Chiếu đều tạo nền không có ưu thế trái phải. Giữ lượng sáng và các điều kiện khác tương đương giúp tách tác động của hướng chiếu.')
ask(16,2,'Thân dài ra 3 cm là đủ chứng minh hướng sáng dương. Đúng hay sai?',F,'Độ dài có cho biết hướng không?','Tăng độ dài chỉ chứng minh sinh trưởng. Cần thấy hướng cong liên quan với phía có nguồn sáng để kết luận hướng sáng dương.')
ask(16,3,'Quy ước lệch phải là dương. Chồi ban đầu nghiêng −8°, sau đó nghiêng +13°. Độ thay đổi góc theo chiều dương là bao nhiêu độ?','21','Lấy góc cuối trừ góc đầu có dấu.','Góc cuối trừ góc đầu bằng 13 − (−8) = 21°. Chồi đã đi qua vị trí thẳng đứng.')
ask(17,1,'Phần neuron thường dẫn xung từ thân tới cúc tận cùng là gì?',['Sợi trục','Sợi nhánh','Nhân','Khe synapse'],'Tìm phần kéo dài tới tế bào tiếp theo.','Sợi trục dẫn điện thế hoạt động về cúc tận cùng. Sợi nhánh chủ yếu tiếp nhận đầu vào, khe synapse là khoảng giữa hai tế bào.')
ask(17,2,'Vì sao truyền tin qua synapse hóa học điển hình có tính một chiều?',['Túi chất truyền tin ở phía trước, thụ thể tiếp nhận ở phía sau','Ion chỉ chuyển động được một chiều trong nước','Hai tế bào có cùng một nhân'],'So cấu trúc hai phía.','Màng trước giải phóng chất truyền tin vào khe. Màng sau có thụ thể nhận tín hiệu đó. Sự phân bố chức năng bất đối xứng tạo chiều truyền chủ yếu.')
ask(17,3,'Một cung phản xạ có thụ thể, đường cảm giác, trung ương, đường vận động và cơ. Nếu đường cảm giác bị ngắt, lệnh phản xạ có được tạo qua cung này khi kích thích thụ thể không?',['Không, tin không tới trung ương','Có, vì cơ còn nguyên','Có, vì đường vận động thay đường cảm giác'],'Lần theo cung từ đầu vào.','Thụ thể có thể tiếp nhận kích thích nhưng đường hướng tâm bị ngắt. Trung ương không nhận được tín hiệu theo cung này nên không tạo lệnh tương ứng.')
ask(17,4,'Xung đã tới cúc tận cùng, Ca²⁺ không vào được, nhưng thụ thể màng sau vẫn hoạt động. Dự đoán điều gì xảy ra ở khe và ở màng sau khi chỉ xét synapse hóa học này.','*','Xét bước nối điện thế hoạt động với xuất bào.','Thiếu dòng Ca²⁺ vào nên túi không được kích thích hòa màng như bình thường. Lượng chất truyền tin giải phóng theo xung giảm mạnh. Thụ thể còn tốt nhưng thiếu chất gắn nên đáp ứng sau synapse giảm hoặc mất.')
ask(18,1,'Con non bám theo đối tượng đầu tiên phù hợp trong giai đoạn nhạy cảm ngay sau nở là ví dụ điển hình của hình thức nào?',['In vết','Quen nhờn','Học giải quyết vấn đề','Hướng trọng lực'],'Chú ý thời điểm nhạy cảm.','In vết hình thành nhanh trong giai đoạn nhạy cảm và có ảnh hưởng bền. Quen nhờn lại là giảm đáp ứng trước tín hiệu lặp lại.')
ask(18,2,'Một động vật giảm phản ứng với tiếng động vô hại lặp lại nhưng vẫn phản ứng mạnh với tiếng mới. Giải thích phù hợp nhất là gì?',['Quen nhờn','Mất hoàn toàn khả năng nghe','Liệt toàn bộ cơ','In vết'],'Đối chiếu phản ứng với tín hiệu mới.','Vẫn phản ứng với âm mới cho thấy khả năng nghe và thực hiện phản ứng còn tồn tại. Giảm phản ứng chọn lọc với âm quen phù hợp quen nhờn.')
ask(18,3,'Con vật chạm đúng biểu tượng thì được thưởng, sau nhiều lượt nó chọn biểu tượng ấy thường hơn. Đây là hình thức nào?',['Điều kiện hóa hành động','Điều kiện hóa đáp ứng','In vết','Quen nhờn'],'Phần thưởng có phụ thuộc vào hành động không?','Hành vi chạm quyết định việc nhận thưởng. Hệ quả có lợi làm tăng xác suất lặp lại hành vi, đặc trưng điều kiện hóa hành động.')
ask(18,4,'Nhóm A luôn nghe âm trước khi có thức ăn dù làm gì. Nhóm B chỉ nhận thức ăn khi chạm nút. Phân biệt mối liên hệ có thể học ở hai nhóm và đề xuất một dấu hiệu quan sát cho mỗi nhóm.','*','Tìm sự kiện dự báo thức ăn của từng nhóm.','Nhóm A liên hệ âm với thức ăn, thuộc điều kiện hóa đáp ứng. Có thể thấy tiết nước bọt khi chỉ nghe âm. Nhóm B liên hệ hành động với hệ quả thưởng, thuộc điều kiện hóa hành động. Có thể thấy số lần chạm nút tăng.')
register('biology',lessons,questions)
})()
