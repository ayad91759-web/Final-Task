document.getElementById("welcomeBtn").addEventListener("click", function () {
  document.getElementById("welcomeMsg").textContent =
    "أهلاً وسهلاً بك في صفحتي البحثية 🌸 نتمنى لك قراءة ممتعة!";
});

document.getElementById("toggleBtn").addEventListener("click", function () {
  var box = document.getElementById("conclusion");
  box.style.display = (box.style.display === "none") ? "block" : "none";
});

var colors = ["#f0f4f8", "#fef3c7", "#dcfce7", "#fce7f3", "#e0e7ff"];
var i = 0;
document.getElementById("colorBtn").addEventListener("click", function () {
  i = (i + 1) % colors.length;
  document.body.style.background = colors[i];
});
