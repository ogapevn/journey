# Rà soát tính năng VietJourney so với GetYourGuide

> Tài liệu lịch sử: sau báo cáo này, chủ website đã chốt phạm vi giới thiệu tour và liên hệ trực tiếp WhatsApp/Zalo/Messenger. Các đề xuất marketplace, checkout, tài khoản, backend tồn chỗ và thanh toán bên dưới không phải backlog triển khai hiện tại. Xem README.md cho phạm vi đang áp dụng.

Ngày rà soát: 24/12/2026. Phạm vi: mã nguồn hiện tại và các trang công khai của GetYourGuide; không thực hiện thanh toán, đăng nhập tài khoản bên thứ ba hoặc đặt dịch vụ thật. Đây là rà soát tính năng, không phải lần chạy lại kiểm thử hay kiểm toán an toàn hệ thống.

## Kết luận

VietJourney đã có phần lớn màn hình của một luồng đặt dịch vụ demo: tìm kiếm, danh sách, bộ lọc, chi tiết, yêu thích, giỏ hàng, checkout, xác nhận, hồ sơ, danh sách chuyến đi và hủy demo. Khoảng trống lớn nhất là dữ liệu sản phẩm chính xác và nghiệp vụ giao dịch trên server. Hiện chưa thể dùng luồng xác nhận trong trình duyệt để bán dịch vụ thật.

Lấy GetYourGuide làm chuẩn cho trải nghiệm tìm và đặt tour/vé/hoạt động. Các quy tắc về phòng khách sạn, cabin qua đêm và xe đưa đón là phạm vi riêng của VietJourney; cần mô hình dữ liệu phù hợp, không áp dụng nguyên một cách tính giá cho cả bốn loại dịch vụ.

## Những gì đã có

| Nhóm               | Hiện trạng                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| Khám phá           | Trang chủ, bốn danh mục, trang điểm đến và danh sách dịch vụ                                      |
| Tìm kiếm           | Từ khóa có/không dấu, bộ lọc theo danh mục, sắp xếp, tải thêm, trạng thái rỗng                    |
| Chi tiết           | Gallery, chọn phòng/gói/xe, chọn ngày, số người lớn/phòng, kiểm tra dữ liệu nhập và sức chứa demo |
| Lưu và đặt         | Wishlist, giỏ hàng, tính tổng demo, checkout, xác nhận và tải lịch trình TXT                      |
| Sau đặt            | Danh sách chuyến đi, xem đơn và hủy demo theo điều kiện được lập trình                            |
| Hỗ trợ             | FAQ có tìm kiếm, trang liên hệ và form đăng ký nhà cung cấp dạng demo                             |
| Trải nghiệm cơ bản | Responsive, drawer, modal, thông báo, lưu localStorage và xem giá VND/USD/EUR ước tính            |

Có màn hình hoặc nút tương ứng không đồng nghĩa đã có nghiệp vụ vận hành phía sau.

## Ma trận phần còn thiếu

P0: cần trước khi nhận giao dịch thật. P1: hoàn thiện trải nghiệm và vận hành. P2: mở rộng sau khi nền tảng cơ bản ổn định. Đây là mức ưu tiên đề xuất cho dự án, không phải phân hạng của GetYourGuide.

