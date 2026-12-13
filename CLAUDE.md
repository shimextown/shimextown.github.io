# Thị trấn 3D – đội AI Marketing Shimex

Dự án dựng một thị trấn 3D cho đội AI marketing Shimex, làm bằng Three.js trong `index.html`.

## Tài nguyên
- `anh_mau/thi-tran-mau.png`: ảnh mẫu, dùng để theo bố cục và màu sắc.
- `anh_mau/logo-shimex.png`: logo thật của Shimex, không vẽ lại logo.
- `linh_vat/`: 11 nhân vật. Tên file trùng tên nhân vật: jenny, nari, soo, min, hana, joon, yuri, woo, bora, sena, dami (`<ten>.png`).
- `mo_hinh/`: mô hình 3D giấy phép CC0 (kaykit-city, kaykit-furniture, kenney-city-commercial, kenney-furniture). Nguồn của từng bộ ghi trong `NGUON.md`.

## Cách chạy xem
Phải mở qua server cục bộ, mở file trực tiếp thì logo không tải được. Trên máy không có python3/node, dùng Ruby có sẵn, chạy trong Terminal tại thư mục dự án:
`ruby -run -e httpd . -p 8123 --bind-address=127.0.0.1` rồi mở http://localhost:8123/index.html
(Server do app tự khởi chạy không đọc được thư mục Desktop vì quyền riêng tư của macOS.)

## Hạ tầng / Triển khai
- Repo: https://github.com/shimextown/shimextown.github.io (public, nhánh `main`), thuộc organization shimextown.
- Trang đang chạy (GitHub Pages): https://shimextown.github.io/
- Chủ dự án tự commit và push bằng GitHub Desktop (Commit to main → Push origin). Claude không tự commit/push.
- Máy này không có công cụ git dòng lệnh (chưa cài Xcode Command Line Tools), nên `git remote -v` không chạy được; đọc `.git/config` để xem remote.
- Ghi chú 2026-12-13: `.git/config` trong thư mục này vẫn trỏ `origin` về `https://github.com/rosie191/shimex-marketing.git`, chưa phải repo shimextown ở trên.

## Quy ước
- Cuối mỗi buổi làm việc, cập nhật mục "Tiến độ" bên dưới: đã xong bước nào, còn việc gì.
- Khi dùng mô hình nào trong thị trấn, ghi thêm vào bảng "Mô hình đã dùng" trong `NGUON.md`: tên file, thuộc bộ nào.
- Sửa xong không tự mở trang trong trình duyệt để chụp ảnh kiểm tra; gửi link để chủ dự án tự xem.

## Tiến độ
### 2026-12-13
Đã xong:
- Chuẩn bị đưa lên GitHub Pages: đã kiểm tra đường dẫn (tương đối, đúng chữ hoa thường), tạo `.gitignore` và `README.md`.
- Bước 9 – chỉnh giao diện, camera, tối ưu:
  - Bảng công việc thu nhỏ khoảng 70%, có nút "Ẩn bảng/Hiện bảng" ở góc bảng (mặc định hiện).
  - Bong bóng thoại đặt thấp hơn, căn giữa trên đầu bé, chạm mép màn hình thì tự dịch vào trong (hàm `keepBubbleOnScreen`).
  - Nhãn "đang bận việc" to gấp 1,5 lần.
  - Camera tự bay quanh thị trấn sau 8 giây không chạm chuột; kéo, cuộn hoặc bấm là dừng ngay. Nút "Tự bay: Bật/Tắt" cạnh dòng hướng dẫn. Thời gian chờ và số giây mỗi vòng sửa ở mục `tuBay` trong `cau-hinh.js`.
  - Tối ưu: giới hạn khoảng 30 khung hình/giây, dừng vẽ khi tab ẩn, bóng đổ 1024 (trước 2048), pixel ratio tối đa 1,5.
  - Chưa kiểm tra bằng mắt trong trình duyệt; chủ dự án tự xem ở localhost:8123.

### 2026-12-12 (buổi tối)
Đã xong:
- Tạo CLAUDE.md.
- Đã có `anh_mau/logo-shimex.png`.
- Đổi tên thư mục `mo-hinh` → `mo_hinh`, `nhan_vat` → `linh_vat`.
- Tạo `NGUON.md` ghi nguồn 4 bộ mô hình, đã có link tải đủ cả 4 bộ.
- Bước 3 – tách nền nhân vật: 11 ảnh trong `linh_vat/` đã là PNG nền trong suốt (RGBA 1254×1254, 4 góc alpha = 0). Bản gốc có nền để ở `linh_vat_goc/`, nhưng thư mục này hiện chưa có trong dự án.
- Bước 4 – bản đầu tiên của `index.html` (Three.js 0.170 tải từ CDN jsdelivr, nhà là khối đơn giản):
  - Tháp kính tròn 4 tầng trên bục nhiều bậc, cửa vòm, nóc có cụm tháp nhọn hồng và cờ trắng.
  - Biển bầu dục viền vàng gắn logo thật. Logo là chữ trắng nền trong suốt nên mặt biển để màu hồng đậm.
  - 4 tòa văn phòng bo tròn trên bục viền vàng có đèn, mỗi tòa có biển tên tổ.
  - Dải kính cầu vồng xoắn quanh tháp và nối sang từng tòa.
  - Trời hồng đào → xanh nhạt, biển mây, khinh khí cầu, cây hoa anh đào.
  - Xoay và thu phóng camera bằng chuột.
