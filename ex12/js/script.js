var form = document.getElementById("form-lich");
var oNgay = document.getElementById("o-ngay");
var oThang = document.getElementById("o-thang");
var oNam = document.getElementById("o-nam");
var oThu = document.getElementById("o-thu");
var loiChao = document.getElementById("loi-chao");

function inLoiChao() {
  var gio = new Date().getHours();
  var loi = "Chào buổi tối!";
  if (gio < 12) {
    loi = "Chào buổi sáng!";
  } else if (gio < 18) {
    loi = "Chào buổi chiều!";
  }
  loiChao.textContent = loi;
}

function inLich(ngay, thang, nam) {
  var ngaySo = parseInt(ngay, 10);
  var thangSo = parseInt(thang, 10);
  var namSo = parseInt(nam, 10);
  var d = new Date(namSo, thangSo - 1, ngaySo);

  oNgay.textContent = ngaySo;
  oThang.textContent = "Tháng " + thangSo;
  oNam.textContent = namSo;

  var thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(d);
  oThu.textContent = thu.charAt(0).toUpperCase() + thu.slice(1);

  inLoiChao();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  inLich(
    document.getElementById("in-ngay").value,
    document.getElementById("in-thang").value,
    document.getElementById("in-nam").value
  );
});

inLich(
  document.getElementById("in-ngay").value,
  document.getElementById("in-thang").value,
  document.getElementById("in-nam").value
);
