# Hướng dẫn – Trang kết nối Linh Quy Pháp Ấn

## Các file trong thư mục

| File | Dùng để | Có cần sửa? |
|---|---|---|
| `cau-hinh.js` | **Toàn bộ link và bài mới** | ✅ Sửa file này |
| `index.html` | Khung trang | Không |
| `style.css` | Màu sắc, bố cục | Không |
| `trang.js` | Xử lý tự động (gắn link, lấy ảnh bìa YouTube) | Không |
| `images/` | Logo, ảnh bìa, mã QR Zalo, biểu tượng | Không |
| `CNAME` | Tên miền `kenhlinhquy.com` cho GitHub | Không – đừng xoá |

---

## 1. Điền link (làm 1 lần)

Mở `cau-hinh.js` và điền link vào giữa hai dấu ngoặc kép `"..."`:

```js
youtube: "https://www.youtube.com/@tenkenh",
fanpage: "https://www.facebook.com/tenfanpage",
```

- Ô nào để trống `""` thì thẻ đó hiện **"Sắp cập nhật"** và không bấm được.
- Link Thư viện Linh Quy và link cộng đồng Zalo **đã điền sẵn**.
- **Không xoá** dấu ngoặc kép, dấu phẩy, dấu hai chấm.

## 2. Cập nhật bài mới (hằng tuần)

Cũng trong `cau-hinh.js`, sửa phần `videoMoi` và `sachNoiMoi`:

```js
videoMoi: {
  ten:  "Tinh Hoa NIKAYA – Tu Trong Sinh Hoạt",
  link: "https://www.youtube.com/watch?v=xxxxxxxxxxx",
},
```

- **Ảnh bìa video tự lấy từ YouTube**, không cần tải ảnh.
- Chưa có bài nào thì mục "Mới cập nhật" tự ẩn.
- `xemTatCa`: link cho chữ "Xem tất cả" (để trống thì ẩn).

## 3. Mã QR Zalo

`images/qr-zalo.png` là mã QR **tham gia cộng đồng Zalo Đạo Tràng NIKAYA**, đã vẽ lại dạng ô vuông chuẩn để dễ quét. Nếu nhóm Zalo đổi link, nhờ Claude tạo lại mã mới và thay file này.

**Đổi ảnh bìa:** ảnh bìa có 4 file `images/anh-bia-800` và `anh-bia-1191` (đuôi `.jpg` và `.webp`). Nếu có ảnh gốc chất lượng cao hơn, nhờ Claude xuất lại đủ 4 file cùng tên.

## 4. Đưa lên GitHub

1. Đăng nhập GitHub (tài khoản chung của đạo tràng, **bật bảo mật 2 lớp**).
2. Bấm **New repository**, đặt tên (ví dụ `kenhlinhquy`), chọn **Public**, rồi bấm **Create**.
3. Bấm **uploading an existing file**, kéo thả **toàn bộ** file và thư mục `images` vào, rồi bấm **Commit changes**.
4. Vào **Settings → Pages**: mục *Branch* chọn `main`, thư mục `/ (root)`, rồi bấm **Save**.
5. Vào **Settings → Pages → Custom domain**: gõ `kenhlinhquy.com` rồi bấm **Save**.
   Bộ code đã có sẵn file `CNAME` chứa tên miền này. **Không xoá file này.**
6. Làm DNS ở nhà đăng ký tên miền:
   - 4 bản ghi **A**, Host `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 bản ghi **CNAME**, Host `www`, trỏ về `tentaikhoan.github.io`
7. Sau vài giờ, quay lại **Settings → Pages** và tick **Enforce HTTPS**.

Ảnh xem trước khi chia sẻ link lên Zalo/Facebook đã được cài sẵn theo tên miền `kenhlinhquy.com`.

## 5. Sửa trên GitHub sau này

Mở `cau-hinh.js` trên GitHub, bấm biểu tượng ✏️ (Edit), sửa xong bấm **Commit changes**. Khoảng 1–2 phút sau trang tự cập nhật.
