// Dữ liệu 6 kỳ quan — nội dung các thẻ article được render động từ mảng này
var kyQuan = [
  {
    anh: "images/1-vinh-ha-long.jpg",
    ten: "1. Vịnh Hạ Long",
    moTa: "Vịnh Hạ Long (Quảng Ninh) sở hữu khoảng 2.000 hòn đảo lớn nhỏ mang hình thù độc đáo, hai lần được UNESCO công nhận là Di sản thiên nhiên thế giới."
  },
  {
    anh: "images/2-son-doong.jpg",
    ten: "2. Sơn Đoòng",
    moTa: "Hang Sơn Đoòng (Quảng Bình) là hang động tự nhiên lớn nhất thế giới, với trần hang cao tới 200m và hệ sinh thái riêng ngay trong lòng hang."
  },
  {
    anh: "images/3-thac-ban-gioc.jpg",
    ten: "3. Thác Bản Giốc",
    moTa: "Thác Bản Giốc (Cao Bằng) là thác nước biên giới đẹp nhất châu Á, dòng nước trắng đổ nhiều tầng giữa núi non xanh biếc."
  },
  {
    anh: "images/4-fansipan.jpg",
    ten: "4. Đỉnh Fansipan",
    moTa: "Fansipan (Lào Cai) cao 3.147m — 'Nóc nhà Đông Dương' — đỉnh núi cao nhất bán đảo Đông Dương nằm giữa biển mây Hoàng Liên Sơn."
  },
  {
    anh: "images/5-mekong.jpg",
    ten: "5. Sông Cửu Long",
    moTa: "Sông Cửu Long (Nam Bộ) là vựa lúa lớn nhất Việt Nam, mạng lưới sông ngòi chằng chịt bồi đắp phù sa và nuôi sống cả vùng đồng bằng."
  },
  {
    anh: "images/6-phong-nha.jpg",
    ten: "6. Phong Nha",
    moTa: "Vườn quốc gia Phong Nha – Kẻ Bàng (Quảng Bình) nổi tiếng với hệ thống hang động kỳ vĩ, được UNESCO công nhận là Di sản thiên nhiên thế giới."
  }
];

var danhSach = document.getElementById("danh-sach");

for (var i = 0; i < kyQuan.length; i++) {
  var bai = document.createElement("article");
  bai.className = "the";

  var h2 = document.createElement("h2");
  h2.textContent = kyQuan[i].ten;

  var p = document.createElement("p");
  p.textContent = kyQuan[i].moTa;

  var img = document.createElement("img");
  img.src = kyQuan[i].anh;
  img.alt = kyQuan[i].ten;

  bai.appendChild(img);
  bai.appendChild(h2);
  bai.appendChild(p);
  danhSach.appendChild(bai);
}