| Nhóm                | Hiện có trong project                                           | Cần bổ sung                                                                                                                            | Ưu tiên                                                      |
| ------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Tài khoản           | Nhập tên/email và lưu hồ sơ tại trình duyệt                     | Xác thực thật, session, khôi phục quyền truy cập, dữ liệu đơn thuộc đúng khách; đồng bộ giỏ/yêu thích đa thiết bị                      | P0 cho quyền truy cập đơn; P1 cho đồng bộ nâng cao           |
| Dữ liệu sản phẩm    | JSON tĩnh, một số nội dung chi tiết và giá được suy từ template | Nội dung riêng từng sản phẩm; gói, nhà cung cấp, vị trí, điều kiện, ảnh, chính sách và bảng giá chính xác                              | P0                                                           |
| Lịch và tồn chỗ     | Chọn ngày; kiểm tra ngày và sức chứa khai báo                   | Giờ khởi hành, số chỗ còn, ngày đóng bán, hạn nhận đặt; giữ chỗ có thời hạn và xử lý tranh chấp tồn chỗ                                | P0                                                           |
| Khách và giá        | Người lớn/phòng; giá tính theo đêm/người/xe                     | Nhóm tuổi, quy định trẻ em, giá theo ngày/gói/nhóm, phụ thu, thuế/phí; báo giá lại trên server trước thanh toán                        | P0 theo sản phẩm bán                                         |
| Thông tin tham gia  | Một số mô tả lịch trình và pickup tĩnh                          | Điểm gặp trên bản đồ, giờ có mặt, vùng đón, ngôn ngữ hướng dẫn, giới hạn tham gia, đồ cần mang, mục không bao gồm, yêu cầu đặc biệt    | P0 cho thông tin bắt buộc; P1 cho UX nâng cao                |
| Checkout            | Tạo đơn demo ngay trên trình duyệt                              | Thanh toán thật, trạng thái chờ/thất bại/thử lại, thông báo giá thay đổi/hết chỗ, chống tạo đơn hoặc thu tiền trùng                    | P0                                                           |
| Vé và xác nhận      | Lịch trình TXT, không phải vé hợp lệ                            | Xác nhận từ nhà cung cấp, email giao dịch, vé/voucher có mã tra cứu hoặc QR, hướng dẫn sử dụng; kiểm tra vé khi cung cấp dịch vụ       | P0                                                           |
| Quản lý đặt chỗ     | Xem đơn và hủy toàn đơn demo                                    | Tra cứu qua mã đơn và xác minh email, đổi ngày/giờ khi được phép, hủy từng dịch vụ, tính phí, theo dõi hoàn tiền, gửi lại vé           | P0 cho hủy/hoàn/gửi vé; P1 cho tự đổi nâng cao               |
| Đánh giá            | Điểm và nhận xét mẫu, modal xem lại mẫu                         | Khách đã tham gia mới được gửi đánh giá; ảnh, lọc/sắp xếp, báo cáo nội dung và phản hồi của nhà cung cấp                               | P1; bỏ nhãn đánh giá xác thực nếu chưa có dữ liệu thật       |
| Tìm kiếm và bản đồ  | Lọc JSON, bản đồ SVG minh họa                                   | Gợi ý điểm đến/hoạt động, lọc theo ngày còn chỗ/giờ/ngôn ngữ, bản đồ vị trí thật, trang địa danh và danh mục chuyên sâu                | P1                                                           |
| Wishlist            | Một danh sách lưu localStorage                                  | Đồng bộ tài khoản, chia sẻ danh sách, nhiều danh sách/chuyến đi và kiểm tra lại giá/tồn chỗ khi quay lại                               | P1/P2                                                        |
| Ngôn ngữ và tiền tệ | Chỉ có English; ba tiền tệ tỷ giá cố định                       | Nội dung Việt/Anh, dịch chính sách và email, định dạng theo thị trường; phân biệt tiền hiển thị và tiền thanh toán, lưu tỷ giá báo giá | P1, hoặc P0 nếu bán ngay nhiều ngôn ngữ/tiền tệ              |
| Hỗ trợ              | FAQ và form không gửi                                           | Tiếp nhận yêu cầu thật, mã yêu cầu, liên kết đơn, liên hệ nhà cung cấp, theo dõi phản hồi và tình huống khẩn cấp trong chuyến đi       | P0 cho tiếp nhận/xử lý; P1 cho chat nâng cao                 |
| Quản trị            | Chưa có admin; chỉ có form nhà cung cấp                         | Quản lý sản phẩm/gói/giá/lịch, đơn, thanh toán/hoàn tiền, quyền nhân viên và lịch sử thao tác                                          | P0 cho bộ quản trị tối thiểu                                 |
| Nhà cung cấp        | Chưa có cổng làm việc                                           | Đăng nhập riêng, quản lý lịch và đơn, check-in vé, hoa hồng/đối soát, phản hồi đánh giá                                                | P1/P2; có thể để nhân viên vận hành trước                    |
| Tăng trưởng         | Chưa có luồng riêng                                             | Sản phẩm liên quan, nội dung hướng dẫn điểm đến, newsletter có tùy chọn đồng ý, mã khuyến mãi; gift card và affiliate khi có nhu cầu   | P1 cho nội dung/gợi ý; P2 cho chương trình tài chính/đối tác |
| Đặt trước trả sau   | Chưa có                                                         | Điều kiện áp dụng theo sản phẩm, lịch thu tiền, xử lý thu tiền thất bại/hủy, thông báo và đối soát                                     | P2                                                           |
| Vé offline/app      | Website responsive                                              | Truy cập vé đã tải khi mất mạng, lịch nhắc chuyến đi; cân nhắc PWA trước, app native sau khi có nhu cầu đủ lớn                         | P1/P2                                                        |

