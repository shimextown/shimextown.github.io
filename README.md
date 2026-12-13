# Thị trấn 3D – đội AI Marketing Shimex

Thị trấn 3D giới thiệu đội AI marketing của Shimex, dựng bằng [Three.js](https://threejs.org/) (0.170, tải từ CDN jsdelivr). Gồm tháp trung tâm, 4 tòa văn phòng và 11 nhân vật (jenny, nari, soo, min, hana, joon, yuri, woo, bora, sena, dami) làm việc, chuyền "gói việc" cho nhau.

## Xem trang
Trang đã đưa lên GitHub Pages thì mở thẳng link của Pages. Xem trên máy thì phải chạy qua server cục bộ (mở file trực tiếp sẽ không tải được logo và mô hình), ví dụ:

```bash
ruby -run -e httpd . -p 8123 --bind-address=127.0.0.1
```

rồi mở http://localhost:8123/index.html

## Cấu trúc
- `index.html`: toàn bộ thị trấn.
- `cau-hinh.js`: câu thoại, tên việc, thứ tự chuyền việc của các bé (sửa xong chỉ cần tải lại trang).
- `anh_mau/`: logo Shimex và ảnh mẫu bố cục.
- `linh_vat/`: ảnh PNG nền trong suốt của 11 nhân vật.
- `mo_hinh/`: mô hình 3D giấy phép CC0.
- `NGUON.md`: nguồn mô hình và danh sách file đã dùng.

## Nguồn mô hình 3D
Tất cả mô hình thuộc phạm vi công cộng (CC0).

| Bộ | Tác giả | Giấy phép | Nguồn |
|---|---|---|---|
| KayKit City Builder Bits | Kay Lousberg | CC0 (theo trang tải) | https://kaylousberg.itch.io/city-builder-bits |
| KayKit Furniture Bits | Kay Lousberg | CC0 (theo trang tải) | https://kaylousberg.itch.io/furniture-bits |
| City Kit Commercial 2.1 | Kenney | CC0 (theo `License.txt`) | https://kenney.nl |
| Furniture Kit 2.0 | Kenney | CC0 (theo `License.txt`) | https://kenney.nl |

Chi tiết từng file đã dùng xem trong [NGUON.md](NGUON.md).

## Logo và hình nhân vật
Logo Shimex và các nhân vật là tài sản của Shimex, không thuộc giấy phép CC0 nói trên.
