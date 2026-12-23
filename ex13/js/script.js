// Đồng hồ LED: mỗi chữ số là 1 ảnh images/0X.gif
function datSo(id, so) {
  var chuc = Math.floor(so / 10);
  var donvi = so % 10;
  document.getElementById(id + "-chuc").src = "images/0" + chuc + ".gif";
  document.getElementById(id + "-dv").src = "images/0" + donvi + ".gif";
}

function capNhat() {
  var baygio = new Date();
  datSo("g", baygio.getHours());
  datSo("p", baygio.getMinutes());
  datSo("ggy", baygio.getSeconds());

  var gio = baygio.getHours();
  var loi = "Chào buổi tối!";
  if (gio < 12) {
    loi = "Chào buổi sáng!";
  } else if (gio < 18) {
    loi = "Chào buổi chiều!";
  }
  document.getElementById("loi-chao").textContent = loi;
}

// Dấu hai chấm nhấp nháy: ẩn/hiện mỗi 500ms
var dangHien = true;
function nhapNhay() {
  dangHien = !dangHien;
  var hien = dangHien ? "visible" : "hidden";
  document.getElementById("hc1").style.visibility = hien;
  document.getElementById("hc2").style.visibility = hien;
}

capNhat();
setInterval(capNhat, 1000);
setInterval(nhapNhay, 500);
