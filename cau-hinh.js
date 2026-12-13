// =====================================================================
//  CẤU HÌNH HOẠT ĐỘNG CỦA THỊ TRẤN SHIMEX
//  Mở file này để sửa câu thoại, tên việc, thứ tự làm việc và tốc độ.
//  Sửa xong lưu lại rồi tải lại trang (Cmd+Shift+R) là thấy thay đổi.
//
//  Lưu ý khi sửa:
//  - Chữ phải nằm trong dấu nháy đơn '...'. Nếu câu có dấu nháy đơn thì dùng nháy kép "...".
//  - Mỗi mục trong danh sách cách nhau bằng dấu phẩy.
//  - Tên bé viết thường, trùng tên file ảnh trong thư mục linh_vat (jenny, nari, soo, ...).
//  - Thời gian tính bằng giây.
// =====================================================================

export default {

  // Tốc độ chung của cả thị trấn. 1 là bình thường, 2 là nhanh gấp đôi, 0.5 là chậm một nửa.
  tocDoChung: 1,

  // -------------------------------------------------------------------
  //  CHUỖI VIỆC: các bé làm lần lượt từ trên xuống dưới.
  //  Đổi thứ tự bằng cách đổi chỗ các khối { ... }.
  //   be          : tên bé làm việc này
  //   viec        : tên việc (hiện trên bảng góc trái, dạng "đang ...")
  //   thoiGianLam : làm bao nhiêu giây rồi mới chuyển gói việc đi
  //   cauKhiLam   : câu bé có thể nói trong lúc làm (chọn ngẫu nhiên)
  //   cauKhiGiao  : câu bé nói khi cầm gói việc đi giao cho bé kế tiếp
  // -------------------------------------------------------------------
  chuoiViec: [
    {
      be: 'soo', viec: 'nghiên cứu', thoiGianLam: 8,
      cauKhiLam: ['Từ khóa này đang hot nè!', 'Đối thủ vừa ra bài mới kìa!', 'Số liệu tháng này đẹp ghê!'],
      cauKhiGiao: 'Min ơi, số liệu đây nha!',
    },
    {
      be: 'min', viec: 'lên kế hoạch', thoiGianLam: 8,
      cauKhiLam: ['Tuần này ưu tiên gì trước nhỉ?', 'Kế hoạch phải rõ từng ngày!', 'Ngân sách vừa đủ luôn!'],
      cauKhiGiao: 'Hana ơi, kế hoạch tuần nè!',
    },
    {
      be: 'hana', viec: 'viết bài', thoiGianLam: 9,
      cauKhiLam: ['Bài này chuẩn SEO chưa?', 'Tiêu đề này hay không ta?', 'Thêm FAQ cho chắc nè!'],
      cauKhiGiao: 'Joon ơi, bài xong rồi nhé!',
    },
    {
      be: 'joon', viec: 'làm content', thoiGianLam: 8,
      cauKhiLam: ['Caption này phải thật bắt tai!', 'Hashtag nào hợp đây ta?', 'Lên lịch đăng tối nay nha!'],
      cauKhiGiao: 'Yuri ơi, làm hình giúp mình!',
    },
    {
      be: 'yuri', viec: 'thiết kế', thoiGianLam: 9,
      cauKhiLam: ['Màu hồng này xinh chưa?', 'Logo phải để đúng chỗ nha!', 'Thêm chút lấp lánh nè!'],
      cauKhiGiao: 'Woo ơi, hình đẹp rồi nè!',
    },
    {
      be: 'woo', viec: 'làm website', thoiGianLam: 9,
      cauKhiLam: ['Trang tải nhanh chưa ta?', 'Nút mua hàng to lên chút!', 'Điện thoại xem ổn rồi!'],
      cauKhiGiao: 'Sena ơi soát giúp mình!',
    },
    {
      be: 'sena', viec: 'kiểm duyệt', thoiGianLam: 8,
      cauKhiLam: ['Chỗ này sai chính tả nè!', 'Thông tin này có nguồn chưa?', 'Soát kỹ lần nữa cho chắc!'],
      cauKhiGiao: 'Dami ơi, soát xong rồi đó!',
    },
    {
      be: 'dami', viec: 'làm báo cáo', thoiGianLam: 8,
      cauKhiLam: ['Lượt xem tăng rồi nè!', 'Biểu đồ này đẹp ghê!', 'Thêm số liệu so sánh nha!'],
      cauKhiGiao: 'Báo cáo tuần xong rồi nè!',
    },
  ],

  // -------------------------------------------------------------------
  //  NGƯỜI DUYỆT CUỐI: gói việc cuối cùng được mang lên tháp cho bé này.
  //   thoiGianDuyet : duyệt bao nhiêu giây rồi vòng việc bắt đầu lại
  // -------------------------------------------------------------------
  nguoiDuyet: {
    be: 'jenny', viec: 'duyệt việc', thoiGianDuyet: 12,
    cauKhiNhan: 'Để chị xem nào!',
    cauKhiLam: ['Phần này ổn đó!', 'Sửa nhẹ chỗ này nha!'],
    cauKhiXong: 'Duyệt! Cả nhà giỏi lắm!',
  },

  // Khinh khí cầu bay ngang khi gói việc tới người duyệt
  khinhKhiCau: {
    chu: 'Chờ Jenny duyệt',
    thoiGianBay: 12,          // số giây để bay hết một lượt ngang màn hình
  },

  // -------------------------------------------------------------------
  //  TỐC ĐỘ DI CHUYỂN (đơn vị/giây; 1 đơn vị gần bằng 1 mét trong thị trấn)
  // -------------------------------------------------------------------
  tocDo: {
    mangViec: 6,     // lúc cầm gói việc trượt sang phòng bé kế tiếp
    quayVe: 9,       // lúc quay về phòng mình sau khi giao xong
    diNhacViec: 1.6, // lúc Nari đi vòng quanh tháp
  },

  // -------------------------------------------------------------------
  //  LÚC CHỜ: bé ngồi uống trà sữa hoặc vẫy tay, đổi qua lại ngẫu nhiên
  // -------------------------------------------------------------------
  lucCho: {
    doiHoatDongSau: [6, 12],  // đổi hoạt động sau khoảng từ 6 đến 12 giây
  },

  // -------------------------------------------------------------------
  //  BÉ KHÔNG NẰM TRONG CHUỖI VIỆC
  // -------------------------------------------------------------------
  // Bora thỉnh thoảng nói chuyện điện thoại với khách
  bora: {
    be: 'bora',
    cachNhau: [12, 25],   // nghỉ từ 12 đến 25 giây giữa hai cuộc gọi
    keoDai: 10,           // mỗi cuộc gọi kéo dài bao nhiêu giây
    cauThoai: ['A lô, em chào chị ạ!', 'Dạ bên em còn hàng nha chị!', 'Em gửi báo giá liền ạ!', 'Dạ chị chốt đơn nha!'],
  },
  // Nari thỉnh thoảng đi một vòng quanh tháp nhắc việc
  nari: {
    be: 'nari',
    cachNhau: [20, 40],   // nghỉ từ 20 đến 40 giây giữa hai lần đi
    cauThoai: ['Nhớ deadline thứ Sáu nha!', 'Cả nhà ơi, họp lúc 3 giờ nhé!', 'Ai chưa cập nhật tiến độ nè?', 'Uống nước đều nha mọi người!'],
  },

  // -------------------------------------------------------------------
  //  BONG BÓNG THOẠI: mỗi lúc chỉ một bé nói
  // -------------------------------------------------------------------
  thoai: {
    hienTrong: 3.5,        // bong bóng hiện bao nhiêu giây
    cachNhau: [3, 6],      // im lặng từ 3 đến 6 giây rồi mới có bé nói tiếp
    // Câu nói chung lúc đang chờ (uống trà sữa, vẫy tay)
    lucCho: ['Trà sữa trân châu đỉnh ghê!', 'Ai uống trà sữa không nè?', 'Hôm nay trời đẹp ghê!', 'Chờ việc tới thôi!', 'Cố lên cả nhà ơi!'],
  },

  // -------------------------------------------------------------------
  //  CAMERA TỰ BAY: khi không ai chạm chuột, camera tự bay chậm quanh thị trấn.
  //  Kéo, cuộn hoặc bấm chuột là dừng ngay. Nút "Tự bay" ở dưới màn hình để bật/tắt.
  // -------------------------------------------------------------------
  tuBay: {
    choSau: 8,         // không chạm chuột bao nhiêu giây thì bắt đầu bay
    giayMotVong: 120,  // bay hết một vòng quanh thị trấn mất bao nhiêu giây (số nhỏ = bay nhanh, tối thiểu 5)
  },

  // -------------------------------------------------------------------
  //  CHỮ HIỆN TRÊN ĐẦU VÀ TRÊN BẢNG GÓC TRÁI
  //  {viec} được thay bằng tên việc, {nguoiNhan} bằng tên bé nhận gói việc
  // -------------------------------------------------------------------
  nhanDangBan: 'đang bận việc',
  tieuDeBang: 'Bảng công việc',
  trangThai: {
    lam: 'đang {viec}',
    giao: 'mang việc sang {nguoiNhan}',
    quayVe: 'đang quay về phòng',
    traSua: 'ngồi uống trà sữa',
    vayTay: 'đang vẫy tay',
    dienThoai: 'nói chuyện điện thoại với khách',
    nhacViec: 'đi vòng quanh tháp nhắc việc',
  },
};
