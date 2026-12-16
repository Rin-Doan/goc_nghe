# Góc Nghề — bản demo web

> Chơi ảo – Định hướng thật.

Trò chơi mô phỏng tình huống nghề nghiệp dạng truyện tương tác (visual novel 2D) dành cho học sinh THPT. Đây là bản demo chạy trên trình duyệt, gồm 3 nghề:

| Nghề | Bối cảnh (giả định) | Chương 1 | Chương 2 | Chương 3 |
|---|---|---|---|---|
| Giáo viên (Địa lí) | Trường THCS A | Giáo viên thực tập | Giáo viên chính thức | Ứng viên tổ trưởng chuyên môn |
| Hướng dẫn viên du lịch | Công ty Lữ hành Mây Trắng | Hướng dẫn viên thực tập | Hướng dẫn viên chính thức | Trưởng nhóm điều hành tour |
| Nhân viên ngân hàng | Ngân hàng Sen Vàng | Giao dịch viên thực tập | Chuyên viên quan hệ khách hàng | Trưởng nhóm giao dịch |

Mỗi nghề có 5 tình huống, mỗi tình huống có 4 lựa chọn với kết quả khác nhau.

## Tính năng có trong bản demo

- **Cốt truyện rẽ nhánh, nhân vật ghi nhớ lựa chọn**: ví dụ nếu ở chương 1 bạn gọi Minh lên bảng để phạt, thì ở chương 2 bố của Minh sẽ nhắc lại chuyện đó.
- **Điểm năng lực**: 4 chỉ số riêng cho từng nghề, thay đổi sau mỗi lựa chọn.
- **Góc nhìn nghề**: sau mỗi lựa chọn có một đoạn giải thích ngắn về cách người trong nghề nhìn nhận tình huống. Không chấm đúng hay sai.
- **Chọn lại tình huống**: thử nhánh khác ngay mà không phải chơi lại từ đầu.
- **Phiếu nhận xét cuối chương**: nhận xét tổng quan theo từng năng lực, kèm lời nhận xét của người hướng dẫn.
- **Ba kết thúc cho mỗi nghề**: tuỳ tổng điểm năng lực.
- **Tra cứu tuyển sinh tham khảo**: ngành, mã ngành, tổ hợp hay gặp, trường đào tạo, lưu ý (cập nhật theo quy chế tuyển sinh 2026).
- **Sổ tay**: xem lại lời dặn quan trọng, các lựa chọn đã đưa ra và năng lực hiện tại.
- **Tự lưu tiến độ** trên trình duyệt.
- **Chơi được trên điện thoại**: màn chơi gói gọn trong một màn hình (cảnh ở trên, khung thoại ở dưới), dùng được cả khi xoay ngang. Có thể **thêm vào màn hình chính** để chơi toàn màn hình như một ứng dụng:
  - iPhone (Safari): bấm nút Chia sẻ → *Thêm vào MH chính*.
  - Android (Chrome): bấm menu ⋮ → *Thêm vào màn hình chính* hoặc *Cài đặt ứng dụng*.

Tình huống mở đầu của nghề Giáo viên lấy nguyên từ kịch bản `game play.docx`.

## Chạy thử trên máy

Mở file `index.html` bằng trình duyệt (Chrome, Edge, Safari…). Không cần cài đặt gì.

## Đăng lên GitHub Pages

1. Tạo tài khoản và đăng nhập [github.com](https://github.com).
2. Bấm **New repository**, đặt tên (ví dụ `goc-nghe`), chọn **Public**, bấm **Create repository**.
3. Trong trang repository vừa tạo, bấm **uploading an existing file**, rồi kéo **toàn bộ nội dung** của thư mục này vào (gồm `index.html`, `manifest.webmanifest`, `favicon.svg`, `.nojekyll`, `README.md` và thư mục `assets`). Bấm **Commit changes**.
   - Nếu `.nojekyll` bị ẩn trên máy Mac, nhấn `Cmd + Shift + .` trong Finder để hiện file ẩn. Thiếu file này trò chơi vẫn chạy được.
4. Vào **Settings → Pages**. Ở mục **Build and deployment**, chọn **Source: Deploy from a branch**, **Branch: main**, thư mục **/ (root)**, bấm **Save**.
5. Chờ 1–2 phút, trang sẽ có địa chỉ dạng `https://<tên-tài-khoản>.github.io/goc-nghe/`.

Nếu dùng dòng lệnh:

```bash
git init
git add .
git commit -m "Góc Nghề demo"
git branch -M main
git remote add origin https://github.com/<tên-tài-khoản>/goc-nghe.git
git push -u origin main
```

## Sửa nội dung

Toàn bộ cốt truyện nằm trong **`assets/js/data.js`**. Phần đầu file có hướng dẫn cấu trúc. Một số việc hay làm:

- **Sửa lời thoại / lựa chọn**: tìm đoạn văn bản và sửa trực tiếp.
- **Thêm trí nhớ cho nhân vật**: thêm `set: ['ten_flag']` vào một lựa chọn, rồi ở tình huống sau thêm câu thoại có `if: 'ten_flag'`.
- **Thêm nghề mới**: sao chép một khối nghề (từ `{ id: '...'` đến `}` tương ứng), đổi `id` và nội dung.
- **Gắn link khảo sát sau chơi thử**: dán link Google Form vào `feedbackUrl` ở đầu file. Nút "Góp ý cho nhóm" sẽ tự hiện.
- **Cập nhật tuyển sinh**: sửa phần `admissions` của từng nghề và `generalNotes` ở đầu file mỗi mùa tuyển sinh.

Nhân vật và bối cảnh hiện được vẽ bằng code trong `assets/js/art.js`. Khi nhóm có tranh vẽ từ Krita/IbisPaint, có thể thay bằng ảnh.

## Cấu trúc thư mục

```
index.html            Trang chính
manifest.webmanifest  Thông tin để cài lên màn hình chính điện thoại
favicon.svg           Biểu tượng tab
assets/icons/         Biểu tượng ứng dụng trên điện thoại
.nojekyll             Báo GitHub Pages phục vụ file nguyên trạng
assets/style.css      Giao diện
assets/js/data.js     Cốt truyện, chỉ số, tuyển sinh  ← sửa nội dung ở đây
assets/js/art.js      Hình nhân vật và bối cảnh
assets/js/game.js     Bộ máy trò chơi
```

## Lưu ý

Bối cảnh, công ty và nhân vật trong trò chơi đều là giả định. Thông tin tuyển sinh chỉ mang tính tham khảo; học sinh cần đối chiếu đề án tuyển sinh chính thức của từng trường và Cổng thông tin tuyển sinh của Bộ GD&ĐT.

Dự án của nhóm học sinh Trường THPT Kim Liên: Trần Mỹ Chi, Nguyễn Tú Minh Khuê, Hoàng Bảo Linh. Giáo viên hướng dẫn: cô Trần Thị Quyến.