### Căn cứ từ GetYourGuide

Trang hoạt động công khai có chọn người tham gia/ngày, kiểm tra giờ bắt đầu, điểm gặp theo gói, điều kiện tham gia và đánh giá có ảnh. Đây là chuẩn tham khảo cho trang chi tiết và bước chọn gói của dự án. [Ví dụ hoạt động tại Hạ Long](https://www.getyourguide.com/ha-long-l119790/ha-long-bay-private-boat-tour-with-guide-t1140163/).

Tài liệu tích hợp công khai mô tả kiểm tra tồn chỗ, giữ chỗ, đặt và hủy; cho thấy cần phân biệt một lần chọn trên giao diện với một đặt chỗ đã được xác nhận. Đây không phải khẳng định về toàn bộ kiến trúc nội bộ của GetYourGuide. [Tài liệu đối tác](https://www.getyourguide.supply/connectivity/partners-faqs).

Trung tâm trợ giúp phân biệt vé/xác nhận, điểm gặp, quản lý đơn, hủy, thanh toán và hoàn tiền. [Help Center](https://www.getyourguide.com/contact/). Tài liệu tích hợp cũng đề cập thay đổi ngày/giờ hoặc số khách của đơn. [Integrator overview](https://integrator.getyourguide.com/documentation/overview).

Gift card có luồng chọn giá trị, lời nhắn và mua riêng. [Trang gift card](https://www.getyourguide.com/coupon/). Trang chủ có điều hướng theo địa danh, loại trải nghiệm, nội dung du lịch và đối tác. [GetYourGuide](https://www.getyourguide.com/).

Ứng dụng do GetYourGuide phát hành mô tả vé offline, xác nhận tức thì và đặt trước trả sau; tính khả dụng cần theo điều kiện từng sản phẩm. Đây là tham khảo hệ sinh thái, không có nghĩa phải làm app native trong bản phát hành đầu. [Mô tả ứng dụng](https://apps.apple.com/cy/app/getyourguide-plan-book/id705079381).

## Các điểm cụ thể cần sửa trước khi chuyển từ demo sang bán thật

1. **Nút kiểm tra chỗ chưa kiểm tra tồn chỗ.** `src/pages/Detail.jsx:127` chỉ xác thực ngày, số người và sức chứa, rồi mở modal. Cần gọi API báo giá/tồn chỗ và phản hồi các trạng thái chờ, hết chỗ, thay đổi giá hoặc lỗi kết nối.
2. **Đơn được xác nhận ngay trong state trình duyệt.** `src/context/TravelContext.jsx:175` tạo đơn có `status: 'confirmed'` và tổng tiền từ dữ liệu local. Cần tạo đơn trên server và chỉ chuyển trạng thái theo kết quả thanh toán/nhà cung cấp; không để chuyển trang hoặc reload tạo giao dịch trùng.
3. **Bộ lọc chưa dựa hoàn toàn vào thuộc tính nghiệp vụ.** `src/lib/booking.js:113` coi mọi sản phẩm đều có free cancellation; một số tiêu chí dùng từ khóa, và bộ lọc 2 ngày đang gom các chuyến qua đêm. Cần các trường dữ liệu rõ ràng và test theo thuộc tính thật.
4. **Nội dung chi tiết đang tái sử dụng template.** `src/data/catalog.js:212` lấy gói của danh mục và nhân giá theo hệ số cho sản phẩm khác. Cần tách dữ liệu gói, ảnh, tiện nghi, lịch trình, sức chứa và điều kiện theo từng sản phẩm; tránh hiển thị đặc tính của một khách sạn hoặc chuyến đi cho sản phẩm khác.
5. **Chưa có giá trẻ em hoặc nhóm tuổi.** `src/components/SearchForm.jsx:55` chỉ có bộ đếm người lớn. Cần cấu hình nhóm tuổi và quy tắc đi kèm theo sản phẩm, không gán một ngưỡng tuổi toàn website.
6. **Chính sách hủy đang cố định theo danh mục.** `src/lib/booking.js` dùng số ngày báo trước cho khách sạn/du thuyền/các loại còn lại và yêu cầu toàn bộ dịch vụ trong đơn đủ điều kiện. Cần lưu chính sách tại thời điểm mua, xét giờ bắt đầu/múi giờ và xử lý từng dòng đơn cùng số tiền hoàn.
7. **Đánh giá và huy hiệu là nội dung mẫu.** `src/components/HotelContent.jsx:18` chứa nhận xét cố định; các huy hiệu còn chỗ, flight tracking, free cancellation phải đến từ dữ liệu/capability thật trước khi xuất bản thương mại.
8. **Vé hiện chỉ là TXT.** `src/pages/Commerce.jsx:437` ghi rõ không phải vé hợp lệ. Cần phát hành vé sau xác nhận và bảo đảm việc check-in không thể dùng cùng một vé nhiều lần ngoài quy tắc sản phẩm.
9. **Liên hệ/đăng ký nhà cung cấp chưa tạo yêu cầu.** `src/pages/Information.jsx` chỉ đổi trạng thái giao diện khi submit. Cần lưu yêu cầu, gửi thông báo và có màn xử lý cho nhân viên.
10. **Ngôn ngữ và tỷ giá chưa là nghiệp vụ thật.** `src/components/Layout.jsx:193` chỉ có English; `src/context/TravelContext.jsx:8` dùng tỷ giá cố định. Cần xác định thị trường phát hành trước khi triển khai đa ngôn ngữ hoặc thanh toán ngoại tệ.

## Danh sách màn hình/trạng thái cần thiết kế bổ sung

| Cụm          | Màn hình hoặc trạng thái                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Xác thực     | Đăng nhập, xác minh email/OTP hoặc liên kết đăng nhập, phiên hết hạn, khôi phục truy cập; vẫn cho phép checkout khách vãng lai nếu mô hình chọn cách đó |
| Chọn dịch vụ | Lịch có giá/tồn chỗ, chọn giờ, nhóm tuổi, ngôn ngữ hướng dẫn, địa chỉ đón hoặc điểm gặp, dịch vụ bổ sung                                                |
| Checkout     | Phương thức thanh toán, đang xử lý, thành công, bị từ chối, hết thời gian giữ chỗ, giá đổi/hết chỗ, trả tiền thành công nhưng chờ xác nhận              |
| Vé           | Chi tiết vé/voucher, mã QR/mã tra cứu, tải/in, hướng dẫn điểm gặp, trạng thái chưa phát hành/đã hủy/đã sử dụng                                          |
| Sau đặt      | Tra cứu đơn có xác minh, đổi ngày/giờ, hủy từng dịch vụ, xác nhận phí/tiền hoàn, theo dõi hoàn tiền, gửi lại vé                                         |
| Đánh giá     | Danh sách đánh giá, lọc/ảnh, gửi đánh giá sau chuyến đi, xác nhận gửi và báo cáo nội dung                                                               |
| Hỗ trợ       | Tạo yêu cầu theo đơn, danh sách yêu cầu, chi tiết hội thoại, thông báo cập nhật                                                                         |
| Nhân viên    | Tổng quan, sản phẩm/gói, lịch và giá, đơn, thanh toán/hoàn tiền, yêu cầu hỗ trợ, phân quyền và lịch sử thao tác                                         |
| Mở rộng      | Trang nhà cung cấp, quản trị dành cho nhà cung cấp, gift card, danh sách chia sẻ, hướng dẫn điểm đến                                                    |

Không cần thêm màn đăng ký mật khẩu/quên mật khẩu nếu chọn đăng nhập bằng liên kết hoặc OTP. Không cần một URL riêng cho mọi trạng thái; có thể dùng modal hoặc trạng thái của cùng trang nếu phù hợp.

## Phần kỹ thuật cần có để vận hành

Đây là đề xuất kỹ thuật từ hiện trạng project, không phải mô tả kiến trúc nội bộ của GetYourGuide.

- API và database lưu sản phẩm, gói, tồn chỗ, báo giá, đơn, thanh toán, vé và khách hàng. Trình duyệt không là nguồn quyết định giá, tồn chỗ hay quyền xem đơn.
- Quản lý tồn chỗ bằng giao dịch; giữ chỗ có hạn và tự giải phóng. Kiểm tra lại cả giỏ nhiều dịch vụ trước khi thu tiền, có cách giải quyết khi một nhà cung cấp không xác nhận.
- Trạng thái đặt chỗ và thanh toán tách biệt. Webhook được xác minh qua SDK/thư viện chuẩn, xử lý lặp an toàn; có đối soát và xử lý sự cố khi callback bị chậm hoặc thất lạc.
- Hàng đợi gửi email/phát hành vé, thử lại có giới hạn và cảnh báo lỗi. Thử nghiệm các tình huống thanh toán thành công nhưng nhà cung cấp lỗi, hủy khi đang xác nhận và hoàn tiền thất bại.
- Phân quyền theo chủ đơn/nhà cung cấp/nhân viên; giới hạn tần suất; nhật ký quản trị; sao lưu và khôi phục; hạn chế dữ liệu nhạy cảm trong log. Dùng checkout của nhà cung cấp thanh toán để tránh tự xử lý thông tin thẻ.
- SEO theo trang: metadata và ảnh chia sẻ riêng, canonical, sitemap, dữ liệu có cấu trúc phù hợp; cân nhắc prerender/SSR cho nội dung công khai. Hiện `src/App.jsx:66` mới đổi title và `index.html` dùng một description chung.
- Đo tìm kiếm → xem chi tiết → chọn gói → bắt đầu checkout → thanh toán → xác nhận/hoàn tiền. Theo dõi lỗi giao dịch, đồng bộ tồn chỗ và gửi vé; kiểm thử accessibility ngoài các kiểm tra tràn ngang hiện có.
- Chính sách dữ liệu và công cụ hỗ trợ yêu cầu riêng tư phải phù hợp phạm vi phát hành thực tế. Bản điều khoản demo hiện tại không thay thế điều khoản bán dịch vụ thật.

## Lộ trình đề xuất

1. **Chốt một danh mục để bán trước:** chọn theo nhà cung cấp và tồn chỗ có thể xác nhận được; xác định quy tắc giá, nhóm tuổi, giờ, hủy và phát hành vé. Giữ nguyên giao diện mẫu nơi có thể.
2. **Hoàn thành một giao dịch thật từ đầu đến cuối:** dữ liệu chính xác → tồn chỗ/giữ chỗ → báo giá → thanh toán → nhà cung cấp xác nhận → email/vé → tra cứu/hủy/hoàn. Có bộ quản trị tối thiểu và kiểm tra lỗi/thử lại.
3. **Hoàn thiện trải nghiệm khách hàng:** tìm kiếm theo khả dụng, điểm gặp, đánh giá thật, bản đồ, Việt/Anh, đồng bộ tài khoản, nội dung SEO và sản phẩm liên quan.
4. **Mở rộng:** self-service nhà cung cấp, đối soát nâng cao, khuyến mãi/gift card, affiliate, đặt trước trả sau và ứng dụng khi đã có nhu cầu.

Không cần đổi framework hoặc viết lại giao diện để bắt đầu. Cách an toàn là giữ frontend hiện tại, thêm lớp gọi API rõ ràng và chuyển dần từng luồng từ dữ liệu demo sang dữ liệu server, bắt đầu bằng một loại dịch vụ.
