# VietJourney — Travel ideas & direct enquiries

Website giới thiệu ý tưởng du lịch, lịch trình và dịch vụ tại Việt Nam bằng React + Vite. Khách xem nội dung, chọn gói quan tâm và liên hệ trực tiếp qua WhatsApp hoặc Zalo. Messenger hiện hiển thị biểu tượng chờ cấu hình đường dẫn.

## Chạy project

```sh
npm ci
npm run dev
```

Mặc định http://localhost:5173. Build production: `npm run build`; xem build bằng `npm run preview`. Node.js 22.12+ hoặc bản tương thích Vite 8. Khi deploy, cấu hình fallback về `index.html` cho URL frontend không phải file tĩnh.

## Phạm vi hiện tại

- Trang chủ theo ảnh tham chiếu mới: hero, tìm kiếm kèm ngày/số khách, 8 điểm đến, 5 nhóm dịch vụ (Transportations, Hotels, Attractions tickets, Cruises, Tours), khám phá tour theo sở thích, 4 ý tưởng hành trình và chân trang.
- Bốn nhóm ý tưởng/dịch vụ, tìm kiếm theo địa danh và lọc/sắp xếp.
- Trang chi tiết có ảnh, thông tin, lịch trình và các gói tham khảo trong bộ mẫu.
- Lưu ý tưởng yêu thích tại trình duyệt, không yêu cầu tài khoản.
- Khung tư vấn: ngày dự kiến, số khách, mong muốn; nút WhatsApp chuẩn bị sẵn tin nhắn chứa tên trải nghiệm, gói và đường dẫn trang.
- Zalo mở trang liên hệ theo số điện thoại. Nút sao chép giúp khách đưa nội dung yêu cầu sang Zalo; không giả định Zalo hỗ trợ sẵn tham số tin nhắn.
- Hotline, biểu tượng liên hệ nổi, trang liên hệ, FAQ, giới thiệu và thông tin riêng tư.
- Các URL giỏ hàng, checkout và tài khoản cũ hiển thị trang liên hệ. Không có thanh toán, tài khoản hay xác nhận đặt dịch vụ trên luồng công khai.

## Cấu hình liên hệ

Chỉnh duy nhất tại `src/data/contact.js`:

| Kênh        | Giá trị hiện tại                                                            |
| ----------- | --------------------------------------------------------------------------- |
| Số hiển thị | `0785 258 949`                                                              |
| Gọi điện    | `tel:+84785258949`                                                          |
| WhatsApp    | `https://wa.me/84785258949`                                                 |
| Zalo        | `https://zalo.me/0785258949`                                                |
| Messenger   | `messengerUrl: ''` — biểu tượng bị vô hiệu hóa, không dẫn đến tài khoản giả |

Khi có Facebook Page, gán đường dẫn Messenger nhận tin nhắn vào `messengerUrl`. Component dùng lại cấu hình cho đầu trang, chân trang, nút nổi và khung tư vấn.

Website chỉ chuẩn bị tin nhắn và mở ứng dụng/trang liên hệ. Không tự gửi tin nhắn. Không có form liên hệ lưu lên server. Việc tài khoản WhatsApp/Zalo của số này nhận được tin nhắn cần kiểm tra trực tiếp trên tài khoản của chủ website; kiểm thử tự động chỉ kiểm tra URL và nội dung soạn sẵn.

## Nội dung và giao diện

Ảnh, màu, font và cấu trúc chính kế thừa bộ mẫu trong `stitch_vietjourney_travel_experiences_platform/`; thư mục gốc được giữ nguyên. Nội dung hiện là dữ liệu tham khảo từ bộ mẫu, cần cập nhật theo các tour/dịch vụ thực tế trước khi xuất bản. Giao diện chỉ giới thiệu thông tin: không hiển thị giá, giá gạch ngang, đơn vị tính giá, bộ lọc theo ngân sách, sắp xếp theo giá hay chọn tiền tệ. Danh sách hỗ trợ sắp xếp đề xuất và tên A–Z; tham số lọc/sắp xếp giá trong URL cũ được bỏ qua. Các trường giá nội bộ và module demo cũ được giữ để bảo toàn dữ liệu/API, không sử dụng để hiển thị trên các route công khai.

