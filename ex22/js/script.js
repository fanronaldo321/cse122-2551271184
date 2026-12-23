var gat = document.getElementById("cong-gat");
var trangThai = document.getElementById("trang-thai");

gat.addEventListener("click", function () {
  document.body.classList.toggle("toi");

  if (document.body.classList.contains("toi")) {
    trangThai.textContent = "Đang ở chế độ Tối 🌙";
  } else {
    trangThai.textContent = "Đang ở chế độ Sáng ☀️";
  }
});
