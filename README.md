# Nguyễn Thúy Hậu — Portfolio V1.2
Website tĩnh HTML/CSS/JavaScript, có hai ngôn ngữ Việt/Anh. Source được xuất từ bản website đang triển khai, không cần cài npm hoặc chạy build.

## Chạy local
Mở index.html trực tiếp hoặc chạy tại thư mục này:

```bash
python -m http.server 8000
```

Mở http://localhost:8000.

## GitHub Pages
1. Tạo repository public trên tài khoản GitHub haunt03 với tên haunt03.github.io (nếu chưa có).
2. Kiểm tra nội dung cá nhân trong CV, ảnh và 9 chứng chỉ trước khi công khai. Các PDF ở assets/ là bản gốc và có thể chứa thông tin cá nhân; sửa hoặc thay thế trước khi đưa lên GitHub nếu cần.
3. Từ thư mục này, nếu repo GitHub mới và trống:

```bash
git init
git add .
git commit -m "Publish personal portfolio"
git branch -M main
git remote add origin https://github.com/haunt03/haunt03.github.io.git
git push -u origin main
```

Nếu repository đã tồn tại và có nội dung, clone repository đó trước, sao lưu nội dung cũ và chép các file website vào root. Không force-push.

4. GitHub > Settings > Pages > Build and deployment > Source: Deploy from a branch > Branch: main > /(root) > Save.
5. Chờ GitHub Pages triển khai, truy cập https://haunt03.github.io/.

## Sửa nội dung
- index.html: nội dung và cấu trúc, thuộc tính data-en dùng cho bản tiếng Anh.
- style.css: layout, kiểu chữ, responsive.
- app.js: đổi ngôn ngữ, xem nhanh, modal dự án, menu và hiệu ứng.
- assets/: ảnh, font nội bộ, ảnh câu chuyện sinh viên, CV và chứng chỉ PDF.
- `assets/story/`: ảnh lễ tốt nghiệp, chương trình trao đổi và hoạt động thể thao; nội dung thành tích sinh viên được khai báo trong `index.html`.

Mỗi khi cập nhật, kéo/pull mới nhất nếu cần, sau đó git add, commit và push. GitHub Pages sẽ triển khai lại.
