# Portfolio — Trang web giới thiệu bản thân

Dự án trang web giới thiệu bản thân tối giản được xây dựng bằng **HTML5**, **CSS** và **JavaScript** thuần, đáp ứng bài tập B1 (Công nghệ thông tin).

## Cấu trúc thư mục

```text
Portfolio/
├── index.html          # Nội dung chính (HTML5 ngữ nghĩa)
├── styles.css          # Giao diện tối giản, responsive cho máy tính & điện thoại
├── script.js           # Kiểm tra biểu mẫu liên hệ và tự cập nhật năm ở footer
├── assets/
│   └── avatar.svg      # Ảnh đại diện mẫu (có thể thay bằng avatar.jpg / avatar.png)
├── .gitignore
└── README.md
```

## Các thành phần đáp ứng yêu cầu

- Tiêu đề (`h1`, `h2`, `h3`) và đoạn văn (`p`).
- Hình ảnh (`img`) có thuộc tính `alt`.
- Danh sách không thứ tự (`ul`) và có thứ tự (`ol`).
- Bảng (`table`) hiển thị học vấn và hoạt động (có thanh cuộn ngang trên màn hình hẹp).
- Liên kết nội bộ và liên kết ngoài (`a`, `mailto:`).
- Biểu mẫu liên hệ đơn giản (`form`) có kiểm tra dữ liệu bằng JavaScript.
- Giao diện responsive cho cả máy tính và điện thoại.

## Cách cập nhật thông tin cá nhân

1. Thay ảnh đại diện trong thư mục `assets/` (ví dụ `assets/avatar.jpg`), sau đó cập nhật `src` và `alt` trong `index.html`.
2. Tìm và thay các nội dung trong ngoặc vuông `[...]` cũng như `email@example.com`, `username` trong `index.html`.
3. Mở `index.html` trực tiếp trên trình duyệt để xem trước.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `portfolio`).
2. Chạy lệnh đẩy mã nguồn:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git branch -M main
   git push -u origin main
   ```
3. Vào **Settings → Pages** → chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → **Save**.
4. Sau 1–2 phút, truy cập đường dẫn `https://<username>.github.io/<repo>/`.
