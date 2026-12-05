// src/main.js — JavaScript chạy trong trình duyệt.
// Chặng W1 chỉ cần chứng minh "trang web chạy được". Chặng W2 sẽ đưa từ điển vào đây.

// Đoán loại thiết bị theo bề ngang màn hình (đơn vị px)
const beNgang = window.innerWidth
let loai = 'máy tính'
if (beNgang < 600) loai = 'điện thoại'
else if (beNgang < 1024) loai = 'máy tính bảng'

document.getElementById('thietBi').textContent =
  `Bạn đang xem trên ${loai} (bề ngang ${beNgang}px).`
