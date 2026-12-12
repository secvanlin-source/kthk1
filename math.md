# Toán 11 · Tập một

## Phạm vi đối chiếu

- [Mục lục Toán 11 Kết nối tri thức](https://www.thaytro.vn/sgk/toan-11) đối chiếu tên và thứ tự 17 bài trong 5 chương. Đây là mục lục tham khảo độc lập. Không xác định ma trận đề riêng của trường.
- [Các số đặc trưng đo xu thế trung tâm](https://www.thaytro.vn/sgk/toan-11/bai-9-cac-so-dac-trung-do-xu-the-trung-tam) và [tài liệu thống kê ghép nhóm](https://file.giaitoan.edu.vn/file-pdf/cac-so-dac-trung-do-xu-the-trung-tam-mau-so-lieu-ghep-nhom-toan-11-knttvcs.pdf) đối chiếu công thức nội suy và tính gần đúng khi dùng dữ liệu ghép nhóm.
- Các ví dụ, câu hỏi và mô hình được biên soạn cho ứng dụng. Dựng thiết diện nâng cao theo yêu cầu riêng, không lấy từ sách chuyên đề.

## Cách đọc kết quả

17 bài, 70 câu, 4 mức lần lượt có 20, 20, 20 và 10 câu. Tự luận hình học và chứng minh nghiệm cần tự đối chiếu. Các câu trả lời ngắn dùng số, một số câu chấp nhận cả phân số tối giản và số thập phân. Bộ chấm không phải hệ đại số máy tính.

Năm công cụ chạy cục bộ. Mô hình 3D dùng phép chiếu trực giao từ tọa độ không gian, dấu tích vô hướng của pháp tuyến mặt với hướng nhìn để xác định cạnh khuất và giao mặt phẳng với cạnh để dựng thiết diện. Mô hình giới hạn ở hình chóp đều đáy vuông. Có thể chọn ba điểm trong A, B, C, D, S, O hoặc thay đổi ba vị trí trên cạnh bên. Điểm ở đầu cạnh được cảnh báo. Các đối tượng đang nhấn mạnh vẽ nổi phía trước. Nhãn có thể chồng khi nhìn dọc theo cạnh hoặc phóng quá lớn. Công cụ thống kê dùng năm lớp cùng độ rộng, không chọn mốt duy nhất khi có nhiều đỉnh cùng tần số. Đồ thị lượng giác lấy mẫu mỗi độ, nghiệm tính bằng hàm lượng giác ngược và chu kì, làm tròn đến năm chữ số thập phân.

## Kiểm tra

Chạy `node tests/math.js` để kiểm tra phân bố, liên kết bài, đáp án trong lựa chọn, trung bình, trung vị, mốt, trường hợp thẳng hàng, giao mặt bên, mặt đáy và 6.859 tổ hợp cắt cạnh. Tất cả đã qua. Playwright với Chrome ở khung 360 px đã mở 5 công cụ và đổi qua 6 chế độ không gian, không có ngoại lệ hoặc tràn trang trong lượt thử. Đã xem hình mobile của công cụ không gian và tăng cỡ nhãn. Đây là kiểm tra cấu trúc và một số tính toán cụ thể, chưa phải thẩm định độc lập từng đáp án.

