# Màn detail theo bố cục trang hoạt động GetYourGuide

Tham chiếu: [Shark Cage Diving Experience](https://www.getyourguide.com/gans-bay-l957/shark-cage-diving-experience-t717/). Cập nhật ngày 24/12/2026.

## Phạm vi

Áp dụng bố cục mới cho `/experiences/:id`, sử dụng ảnh và nội dung Việt Nam hiện có. Giữ mô hình giới thiệu và tư vấn qua WhatsApp/Zalo, số 0785 258 949. Messenger là biểu tượng chờ cấu hình. Không thêm giỏ hàng hay thanh toán.

Bố cục gồm header tìm kiếm gọn, tiêu đề và dòng thông tin, hành động lưu/chia sẻ, gallery một ảnh lớn và hai ảnh nhỏ, cột tư vấn bên phải, thông tin nhanh, lịch trình dạng timeline, highlights, mô tả mở rộng, inclusions/exclusions, lựa chọn gói, meeting point, thông tin quan trọng và gợi ý liên quan. Mobile dùng gallery toàn chiều rộng, các mục xếp dọc, thanh liên hệ cố định phía dưới.

Khung tư vấn sử dụng vị trí của khung đặt chỗ trong mẫu. Thông tin ngày, số khách, gói và lời nhắn được đưa vào bản nháp WhatsApp. Không sao chép số lượt đánh giá, nhận xét khách hàng, huy hiệu xác thực hoặc thông tin nhà cung cấp của hoạt động tại Nam Phi sang các sản phẩm Việt Nam.

## Giới hạn đối chiếu

Công cụ đọc web truy cập được nội dung trang tham chiếu khi bỏ tham số tracking. Trình duyệt chụp trang trực tiếp trả về HTTP 403/Cloudflare; host trình duyệt tương tác cũng không khả dụng trong phiên làm việc. Vì vậy chưa có ảnh chụp gốc desktop/mobile để so sánh pixel trực tiếp.

Bố cục trực quan được tham khảo thêm qua ảnh chụp trang hoạt động GetYourGuide công khai trong [bài viết này](https://addingtours.se/stockholm-tours/). Đây là trang hoạt động khác, không phải bằng chứng khớp pixel với đúng URL được yêu cầu. Font hiện dùng bộ font local đã có của dự án; không tuyên bố là font độc quyền của GetYourGuide.

Nếu cần hoàn thiện giống chính xác từng pixel của URL trên, cần ảnh chụp toàn trang desktop và mobile từ trình duyệt truy cập được trang đó. Không sử dụng báo cáo pixel Stitch cũ để khẳng định độ giống của detail mới.

## Các file chính

- `src/pages/Detail.jsx`: ghép bố cục và các tương tác.
- `src/components/ActivityGallery.jsx`: gallery ba ảnh, mở lightbox hiện có.
- `src/components/ActivityOptions.jsx`: trình bày gói/phòng theo bố cục mới.
- `src/components/InquiryPanel.jsx`: biến thể tư vấn gọn cho detail; trang liên hệ dùng biến thể hiện có.
- `src/components/Layout.jsx`: biến thể header tìm kiếm dành riêng cho detail.
- `src/data/activity.js`: ánh xạ nội dung từ catalogue sang các mục thông tin; sản phẩm không có lịch trình riêng không nhận lịch trình của sản phẩm khác.
- `src/styles/activity-detail.css`: CSS giới hạn trong màn detail và header tương ứng, không thay đổi giao diện trang chủ/danh sách.

## Xác minh

- Lint, 14 unit test và production build đạt.
- 23 E2E đạt; một bài quét viewport được bỏ qua trên mobile vì đã chạy ở project desktop.
- Kiểm tra tràn ngang tại 320, 390, 768 và 1024px; gallery và khung tư vấn thẳng hàng trên desktop.
- Kiểm tra tìm kiếm header, gợi ý liên quan, chọn gói/phòng, chuyển định dạng cruise, nội dung bản nháp WhatsApp, Zalo, placeholder Messenger, xem thêm mô tả, FAQ và gallery bằng nút/thumbnail/bàn phím/Escape.
- Không gửi tin nhắn, không đặt hay thanh toán dịch vụ bên ngoài trong quá trình kiểm thử.

Ảnh chụp local được tạo trong `test-results/screens/` khi chạy `npm run test:e2e`. Ví dụ hiện tại: `/experiences/orchid-classic-cruise`.
