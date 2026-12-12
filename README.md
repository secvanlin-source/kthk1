# STUDYLAB 11

## Mở ngay
Giải nén toàn bộ gói vào một thư mục. Dùng Chrome hoặc Edge mới mở **dist/index.html**. Giữ nguyên cấu trúc thư mục. Không cần đăng nhập hay kết nối mạng. Dùng phím / để tìm, nhập từ khóa có dấu hoặc không dấu.

## Cách học
1. Chọn môn, chương rồi chọn bài. Dùng ba tầng kiến thức hoặc đọc tất cả. Bấm nút đánh dấu khi học xong.
2. Mở phòng thực hành từ bài học. Trên điện thoại dùng Danh mục. Để có nhiều chỗ quan sát hình, dùng Toàn màn hình nếu trình duyệt hỗ trợ.
3. Luyện theo chương, bài, mức độ, câu đã gắn cờ hoặc câu sai. Khi đang luyện, nút kiểm tra sẽ khóa câu và ghi nhận kết quả. Trong thi thử hệ thống chỉ trả đáp án sau khi nộp. Muốn kết thúc sớm, chọn Nộp bài.
4. Tùy chỉnh số câu, thời lượng và trọng số. Đề mẫu có thứ tự cố định. Nếu nhóm thiếu câu, số thực lấy hiển thị trước khi bắt đầu. Tự luận chấm riêng, không cộng vào điểm tự động. Kết quả 10 điểm chỉ phản ánh phần chấm máy, các câu trong phần đó có trọng số bằng nhau.
5. Xem lịch sử trong Tiến độ. Ghi lý do sai trong Sổ câu sai. Làm đúng lại để cập nhật trạng thái.

## Lưu và chạy cục bộ
Tiến độ dùng localStorage của trình duyệt. Giữ cùng đường dẫn, hồ sơ trình duyệt và cách mở. Không mở đồng thời nhiều tab làm bài. Xóa dữ liệu trang, chuyển thư mục hoặc dùng ẩn danh có thể mất tiến độ. Nếu trình duyệt chặn lưu cho file, dùng Node.js 22.12+ hoặc 24 và chạy `node server.js` trong thư mục gốc. Truy cập http://127.0.0.1:8111 và dùng Ctrl+C để dừng. Cách này vẫn hoạt động không cần Internet.

## Phát triển
- `node build.js` hoặc `npm run build` sao chép tài nguyên và ghép danh sách script từ src vào dist. Không cần npm install để build.
- src/core.js khai báo dữ liệu chung, src/study.js điều khiển bài và tra cứu, src/app.js điều hướng, src/quiz.js luyện và thi. src/equations.js chứa biểu thức TeX nổi bật. KaTeX 0.16.22 và giấy phép đi kèm ở src/vendor.
- Sửa nội dung trong src/data, phòng thực hành trong src/labs. Xem cấu trúc ở AGENTS.md. Giữ mã bài và mã câu ổn định, tránh trùng định danh. Chỉ dùng HTML biên soạn tin cậy cho trường html. Chạy build sau khi sửa.
- `node tests/check.js` kiểm dữ liệu, mô hình đồ thị và SQL, tạo lại ma trận. Chạy từng tệp tests theo môn. Bài kiểm tra C++ cần GCC, có thể đặt biến CXX là đường dẫn g++.
- Kiểm tra trình duyệt cần Playwright và Chrome. Nếu chưa có, cài `npm install --no-save playwright` trong môi trường có mạng. Sau build, chạy `node tests/ui.js` và `node tests/flows.js`. Ảnh trong shots.
- Đọc QA_REPORT.md, SOURCES.md và ghi chú từng môn để biết phạm vi kiểm thử, giới hạn mô hình và nguồn.

## Giới hạn
Tiếng Anh dùng giọng có sẵn của máy. Nếu không có giọng offline, dùng phiên âm và transcript. Tự luận, nói và viết cần tự đối chiếu. Trả lời ngắn chấm theo chuỗi và các biến thể đã khai báo, không suy luận mọi cách viết tương đương. Đồ thị tối đa 12 đỉnh, không hỗ trợ khuyên. SQL là bộ phân tích câu lệnh giới hạn, dữ liệu mẫu được khôi phục khi rời phòng. Không nhập dữ liệu cá nhân vào bài luyện.Kiểm thử bổ sung dùng node tests/biology.js, node tests/physics.js --browser, node tests/chemistry.js --ui và node tests/english.js sau khi cấu hình Playwright. Xem QA_REPORT.md trước khi dùng kết quả để tự đánh giá.
