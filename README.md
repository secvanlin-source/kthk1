# STUDYLAB 11 · v2.0 (Cả năm)

Website học tập, thực hành trực quan và ôn thi lớp 11 hoàn chỉnh cho **cả hai học kì (Học kì I, Học kì II và Cả năm)** theo chương trình **Kết nối tri thức với cuộc sống** và **Global Success 11**, chạy hoàn toàn ngoại tuyến (offline).

## Quy mô nội dung v2.0
- **6 môn học cả năm**: Toán học, Vật lí, Hóa học, Tiếng Anh, Sinh học, Tin học.
- **159 bài học** theo triết lí *Trực giác → Bản chất → Kiến thức chuẩn → Vận dụng → Ghi nhớ* và chia 3 tầng kiến thức (*Cơ bản · Vững vàng · Nâng cao*):
  - Toán học: 34 bài (HK1: 17, HK2: 17)
  - Vật lí: 26 bài (HK1: 15, HK2: 11)
  - Hóa học: 22 bài (HK1: 13, HK2: 9)
  - Tiếng Anh: 10 Unit (HK1: Unit 1–6, HK2: Unit 7–10)
  - Sinh học: 28 bài (HK1: 18, HK2: 10)
  - Tin học: 39 bài (HK1: Bài 1–16, HK2: Bài 17–31, Thuật toán bổ sung: 8 bài đồ thị)
- **840 câu hỏi** (140 câu/môn: 70 HK1 + 70 HK2 phân bổ chuẩn 20 Nhận biết / 20 Thông hiểu / 20 Vận dụng / 10 Vận dụng cao), 100% có lời giải chi tiết.
- **68 phòng thực hành tương tác** (bao gồm 25 mô phỏng mới/mở rộng cho HK2: Exp/Log, Hình học 3D vuông góc & thể tích, Xác suất Venn/mô phỏng N lượt, Đạo hàm, Coulomb, Điện trường, Điện trường đều, Điện thế, Tụ điện, Circuit Simulator, Hydrocarbon/cis–trans, Liên kết Hydrogen, Nhận biết Carbonyl/Acid, Bản đồ Hóa hữu cơ, Sinh trưởng & Hormone, Vòng đời & Biến thái, Hoa & Thụ tinh kép, Bản đồ hệ thống Sinh học 11, Flashcards Unit 7–10 & Ngữ pháp Unit 1–10, SQL Sandbox v2 với 4 bộ dữ liệu, Chỉnh sửa ảnh Canvas API và Video Timeline Simulator).
- **Khu vực Thuật toán bổ sung** (`#algo`): 8 thuật toán đồ thị (BFS, DFS, Dijkstra, Bellman–Ford, Floyd–Warshall, Prim, Kruskal, DSU) truy cập độc lập từ mọi học kì.

## Mở ngay (Offline)
Giải nén toàn bộ gói và dùng Chrome hoặc Edge mở trực tiếp **`dist/index.html`**. Không cần đăng nhập hay kết nối Internet. Dùng phím **`/`** để tìm kiếm toàn cục cả năm (có dấu hoặc không dấu) và lọc theo học kì.

## Cách học & Các tính năng mới ở v2.0
1. **Bộ chọn học kì** (`Học kì I / Học kì II / Cả năm`) đặt ngay trên thanh công cụ, tự ghi nhớ trong `localStorage` và bảo toàn 100% tiến độ cũ từ v1.
2. **Sổ tay chuyên đề HK1–HK2**: 12 sổ tay chuyên đề cốt lõi gắn liên kết ngược về bài học gốc, cùng khối **Kiến thức liên kết** (liên kì và liên môn) trong từng bài và Bản đồ kiến thức.
3. **5 chế độ Thi thử tham khảo**:
   - Giữa học kì I (tích chọn chương theo tiến độ trường)
   - Cuối học kì I (toàn bộ HK1)
   - Giữa học kì II (tích chọn chương HK2)
   - Cuối học kì II (mặc định 100% HK2 + thanh trượt 0%–40% câu ôn tích lũy từ HK1)
   - Tổng hợp cả năm (phân bổ cân bằng HK1 & HK2)
4. **Theo dõi tiến độ tách biệt**: hiển thị riêng tiến độ HK1, HK2, Cả năm và chi tiết theo từng chương, kèm Sổ câu sai lọc theo học kì.

## Lưu cục bộ & Phát triển
- Tiến độ lưu tại `localStorage.study11` (schema `ver: 2` tự động migrate an toàn từ v1, không xóa dữ liệu cũ). Nếu trình duyệt chặn lưu qua `file://`, chạy `node server.js` rồi mở `http://127.0.0.1:8111`.
- Build: `node build.js` (sắp xếp thứ tự tệp xác định `.sort()` sao chép `src/` sang `dist/`).
- Kiểm thử: `node tests/check.js` (kiểm dữ liệu HK1 & HK2, đồ thị, SQL v2, Circuit Simulator, Math HK2, migration và sinh lại `CURRICULUM_MATRIX.md`), cùng `node tests/ui.js` và `node tests/flows.js` (Playwright/Chrome).

## Giới hạn minh bạch
- Cấu trúc đề thi thử chỉ mang tính tham khảo tự luyện, không phải đề chính thức của nhà trường.
- **SQL Sandbox v2** hỗ trợ tập con SQL phục vụ ôn tập SGK (không thay thế hệ quản trị CSDL đầy đủ như MySQL/PostgreSQL); mọi dữ liệu mẫu là dữ liệu giả lập.
- **Video Timeline Simulator** là môi trường mô phỏng nguyên lí biên tập Timeline trong trình duyệt, không thực hiện render hay xuất tệp video thật.
- **Circuit Simulator** chỉ mô phỏng mạch điện áp thấp ảo (1,5–12 V); **Phòng thực hành Hóa học** chỉ mô phỏng hiện tượng lí thuyết theo SGK, không hướng dẫn pha chế/điều chế hóa chất nguy hiểm.
- Tự luận, nói và viết tiếng Anh tự đối chiếu theo tiêu chí; phát âm phụ thuộc giọng tiếng Anh cục bộ cài trên máy. Xem chi tiết trong `QA_REPORT.md` và `SOURCES.md`.
