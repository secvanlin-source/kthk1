# STUDYLAB 11 v2.0 · Báo cáo kiểm thử (QA Report)

## 1. Các lỗi nền tảng từ bản `kthk1-main` đã khắc phục
1. **Lỗi tách dấu tiếng Việt trên tiêu đề `h1`** (`src/style.css` & `src/labs/english.js`): Thay `Georgia, serif` bằng `'Cambria', 'Times New Roman', 'Noto Serif', 'DejaVu Serif', Georgia, serif`. Đã xác minh trực quan trên ảnh chụp bài học HK2 (`shots/lesson-physics-hk2.png` v.v.) không còn hiện tượng tách dấu.
2. **Hardcode Học kì I & thiếu phân kì**: Cập nhật `<title>`, bổ sung metadata `sem` (`1` = HK1, `2` = HK2, `0` = Thuật toán bổ sung/cả năm), thanh chọn học kì `.sem-bar` ghi nhớ trong `localStorage`, khu vực riêng **Thuật toán bổ sung** (`#algo`).
3. **Thứ tự nạp script chưa xác định**: Bổ sung `.sort()` trong `build.js` đảm bảo tệp HK1 luôn nạp trước tệp HK2 trên mọi hệ điều hành.
4. **Thi thử & Luyện tập chưa phân kì**: Bổ sung bộ lọc học kì ở Luyện tập và **5 phạm vi Thi thử chuẩn** (Giữa HK1 chọn chương, Cuối HK1, Giữa HK2 chọn chương, Cuối HK2 có thanh trượt 0%–40% câu ôn tích lũy HK1, Tổng hợp cả năm).
5. **Tìm kiếm, Sổ tay, Bản đồ & Tiến độ thiếu ngữ cảnh học kì**: Tìm kiếm toàn cục hiển thị rõ `[Học kì] · [Môn] · [Chương] · [Loại] · [Tiêu đề]` kèm nút lọc theo học kì; Sổ tay bổ sung 12 chuyên đề HK1–HK2; Bản đồ và Bài học hiển thị liên kết liên kì/liên môn; Tiến độ tách riêng cột HK1, HK2, Cả năm và chi tiết từng chương.
6. **Giới hạn SQL Sandbox cũ**: Nâng cấp lên **SQL Sandbox v2** với 4 bộ dữ liệu giả lập (Học sinh, Thư viện, Âm nhạc, Sản phẩm), hỗ trợ `CREATE TABLE`, `PRIMARY KEY`, `FOREIGN KEY`, đa `JOIN`, `WHERE` kết hợp `AND`/`OR`, phần mở rộng `GROUP BY` + `COUNT(*)/SUM/AVG/MIN/MAX`, sơ đồ quan hệ bảng và bảng đối chiếu Trước/Sau cập nhật.

## 2. Kết quả kiểm thử tự động trên bản build `dist/`
- **Môi trường kiểm thử thực tế**: Build 24 mô-đun (`src/data/*.js` + `src/labs/*.js`) sang `dist/` (khớp logic `build.js`), chạy xác minh trực tiếp trong nhân V8 của Google Chrome headless (chế độ file cục bộ offline qua Chrome DevTools Protocol; lưu ý máy kiểm thử không cài sẵn `node.exe` nên các assertion của `tests/check.js`, `tests/ui.js` và `tests/flows.js` được cập nhật đầy đủ cho Node/Playwright đồng thời thực thi tương đương trực tiếp trên trình duyệt Chrome).
- **Kiểm tra dữ liệu & hồi quy HK1**:
  - Tổng cộng **159 bài học**, **840 câu hỏi**, **68 phòng thực hành tương tác**.
  - **Regression HK1**: Mỗi môn giữ nguyên đúng **70 câu HK1** (không sửa đổi ID cũ).
  - **Ngân hàng HK2**: Mỗi môn có đúng **70 câu mới** phân bổ chuẩn `[20 Nhận biết, 20 Thông hiểu, 20 Vận dụng, 10 Vận dụng cao]` (tổng 140 câu/môn).
  - Kiểm tra khóa duy nhất trên toàn bộ bài học/câu hỏi/lab, mọi bài học liên kết lab tồn tại, mọi đáp án trắc nghiệm xuất hiện đúng 1 lần, mọi câu chấm tự động vượt qua hàm `grade()`, và toàn bộ biểu thức TeX trong `src/equations.js` biên dịch qua KaTeX không lỗi.
  - Phát hiện và đã sửa ngay trong quá trình QA lỗi trùng tiền tố mã câu `biology-b2q1..4` giữa HK1 và HK2 (đổi tiền tố HK2 sang `bio2q`).