- Sửa sau bước 4:
  - Trời hồng đào rất nhạt ở trên, xanh rất nhạt ở dưới. Đã sửa lỗi màu shader làm trời ngả cam san hô.
  - Tường 4 tòa giờ là kính trong ánh màu tòa, chỉ còn 4 trụ mảnh ở góc.
  - Biển tên đặt ngay trên nóc, nửa trước mái, nên không đè nhau ở góc nhìn mặc định.
- Bước 5 – làm đầy bằng mô hình trong `mo_hinh` (danh sách file ở `NGUON.md`):
  - Tải theo đợt 4 file một lần, có dòng báo tiến độ tải.
  - Mỗi tầng văn phòng có 2 chỗ làm việc (bàn, ghế, màn hình, bàn phím), kệ sách, kệ trang trí, đèn đứng và chậu cây.
  - Tầng trên cùng tòa Tổ thực thi là phòng họp.
  - Tháp: lõi thu nhỏ còn bán kính 1.3, mỗi tầng có chỗ làm việc xếp vòng tròn, chừa khoảng trước cửa vòm.
  - Ngoài trời: đèn đường, ghế đá, bụi cây (kaykit-city) quanh quảng trường và các bục.
  - kaykit-city không có mô hình cây, nên cây xanh vẫn là cây hoa anh đào tự dựng.
- Sửa sau bước 5:
  - Tháp chỉ còn 6 trụ mảnh, chừa mặt trước có cửa vòm.
  - Biển tên các tổ vẽ sau dải kính cầu vồng nên không bị che.
- Bước 7 – đưa 11 nhân vật vào:
  - Mỗi bé là ảnh từ `linh_vat`, đã tự cắt bỏ phần trong suốt thừa, luôn quay mặt về người xem.
  - Có bóng mờ dưới chân, nhún nhảy nhẹ, nhãn tên tròn trên đầu.
  - Vị trí:
    - Tháp: jenny ở sảnh tầng trệt, cạnh bàn mới thêm sau cửa vòm. Cửa vòm đổi sang kính trong để nhìn thấy jenny. nari ở tầng trên cùng.
    - Tòa tím: soo, min. Tòa mint: hana, joon, yuri, woo (phòng họp). Tòa cam đào: bora. Tòa xanh dương: sena, dami.
  - Muốn đổi chỗ thì sửa mảng `CAST` trong `index.html`.
- Chỉnh kích thước nhân vật:
  - Bé cao 1,65 (trước là 1,26), jenny cao 2,0. Hằng số `CHAR_H`, `JENNY_H` trong `index.html`.
  - Không phóng gấp đôi hẳn được: trần mỗi tầng văn phòng chỉ cao 2,26 mà nhãn tên cần thêm ~0,5 phía trên đầu. Muốn to hơn thì phải nâng chiều cao tầng `OFFICE_FH`.
  - Nhãn tên to gấp hơn 2 lần (1,9 × 0,63), chữ đậm. Nhãn tắt kiểm tra độ sâu nên luôn hiện, không bị mép sàn tầng trên che.
- Hoạt động của các bé (cấu hình ở `cau-hinh.js`, có chú thích tiếng Việt):
  - Chuỗi việc soo → min → hana → joon → yuri → woo → sena → dami → jenny duyệt, rồi lặp lại.
  - Bé xong việc cầm gói việc (hộp quà hồng) trượt theo dải kính cầu vồng qua tháp sang phòng bé kế tiếp. Cùng tòa thì đi lên/xuống bên trong. Giao xong quay về phòng.
  - Đang làm: nhãn cam "đang bận việc". Lúc chờ: uống trà sữa (🧋, người thấp xuống như ngồi) hoặc vẫy tay (👋), đổi ngẫu nhiên.
  - Gói việc tới jenny: khinh khí cầu mang chữ "Chờ Jenny duyệt" bay ngang.
  - Bora gọi điện cho khách (📱), Nari đi vòng tầng trên cùng của tháp nhắc việc.
  - Bong bóng thoại: mỗi lúc một bé. Bảng công việc ở góc trái.
  - `cau-hinh.js` được tải kèm `?v=` nên sửa xong chỉ cần tải lại trang. File có lỗi cú pháp thì trang báo "Lỗi trong cau-hinh.js" ở trên cùng.

Còn việc:
- Nhân vật chưa to gấp đôi như mong muốn (hiện 1,65, jenny 2,0) vì trần tầng văn phòng thấp. Muốn to hơn cần quyết định nâng chiều cao tầng `OFFICE_FH` (đổi dáng 4 tòa).
- Chưa có mô hình cây thật: kaykit-city không có, cây vẫn là cây tự dựng. Cần tìm thêm mô hình CC0 nếu muốn thay.
- Hai bộ KayKit không có file license đi kèm, căn cứ CC0 chỉ là trang tải. Nên lưu lại bản chụp trang tải hoặc license.
- Thư mục `linh_vat_goc/` (bản gốc có nền) chưa nằm trong dự án.
- Mới chạy thử chuỗi việc với thứ tự hiện tại; chưa thử đổi thứ tự hay thêm bé khác vào `cau-hinh.js`.
- Chưa có việc nào khác được giao.
