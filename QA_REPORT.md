# STUDYLAB 11 · Báo cáo kiểm thử

## Kết quả trên bản build
- Node.js 24, Playwright với Chrome, chế độ offline qua file cục bộ. Build 13 tệp dữ liệu và phòng thực hành. tests/check.js xác nhận 93 bài, 420 câu, 43 mục thực hành, liên kết câu với bài, ID duy nhất theo loại, đáp án trắc nghiệm có mặt đúng một lần và lời giải có nội dung. Mỗi môn 20 nhận biết, 20 thông hiểu, 20 vận dụng và 10 vận dụng cao. Mỗi bài có ít nhất một câu. Không trùng nguyên văn đề trong cùng môn.
- tests/ui.js đã mở 93 bài và 43 mục thực hành. Kiểm tra các lab ở 1366 và 390 px, không ghi nhận lỗi JS, console hay tràn chiều rộng trang trong lần chạy cuối. 56 ảnh ở shots, gồm trang chủ, từng môn, phòng thực hành, thi và kết quả. Các trạng thái sau khi làm bài trên ảnh là dữ liệu kiểm thử, hồ sơ mới không có dữ liệu mẫu.
- tests/flows.js kiểm tra hết giờ, tự chấm, đánh dấu, làm đúng từng môn, lật thẻ, chọn từng thuật toán và menu. tests/ui.js kiểm tra khôi phục bài đang thi, câu sai, tìm không dấu và tiến độ. Đã sửa lỗi sinh ma trận khi định dạng số, menu mobile, thang tự chấm tiếng Anh. Xem tệp ghi chú từng môn về kiểm thử riêng.
- tests/check.js đối chiếu Dijkstra, Bellman–Ford với Floyd và Prim với Kruskal qua 80 lượt tạo trọng số. Có thử cạnh âm, chu trình âm tới được và không tới được từ nguồn, đồ thị rời rạc. Kiểm tra truy vấn, JOIN, chỉnh dữ liệu và ngăn vi phạm khóa. 25 ca C++ qua kiểm thử.
- KaTeX cục bộ cho các biểu thức tiêu biểu, các công thức trong văn bản cũng dùng Unicode. Chọn JS thuần và SVG để không cần mạng hay máy chủ. Không dùng Vite hoặc TypeScript nên không có bài kiểm tra kiểu TypeScript.

## Phạm vi còn hạn chế
- Đây là bản ôn tập biên soạn theo phạm vi người học, chưa được giáo viên thẩm định độc lập từng lời giải. Sổ tay tổ chức theo bài, chưa có mục riêng cho mọi ký hiệu, đơn vị và điều kiện. Bản đồ dạng cây theo chương, chưa liên kết chéo mọi khái niệm.
- Một số bài dùng chung phòng thực hành. Hình học theo tình huống có sẵn. Nhiều mô hình Sinh, Hóa là sơ đồ có bước hoặc đồ thị lý tưởng. Không phải mọi điều khiển đều có phím tắt riêng. Một số dạng như ghép nối, sắp xếp dùng đáp án văn bản thay cho kéo thả. Chưa có bộ chấm ngữ nghĩa và đại số tương đương. Không xác nhận chất lượng phát âm trên từng hệ điều hành.
- SQL hỗ trợ một tập con, chưa thay thế SQLite đầy đủ. Đồ thị không hỗ trợ khuyên, giới hạn 12 đỉnh. Các công cụ đồ thị trình bày thao tác hiện tại, chưa có bảng mã giả đồng bộ theo dòng cho mọi thuật toán.
- Kiểm thử trình duyệt là kiểm thử mẫu, chưa bao quát mọi phối hợp tham số, hệ điều hành, công nghệ trợ năng hoặc thiết bị. Khi chạy file trực tiếp, khả năng lưu phụ thuộc chính sách trình duyệt.
