const welcomeButton = document.getElementById('welcomeBtn');
const welcomeMessage = document.getElementById('welcomeMessage');
const themeButton = document.getElementById('themeBtn');

welcomeButton.addEventListener('click', function () {
  welcomeMessage.textContent = 'أهلاً وسهلاً بك! نتمنى لك زيارة ممتعة ومفيدة 🌿';
});

themeButton.addEventListener('click', function () {
  document.body.classList.toggle('warm-theme');

  if (document.body.classList.contains('warm-theme')) {
    themeButton.textContent = 'إعادة اللون الأصلي';
  } else {
    themeButton.textContent = 'تغيير لون الخلفية';
  }
});
