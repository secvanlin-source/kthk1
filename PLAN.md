# Kế hoạch triển khai STUDYLAB 11

## Giai đoạn v1.0 (Học kì I — đã hoàn thành & bảo toàn)
1. Đối chiếu đề bài với mục lục HK1 và lập bảng bài học.
2. Xây giao diện offline, điều hướng, dữ liệu 6 môn HK1 (93 bài, 420 câu, 43 lab).
3. Kiểm thử Node, Chrome, chụp ảnh và đóng gói.

## Giai đoạn v2.0 (Mở rộng Học kì II & Cả năm — đã hoàn thành)
1. Khắc phục thiếu sót nền tảng: sửa lỗi tách dấu tiếng Việt trên font Georgia, sắp xếp thứ tự nạp script `.sort()` trong `build.js`, bổ sung metadata học kì (`sem`) và migration `localStorage` an toàn v1→v2.
2. Tích hợp kiến trúc cả năm: bộ chọn học kì (`Học kì I / Học kì II / Cả năm`), mục **Thuật toán bổ sung** (`#algo`), 5 chế độ thi thử (Giữa/Cuối HK1, Giữa/Cuối HK2 có thanh trượt tích lũy HK1, Tổng hợp cả năm), tìm kiếm toàn cục lọc theo học kì, 12 sổ tay chuyên đề HK1–HK2, liên kết liên kì/liên môn và tiến độ tách HK1/HK2/từng chương.
3. Biên soạn đầy đủ nội dung & ngân hàng câu hỏi HK2 cho cả 6 môn (+66 bài mới, +420 câu hỏi mới chuẩn 20/20/20/10 mỗi môn).
4. Xây dựng và nâng cấp 25 phòng thực hành tương tác HK2 (Exp/Log, 3D Vuông góc, Xác suất, Đạo hàm, 5 lab Điện trường, Circuit Simulator, 4 lab Hóa hữu cơ, 4 lab Sinh học HK2, mở rộng English Unit 7–10 & Grammar 1–10, SQL Sandbox v2 với 4 bộ dữ liệu, Image Editing Canvas API, Video Timeline Simulator).
5. Biên dịch bản production `dist/`, kiểm thử tự động toàn bộ 840 câu, KaTeX, SQL v2, Circuit/Math2, 5 chế độ thi thử, visual QA desktop 1366px & mobile 390px, chụp ảnh màn hình và cập nhật tài liệu bàn giao.
