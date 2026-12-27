# Bản đồ chỉ đường khuôn viên Khu I – Đại học Trà Vinh

Ứng dụng web tĩnh giúp tìm lộ trình đi bộ ngắn nhất giữa **34 địa điểm** trong khuôn viên Khu I, Trường Đại học Trà Vinh bằng thuật toán **Dijkstra**.

## Tính năng chính
- **Tìm đường ngắn nhất:** Hỗ trợ đường hai chiều, làn một chiều, con lươn phân cách và vòng xoay.
- **Chỉ dẫn từng bước:** Hiển thị hướng rẽ tiếng Việt dễ đọc cùng ước tính khoảng cách (mét) và thời gian đi bộ.
- **Tìm kiếm thông minh:** Hỗ trợ gõ tiếng Việt không dấu, từ khóa gợi ý (ví dụ: *ăn*, *gửi xe*, *ktx*, *sân bóng*) và nút xóa nhanh (`×`).
- **Tương tác bản đồ:** Bấm trực tiếp lên địa điểm trên SVG, đánh dấu điểm **Đi / Đến**, phóng to/thu nhỏ (`Ctrl + cuộn chuột` hoặc cụm nút nổi) và kéo để di chuyển bản đồ.
- **Chia sẻ lộ trình & PWA:** Lưu điểm đi/đến vào URL (`?from=...&to=...`), sao chép link nhanh và hỗ trợ lưu cache offline qua Service Worker (`sw.js`).

## Cấu trúc thư mục
- `index.html`: Giao diện chính và bản đồ SVG khuôn viên.
- `style.css`: Giao diện responsive cho máy tính và điện thoại.
- `map-data.js`: Tọa độ 34 địa điểm, từ khóa tìm kiếm, các nút giao thông và cạnh đường đi.
- `searchable.js`: Ô tìm kiếm gợi ý không dấu, điều hướng bàn phím và nút xóa nhanh.
- `app.js`: Xây dựng đồ thị, thuật toán Dijkstra, sinh chỉ dẫn từng bước, quy đổi mét (`METERS_PER_UNIT = 1/3`, mốc `B1–B2` dọc trục ≈ `20 m`, tốc độ đi bộ ≈ `80 m/phút`), vẽ lộ trình, quản lý zoom/pan và đăng ký PWA.
- `manifest.json` & `sw.js`: Cấu hình cài đặt ứng dụng web và cache offline.
- `images/tvu-logo.png`: Logo hiển thị trên header và favicon.

## Chạy thử & Triển khai
Mở thư mục bằng **Live Server** (VS Code) hoặc chạy một HTTP server tĩnh cục bộ để tính năng Service Worker và chia sẻ URL hoạt động đầy đủ:

```bash
python -m http.server 8000
```

Khi triển khai lên GitHub Pages hoặc Netlify, chỉ cần tải lên các tệp web (`index.html`, `style.css`, `*.js`, `manifest.json`, `images/`).
