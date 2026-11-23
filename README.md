# Web Trắc Nghiệm Ôn Tập — Hệ Điều Hành & Kiến Trúc Máy Tính

Trang web ứng dụng trắc nghiệm tĩnh (HTML5 / CSS3 / JavaScript thuần — zero dependency), tích hợp trọn vẹn **20 câu hỏi trọng tâm kèm lời giải chi tiết** từ 2 môn:
- **Hệ Điều Hành (10 câu)**: Lời gọi hệ thống, Tiến trình, Luồng, Định thời CPU, Deadlock, Quản lý bộ nhớ.
- **Kiến Trúc Máy Tính (10 câu)**: Bộ nhớ Cache, Định luật Moore, Số bù 2, Hệ thống Bus, Phân tầng nhớ, Chu kỳ lệnh CPU.

---

## 🌟 Tính Năng Nổi Bật

### 1. Chuyển Đổi Môn Học Tức Thì (Subject Switcher)
- Thanh chuyển môn dạng viên thuốc ngay trên đầu trang (`[🖥️ Hệ Điều Hành]` và `[⚡ Kiến Trúc Máy Tính]`).
- Đổi môn trong tích tắc mà không tải lại trang, lưu trữ tiến độ học tập độc lập cho từng môn trong `localStorage`.

### 2. Ba Chế Độ Học Tập Toàn Diện
- **Ôn luyện (Practice):**
  - Chấm điểm và hiển thị phản hồi ngay lập tức hoặc sau khi chọn.
  - **Trộn câu & Đảo đáp án:** Hỗ trợ tính năng `Trộn câu hỏi` (kèm nút `Xáo lại`), `Đảo đáp án` ngẫu nhiên và `Chấm ngay`.
  - **Đặt lại tiến độ:** Nút `Đặt lại` với cơ chế xác nhận an toàn `Xóa hết?` / `Hủy` để reset kết quả môn hiện tại và làm lại từ đầu.
  - Thẻ **Giải thích chi tiết & Gợi ý lý thuyết** hiển thị ngay dưới từng câu hỏi.
  - Bộ lọc thông minh: Xem tất cả, Câu chưa làm, Câu làm sai, hoặc Câu đã gắn cờ.
  - Phím tắt bàn phím: `1 - 4` chọn đáp án, `← / →` chuyển câu, `F` gắn cờ bookmark.
- **Thi thử (Exam):**
  - Đề thi riêng biệt cho từng môn: Đề nhanh 5 câu (5 phút) hoặc Đề tiêu chuẩn 10 câu (10 phút).
  - Đồng hồ đếm ngược trực quan, tự động cảnh báo khi sắp hết giờ.
  - **Điều hướng bảo vệ (Guarded Navigation):** Tự động bật thông báo xác nhận nếu bạn lỡ bấm chuyển môn hay đổi tab khi đang làm bài.
  - Chấm điểm ngay khi nộp bài, phân tích số câu đúng/sai, kèm nút **"Lưu câu sai vào danh sách ôn tập"**.
- **Ngân hàng câu hỏi (Tra cứu & Flashcard):**
  - Tra cứu nhanh theo từ khóa (hỗ trợ tiếng Việt không dấu & có dấu), theo chuyên đề.
  - Lựa chọn xem 10 câu môn đang chọn hoặc xem gộp toàn bộ 20 câu của cả 2 môn.
  - Chế độ **Flashcard**: Bật / Tắt ẩn hiện đáp án để tự kiểm tra kiến thức.

### 3. Giao Diện & Tiện Ích
- Chuẩn thiết kế 6-Pillar UI: Tương phản cao, bố cục rõ ràng, typography sắc nét (`Be Vietnam Pro` & `JetBrains Mono`).
- Hỗ trợ đầy đủ **Chế độ Sáng / Tối (Dark Mode)** bảo vệ mắt ban đêm.
- Bản đồ câu hỏi dạng Drawer / Sheet tiện dụng trên cả điện thoại (Mobile) và máy tính.
- Tự động lưu tiến độ vào `localStorage` (không lo mất dữ liệu khi đóng trình duyệt).

---

## 🚀 Hướng Dẫn Sử Dụng & Triển Khai

### 1. Chạy Trực Tiếp Offline
- Chỉ cần nhấp đúp vào file `index.html` trong thư mục `quiz_web` để mở và học ngay trên mọi trình duyệt (Chrome, Edge, Firefox, Cốc Cốc, Safari...).
- Hoàn toàn không cần cài đặt Node.js hay bất kỳ server nào.

### 2. Đưa Lên GitHub Pages Để Học Online
1. Khởi tạo Git bên trong thư mục `quiz_web`:
   ```bash
   cd D:\HĐH&KTMT\quiz_web
   git init
   git add .
   git commit -m "Deploy HĐH & KTMT Quiz App"
   git branch -M main
   ```
2. Tạo một Repository mới trên GitHub (ví dụ: `hdh-ktmt-quiz`), sau đó liên kết và push code lên:
   ```bash
   git remote add origin https://github.com/<tai-khoan-cua-ban>/hdh-ktmt-quiz.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings** ➔ **Pages**:
   - Mục **Source**: Chọn **Deploy from a branch**.
   - Mục **Branch**: Chọn `main` và thư mục `/ (root)` ➔ Bấm **Save**.
4. Chờ 30 giây, GitHub sẽ cung cấp link truy cập miễn phí:
   `https://<tai-khoan-cua-ban>.github.io/hdh-ktmt-quiz/`
