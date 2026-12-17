const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

let sec = 10788;
const tEl = document.getElementById('timer');
setInterval(() => {
  sec = sec <= 0 ? 10800 : sec - 1;
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  tEl.textContent = `Shield: ${h}:${m}:${s}`;
}, 1000);

const disc = document.getElementById('disc');
new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      disc.style.transform = 'rotate(712deg)';
    }
  });
}, { threshold: 0.4 }).observe(disc);
