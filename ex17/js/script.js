var form = document.getElementById("form-dk");

var quyTacEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, oTB, hopLe, thongBaoLoi) {
  oTB.className = "thong-bao";
  oTB.textContent = "";
  input.classList.remove("loi", "ok");

  if (hopLe) {
    input.classList.add("ok");
    oTB.classList.add("tb-ok");
    oTB.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("loi");
    oTB.classList.add("tb-loi");
    oTB.textContent = "✗ " + thongBaoLoi;
  }
  return hopLe;
}

function kiemTraHoTen() {
  var input = document.getElementById("in-hoten");
  var giaTri = input.value.trim();
  return datTrangThai(
    input,
    document.getElementById("tb-hoten"),
    giaTri.length >= 2,
    "Họ tên phải có ít nhất 2 ký tự"
  );
}

function kiemTraEmail() {
  var input = document.getElementById("in-email");
  return datTrangThai(
    input,
    document.getElementById("tb-email"),
    quyTacEmail.test(input.value.trim()),
    "Email không đúng định dạng"
  );
}

function kiemTraMatKhau() {
  var input = document.getElementById("in-mk");
  return datTrangThai(
    input,
    document.getElementById("tb-mk"),
    input.value.length >= 6,
    "Mật khẩu phải có ít nhất 6 ký tự"
  );
}

function kiemTraNhapLai() {
  var input = document.getElementById("in-lai");
  return datTrangThai(
    input,
    document.getElementById("tb-lai"),
    input.value !== "" && input.value === document.getElementById("in-mk").value,
    "Mật khẩu nhập lại không khớp"
  );
}

var danhSachKiemTra = [
  ["in-hoten", kiemTraHoTen],
  ["in-email", kiemTraEmail],
  ["in-mk", kiemTraMatKhau],
  ["in-lai", kiemTraNhapLai]
];

// Kiểm tra ngay khi người dùng gõ (event input)
danhSachKiemTra.forEach(function (cap) {
  document.getElementById(cap[0]).addEventListener("input", cap[1]);
});

// Kiểm tra toàn bộ khi gửi form
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var tatCaHopLe = true;
  danhSachKiemTra.forEach(function (cap) {
    if (!cap[1]()) tatCaHopLe = false;
  });

  if (tatCaHopLe) {
    alert("Đăng ký thành công! ✓");
    form.reset();
    document.querySelectorAll("input").forEach(function (i) {
      i.classList.remove("ok", "loi");
    });
    document.querySelectorAll(".thong-bao").forEach(function (tb) {
      tb.textContent = "";
      tb.className = "thong-bao";
    });
  }
});
