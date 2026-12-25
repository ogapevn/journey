# Đối chiếu bộ mẫu Stitch

Chạy dev server ở cổng 5173, sau đó `npm run audit:visual`. Có thể chọn màn riêng, ví dụ `npm run audit:visual -- home hotel-detail`; khi đó báo cáo chỉ chứa các màn được chọn.

- `report.json`: số đo computed styles, vị trí và tỷ lệ pixel khác nhau.
- `*-actual.png`: ảnh ứng dụng.
- `*-reference-render.png`: HTML mẫu được render lại trên cùng Chromium.
- `*-diff.png`: đánh dấu pixel lệch so với `screen.png` nguyên bản.
- `SUMMARY.md`: bảng kết quả của lần kiểm tra đầy đủ gần nhất.

Viewport: trang chủ desktop 1440×1024, các trang desktop còn lại 1280×1024, mobile 390×884. Chụp toàn trang sau khi font và ảnh tải xong. Công cụ pixelmatch dùng threshold 0.1, không tính antialiasing.

`differencePercent` so với PNG nguyên bản; `sourceRenderDifferencePercent` cho biết chính HTML mẫu khác PNG đó bao nhiêu khi render lại; `runtimeDifferencePercent` so với HTML mẫu render lại. Các tỷ lệ không phải điểm chất lượng thiết kế. Không che/mask vùng dữ liệu động trong phép đo.

Giỏ hàng, ngày hợp lệ, kết quả lọc, số ảnh có thật và trạng thái lựa chọn có thể khác mẫu tĩnh. Một số khác biệt computed style không hiển thị (ví dụ border-color của heading không có viền), hoặc khác cấu trúc DOM tương đương (margin so với gap). Báo cáo không chứng minh mọi chi tiết đã giống tuyệt đối.

HTML mẫu còn tải Tailwind và Google Fonts qua CDN, nên bước đối chiếu cần mạng. Ứng dụng dùng font local và không phụ thuộc các CDN đó khi chạy.
