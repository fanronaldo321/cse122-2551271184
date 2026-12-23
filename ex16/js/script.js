var form = document.getElementById("form-them");
var oNhap = document.getElementById("in-viec");
var oDanhSach = document.getElementById("danh-sach");
var oDem = document.getElementById("dem-viec");

function demLai() {
  var chuaXong = oDanhSach.querySelectorAll("li:not(.done)").length;
  oDem.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

function themViec(ten) {
  var li = document.createElement("li");

  var oKiem = document.createElement("span");
  oKiem.className = "o-kiem";

  var tenViec = document.createElement("span");
  tenViec.className = "ten-viec";
  tenViec.textContent = ten;

  var nutXoa = document.createElement("button");
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xóa";

  // Đánh dấu hoàn thành: click ô kiểm hoặc tên việc
  function doiTrangThai() {
    li.classList.toggle("done");
    demLai();
  }
  oKiem.addEventListener("click", doiTrangThai);
  tenViec.addEventListener("click", doiTrangThai);

  nutXoa.addEventListener("click", function () {
    li.remove();
    demLai();
  });

  li.appendChild(oKiem);
  li.appendChild(tenViec);
  li.appendChild(nutXoa);
  oDanhSach.appendChild(li);
  demLai();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var ten = oNhap.value.trim();
  if (ten === "") return;
  themViec(ten);
  oNhap.value = "";
  oNhap.focus();
});
