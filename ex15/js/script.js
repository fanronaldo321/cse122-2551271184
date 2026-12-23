var bieuThuc = "";
var oBieuThuc = document.getElementById("bieu-thuc");
var oKetQua = document.getElementById("ket-qua");

// Đổi ký hiệu hiển thị sang toán tử JavaScript rồi đánh giá An TOÀN
// bằng cách chỉ cho phép các ký tự số, toán tử và dấu ngoặc.
function danhGia(bieuThucJS) {
  var chuyenDoi = bieuThucJS
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");

  if (!/^[0-9+\-*/().% ]+$/.test(chuyenDoi)) {
    return null;
  }

  try {
    var ketQua = Function('"use strict"; return (' + chuyenDoi + ');')();
    if (typeof ketQua !== "number" || !isFinite(ketQua)) return null;
    return ketQua;
  } catch (e) {
    return null;
  }
}

function bam(nut) {
  if (nut === "C") {
    bieuThuc = "";
    oBieuThuc.innerHTML = "&nbsp;";
    oKetQua.textContent = "0";
    return;
  }

  if (nut === "=") {
    var giaTri = danhGia(bieuThuc);
    if (giaTri !== null) {
      oBieuThuc.textContent = bieuThuc + " =";
      oKetQua.textContent = giaTri;
      bieuThuc = String(giaTri);
    } else {
      oKetQua.textContent = "Lỗi";
    }
    return;
  }

  bieuThuc += nut;
  oBieuThuc.textContent = bieuThuc;

  var tam = danhGia(bieuThuc);
  if (tam !== null) oKetQua.textContent = tam;
}

document.querySelectorAll(".ban-phim button").forEach(function (nut) {
  nut.addEventListener("click", function () {
    bam(nut.dataset.key);
  });
});

// Hỗ trợ bàn phím vật lý
document.addEventListener("keydown", function (e) {
  if (/^[0-9.]$/.test(e.key)) bam(e.key);
  else if (e.key === "+") bam("+");
  else if (e.key === "-") bam("−");
  else if (e.key === "*") bam("×");
  else if (e.key === "/") { e.preventDefault(); bam("÷"); }
  else if (e.key === "(" || e.key === ")" || e.key === "%") bam(e.key);
  else if (e.key === "Enter" || e.key === "=") bam("=");
  else if (e.key === "Backspace" || e.key.toLowerCase() === "c") bam("C");
});