Màn detail hiện theo bố cục trang hoạt động GetYourGuide: gallery ba ảnh, cột tư vấn cố định, timeline và các mục nội dung. Xem `docs/detail-reference.md` về phạm vi và giới hạn đối chiếu. CSS ở `src/styles/activity-detail.css`, ánh xạ nội dung ở `src/data/activity.js`; các trang danh sách giữ giao diện hiện có.

Trang chủ dùng `src/data/home.js` và CSS riêng `src/styles/home.css`. Số hoạt động, điểm đánh giá và lượng đánh giá trong ảnh là dữ liệu mẫu, cần thay bằng dữ liệu được xác minh trước khi xuất bản. Nhãn khan hiếm được thay bằng “Popular choice” vì chưa có tồn chỗ trực tiếp. Header và footer giữ luồng liên hệ thay cho giỏ hàng/tài khoản. Chín ảnh bổ sung được tạo bằng công cụ image_gen tích hợp, lưu trong `public/images/`; đường dẫn và prompt từng ảnh ở `docs/homepage-image-prompts.json`. Bốn ô khám phá đều có ảnh; Phong Nha và Hà Giang tạm dùng lại ảnh phong cảnh Ninh Bình/Sa Pa, ô Cần Thơ dùng ảnh chợ nổi Cái Răng có sẵn. Năm thẻ dịch vụ mở danh sách tương ứng; Tours dùng `/search?collection=tours`, nhóm sở thích thêm tham số `interest` để lọc tour. Các thẻ tour trong danh sách mở trang chi tiết tương ứng; ô ý tưởng hành trình điền sẵn tên vào trang liên hệ.

Dữ liệu danh sách ở `src/data/catalog.json`, cấu hình và nội dung chi tiết ở `src/data/catalog.js`. Chỉ bốn trang chi tiết mẫu có nội dung chi tiết tương ứng; sản phẩm còn lại sử dụng mô tả/ảnh của chính sản phẩm, không gán phòng hay lịch trình của sản phẩm khác.

Các module demo giao dịch cũ và unit test liên quan được giữ để tránh xóa dữ liệu/mã ngoài phạm vi cần thiết, nhưng không còn được sử dụng trên các route công khai. Tài liệu so sánh marketplace `docs/feature-gap-audit.md` và báo cáo pixel trước đây là lịch sử của phạm vi cũ, không phải yêu cầu hiện tại. Mô hình liên hệ trực tiếp không cần triển khai backend đặt chỗ/thanh toán.

## Cấu trúc chính

```text
src/
  components/
    ContactChannels.jsx # WhatsApp/Zalo/Messenger, hotline, nút nổi
    InquiryPanel.jsx    # Chuẩn bị nội dung tư vấn theo trang/gói
    ActivityGallery.jsx # Gallery cho màn detail
    ActivityOptions.jsx # Gói/phòng trong bố cục detail
    SearchForm.jsx      # Tìm ý tưởng theo địa danh
  data/contact.js       # Thông tin liên hệ và hàm tạo tin nhắn/URL
  pages/                # Trang danh sách, chi tiết, liên hệ và thông tin
  styles/inquiry.css    # Điều chỉnh giao diện cho mô hình liên hệ
public/images/          # Ảnh gốc được loại trùng
public/fonts/           # Font local và giấy phép
```

## Kiểm tra

```sh
npm run check       # lint, unit tests, build
npm run test:e2e    # Desktop/mobile và kiểm tra 320/768/1024px
```

Kiểm thử bao phủ số liên hệ, mã hóa tin nhắn, tìm kiếm/lọc, lưu ý tưởng, lựa chọn gói, nội dung yêu cầu WhatsApp, copy fallback, ảnh, gallery, URL giao dịch cũ, runtime errors và tràn ngang. Không gửi tin nhắn hay thực hiện giao dịch bên ngoài trong kiểm thử.

`npm run audit:visual` là công cụ lịch sử đối chiếu bộ mẫu marketplace. Giao diện hiện đã chủ đích thay đổi theo yêu cầu liên hệ trực tiếp, nên không dùng kết quả pixel cũ để chứng minh độ giống của bản hiện tại.
