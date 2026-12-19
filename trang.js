/* Phần xử lý của trang – KHÔNG cần sửa file này.
   Mọi link và nội dung được lấy từ cau-hinh.js */
(function () {
  "use strict";
  var C = window.CAU_HINH || {};

  function coGiaTri(v) { return typeof v === "string" && v.trim() !== ""; }

  function ganLink(a, url) {
    a.href = url;
    if (/^https?:\/\//i.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  }

  function tatLink(a) {
    a.classList.add("sap-co");
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
  }

  // 1. Các thẻ / nút có data-link: gắn link, hoặc hiện "Sắp cập nhật"
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = C[a.getAttribute("data-link")];
    if (coGiaTri(url)) { ganLink(a, url.trim()); return; }
    tatLink(a);
    var nhan = document.createElement("span");
    nhan.className = "nhan-sap-co";
    nhan.textContent = "Sắp cập nhật";
    var dich = a.querySelector("strong");
    if (dich) { dich.appendChild(nhan); }
    else { a.textContent = a.textContent + " – sắp cập nhật"; }
  });

  // 2. "Xem tất cả"
  var xem = document.getElementById("xem-tat-ca");
  if (coGiaTri(C.xemTatCa)) { ganLink(xem, C.xemTatCa.trim()); } else { xem.hidden = true; }

  // 3. Video mới – ảnh bìa tự lấy từ YouTube
  function layIdYoutube(url) {
    var m = String(url).match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  var v = C.videoMoi || {};
  var coVideo = coGiaTri(v.ten) && coGiaTri(v.link);
  if (coVideo) {
    document.getElementById("ten-video").textContent = v.ten.trim();
    ganLink(document.getElementById("link-video"), v.link.trim());
    ganLink(document.getElementById("anh-video"), v.link.trim());
    var img = document.getElementById("anh-video-img");
    var id = layIdYoutube(v.link);
    if (id) {
      img.onerror = function () { img.remove(); };
      img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
      img.alt = "Ảnh bìa video: " + v.ten.trim();
    } else { img.remove(); }
  } else {
    document.getElementById("the-video").hidden = true;
  }

  // 4. Sách nói mới
  var s = C.sachNoiMoi || {};
  var coSach = coGiaTri(s.ten) && coGiaTri(s.link);
  if (coSach) {
    document.getElementById("ten-sach-noi").textContent = s.ten.trim();
    var tl = coGiaTri(s.thoiLuong) ? s.thoiLuong.trim() + " · " : "";
    document.getElementById("thoi-luong").textContent = tl + "Bài giảng đã biên tập";
    ganLink(document.getElementById("link-sach-noi"), s.link.trim());
  } else {
    document.getElementById("the-sach-noi").hidden = true;
  }

  // Chưa có bài nào thì ẩn cả mục "Mới cập nhật"
  if (!coVideo && !coSach) {
    document.getElementById("moi-cap-nhat").hidden = true;
    document.body.classList.add("khong-co-bai-moi");
  }
})();
