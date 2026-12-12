# Tiếng Anh 11 · Global Success

Phạm vi Unit 1–6 theo yêu cầu trong SPEC.txt. Unit 6 được đưa vào để ôn theo yêu cầu cá nhân. Học sinh cần đối chiếu đề cương thực tế của lớp. Đây là bộ ôn trọng tâm, không chép bài tập hoặc tệp âm thanh từ SGK.

| Unit | Trọng tâm | Số từ/cụm | Câu |
|---|---|---:|---:|
| 1 | Quá khứ đơn và hiện tại hoàn thành, dạng mạnh/yếu | 10 | 12 |
| 2 | Must, have to, should và dạng rút gọn | 10 | 12 |
| 3 | State verbs, linking verbs, nối âm | 10 | 12 |
| 4 | Gerunds, lược nguyên âm | 10 | 12 |
| 5 | Participle clauses, nhịp và trọng âm câu | 10 | 11 |
| 6 | To-infinitive clauses, ngữ điệu | 10 | 11 |

Mỗi Unit có bài học, thẻ từ, bài đọc, bài nghe kèm câu hỏi ngoài ngân hàng, gợi ý nói và mẫu viết. Phần luyện đọc, chọn đáp án, tìm lỗi, sắp xếp, điền khuyết, biến đổi từ, viết lại hoặc tự luận nằm trong ngân hàng chung. Bài nghe và ví dụ do nhóm biên soạn. Nút nghe gọi Speech Synthesis, chỉ chọn giọng tiếng Anh hệ thống báo là localService. Nếu không có giọng phù hợp, dùng IPA và bản chép lời. Tùy máy, giọng Anh–Mỹ có thể khác phiên âm Anh–Anh.

## Cách sửa

- src/data/english.js chứa mảng units và vocabulary. Từ dùng dấu | để tách các trường từ, IPA, loại, nghĩa, cụm, từ liên quan và câu ví dụ. Hàm unit() mở nhóm câu mới. Mỗi add() nhận phương án đúng đầu tiên, sau đó các phương án nhiễu ngăn bằng dấu ~. Quá trình đăng ký tự đặt đáp án đúng vào vị trí thay đổi. Với câu nhập văn bản, dùng | để ngăn các mẫu đáp án chấp nhận. ID câu hiện có dựa trên thứ tự trong Unit, nên chỉ thêm cuối nhóm để giữ lịch sử.
- src/labs/english.js chứa văn bản luyện nghe, nói và viết. Sổ từ, ghi chú và bản nháp dùng db cục bộ. Bài nghe nhận đáp án khớp mẫu. Một số cách diễn đạt tương đương có thể chưa được nhận dạng. Bài nói và bài viết dùng tự đánh giá, không phân tích giọng hay chấm ngữ nghĩa.

## Đối chiếu và kiểm thử

Đã xem thông tin mục lục, chủ điểm từ các trang tham khảo bên dưới và đối chiếu trực tiếp với phạm vi yêu cầu. Chưa có toàn văn SGK chính thức để rà từng mục. Phiên âm dùng biến thể Anh–Anh, đã kiểm tra chọn mẫu qua Cambridge, gồm exchange, privacy, regularly, public transport, sustainable, infrastructure, liveable, pedestrian, contribute, cooperation, deforestation, heritage. Chưa kiểm chứng độc lập từng mục từ hoặc toàn bộ câu hỏi bằng giáo viên.

- [Mục lục Global Success 11](https://www.vietjack.com/tieng-anh-11-moi/tieng-anh-11-global-success.jsp)
- [Unit 1 Language](https://www.vietjack.com/tieng-anh-11-moi/unit-1-language.jsp)
- [Unit 2 Looking Back](https://loigiaihay.com/tieng-anh-11-unit-2-looking-back-a137057.html)
- [Unit 3 Language](https://loigiaihay.com/tieng-anh-11-unit-3-language-a137069.html)
- [Unit 4 Language](https://loigiaihay.com/tieng-anh-11-unit-4-language-a137144.html)
- [Unit 5 Language](https://loigiaihay.com/tieng-anh-11-unit-5-language-a137205.html)
- [Unit 6 Language](https://loigiaihay.com/tieng-anh-11-unit-6-language-a140372.html)
- [British Council · Participle clauses](https://learnenglish.britishcouncil.org/grammar/c1-grammar/participle-clauses)
- [Cambridge · exchange](https://dictionary.cambridge.org/pronunciation/english/exchange), [Cambridge · deforestation](https://dictionary.cambridge.org/pronunciation/english/deforestation), [Cambridge · regularly](https://dictionary.cambridge.org/pronunciation/english/regularly)

Đã chạy node --check cho hai module. Chạy node tests/english.js cần Playwright và Chrome, không cần cho việc học. Kiểm thử qua src/index.html, nạp riêng module Tiếng Anh, đạt 6 bài, 60 mục từ, 70 câu khác ID và phân bố 20/20/20/10. Chrome 340 px kiểm tra lật thẻ, chuyển thẻ, lưu sổ qua 6 bài, đáp án nghe, giữ nháp khi đổi tab, chiều rộng trang ở tab Nói và viết. Kiểm tra trực quan thẻ Unit 1 ở 1080 px. Đã thử nút phát và dừng, chưa xác minh âm thanh thực tế hay đánh giá độ tự nhiên của giọng đọc.
