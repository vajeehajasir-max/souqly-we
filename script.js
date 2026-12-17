// 1. Apple-style scroll reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

// 2. Smooth navbar anchor scrolling
document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 3. Live 3-Hour Shield countdown
let sec = 10788;
const tEl = document.getElementById('timer');
if (tEl) {
  setInterval(() => {
    sec = sec <= 0 ? 10800 : sec - 1;
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    tEl.textContent = `Shield: ${h}:${m}:${s}`;
  }, 1000);
}

// 4. Saturday wheel spin on scroll
const disc = document.getElementById('disc');
if (disc) {
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        disc.style.transform = 'rotate(712deg)';
      }
    });
  }, { threshold: 0.35 }).observe(disc);
}

// 5. Automatic Post-Credits Glitch -> Fluid -> Anticipation -> Dramatic Launch
let finaleStarted = false;
const finaleStage = document.getElementById('finaleStage');
const glitchLogo = document.getElementById('glitchLogo');
const comingSoonStage = document.getElementById('comingSoonStage');

function dramaticScrollTo(targetEl, duration = 1150) {
  const startY = window.scrollY;
  const targetY = targetEl.getBoundingClientRect().top + window.scrollY;
  const distance = targetY - startY;
  let startTime = null;

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    window.scrollTo(0, startY + distance * ease);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      comingSoonStage.classList.add('landed');
    }
  }
  requestAnimationFrame(step);
}

function runFinaleSequence() {
  if (finaleStarted || !finaleStage || !glitchLogo || !comingSoonStage) return;
  finaleStarted = true;

  setTimeout(() => {
    glitchLogo.classList.add('glitch-active');

    setTimeout(() => {
      glitchLogo.src = 'IMG_1167.jpeg';
    }, 300);

    setTimeout(() => {
      glitchLogo.classList.remove('glitch-active');
      glitchLogo.classList.add('anticipation-pull');
    }, 850);

    setTimeout(() => {
      dramaticScrollTo(comingSoonStage, 1150);
    }, 1450);
  }, 400);
}

if (finaleStage) {
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runFinaleSequence();
      }
    });
  }, { threshold: 0.25 }).observe(finaleStage);
}