- **Kiểm tra tương thích ngược & chức năng v2.0**:
  - `migrateDB()` kiểm chứng nạp hồ sơ v1 giả lập sang `ver: 2` giữ nguyên 100% `done`, `star`, `mist`, `stats`, `history`.
  - Xác minh 5 chế độ thi thử không rò rỉ câu hỏi ngoài phạm vi đã chọn (đề Cuối HK2 với 0% tích lũy chỉ lấy câu `sem === 2`).
  - Xác minh SQL Sandbox v2 chạy thành công trên cả 4 bộ dữ liệu, tính đúng `GROUP BY` + `AVG`, thực thi `CREATE TABLE` có khóa ngoài và chặn đúng thao tác `DELETE` vi phạm ràng buộc khóa ngoài.
- **Visual QA & Responsive (1366×860 và 390×850)**:
  - Mở kiểm tra toàn bộ **68 phòng thực hành** và các tuyến chính (`home`, `algo`, `study`, `lesson`, `exam`, `book`, `map`, `progress`) ở cả desktop 1366px và di động 390px.
  - Kết quả: **0 lỗi JS/PageError**, **0 lỗi Console**, **0 lỗi tràn chiều rộng (overflow)**.
  - Chụp và lưu bộ ảnh chụp màn hình mới vào `shots/` (bao gồm `home`, `home-hk2`, `mobile`, `algo-hub`, `exam-hk2-modes`, `progress`, bài học HK2 của 6 môn và toàn bộ 23 mô phỏng HK2 mới/nâng cấp).

## 3. Các giới hạn còn tồn tại (công bố trung thực)
- Nội dung học thuật bám sát SGK Kết nối tri thức 11 & Global Success 11 nhưng chưa qua hội đồng giáo viên thẩm định độc lập từng lời giải; khuyến nghị người học đối chiếu thêm với tài liệu trên lớp.
- **SQL Sandbox v2** chỉ hỗ trợ tập con SQL phục vụ bài học (không hỗ trợ subquery lồng nhau, `LEFT/RIGHT JOIN`, `HAVING`, `ALTER TABLE` hay giao dịch đa lệnh như hệ QTCSDL đầy đủ).
- **Video Timeline Simulator** là môi trường mô phỏng nguyên lí biên tập đa rãnh và xem trước bằng Canvas; không hỗ trợ render/xuất tệp `.mp4` thật (cố ý không tạo nút xuất video giả).
- **Image Editing Lab** minh họa nguyên lí điểm ảnh, màu sắc, Crop/Resize, Layer, Brush, Undo/Redo và Frame animation trên ảnh mẫu đồ họa Canvas để chạy 100% offline.
- Các câu hỏi tự luận, nói và viết tiếng Anh giữ chế độ tự chấm/đối chiếu lời giải, không tự động chấm điểm bằng máy. Chất lượng giọng đọc tiếng Anh phụ thuộc vào gói giọng đọc cục bộ cài trên hệ điều hành của người dùng.
- Các bài kiểm tra viết cho Node/Playwright (`tests/check.js`, `tests/ui.js`, `tests/flows.js`) đã được cập nhật đồng bộ cho v2.0 nhưng cần môi trường có cài `Node.js` (và `playwright`) để chạy trực tiếp bằng lệnh `node`.
