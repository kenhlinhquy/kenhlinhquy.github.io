/* =====================================================================
   FILE CẤU HÌNH – TRANG KẾT NỐI LINH QUY PHÁP ẤN (kenhlinhquy.com)
   ---------------------------------------------------------------------
   Đây là file DUY NHẤT cần sửa khi:
     - Có link mới (fanpage, YouTube, sách nói…)
     - Cập nhật "Video bài giảng" hoặc "Sách nói" mới hằng tuần

   Cách sửa: chỉ thay phần chữ NẰM GIỮA HAI DẤU NGOẶC KÉP "..."
   Không xoá dấu ngoặc kép, dấu phẩy, dấu hai chấm.
   Để trống "" = chưa có → nút tự hiện "Sắp cập nhật" và không bấm được.
   ===================================================================== */

var CAU_HINH = {

  /* ---------- CÁC KÊNH (thẻ bấm chính) ---------- */

  // Link danh sách sách nói (playlist YouTube, Google Drive, SoundCloud…)
  sachNoi: "https://www.youtube.com/@KinhNikayagianggiai-Audi-lr1go",

  // Link kênh YouTube mới: Linh Quy Pháp Ấn
  youtube: "https://www.youtube.com/@LinhQuyPh%C3%A1p%E1%BA%A4n-l7q",

  // Link fanpage Facebook, ví dụ: "https://www.facebook.com/tenfanpage"
  fanpage: "",

  // Trang thư viện Linh Quy
  thuVien: "https://thuvienlinhquy.com",

  // Link thư mục bài giảng văn bản (Word/PDF), ví dụ Google Drive
  baiGiangVanBan: "",

  // Link tham gia cộng đồng Zalo "Đạo Tràng NIKAYA" (đã điền sẵn)
  zaloCongDong: "https://zaloapp.com/qr/g/jecfrc646?src=qr",


  /* ---------- MỚI CẬP NHẬT (sửa hằng tuần) ---------- */

  // Link "Xem tất cả" cạnh tiêu đề Mới cập nhật (để trống thì ẩn)
  xemTatCa: "",

  videoMoi: {
    ten:  "",   // Tên video, ví dụ: "Tinh Hoa NIKAYA – Tu Trong Sinh Hoạt"
    link: "",   // Link video YouTube (ảnh bìa sẽ tự lấy từ YouTube)
  },

  sachNoiMoi: {
    ten:       "",   // Tên bài sách nói
    thoiLuong: "",   // Ví dụ: "45 phút"
    link:      "",   // Link nghe
  },

};
