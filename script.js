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

// 5. High-Speed Roller Coaster Finale: Glitch -> Snap Climb -> 320ms Breath-Hold -> 380vh Freefall Slam
let finaleStarted = false;
const finaleStage = document.getElementById('finaleStage');
const glitchLogo = document.getElementById('glitchLogo');
const comingSoonStage = document.getElementById('comingSoonStage');

function animateScroll(targetY, duration, easingFn, onComplete) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  let startTime = null;

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * easingFn(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    } else if (onComplete) {
      onComplete();
    }
  }
  requestAnimationFrame(step);
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Breathtaking freefall curve: tips over the edge, then accelerates furiously into the slam
const freefallCurve = (t) => {
  return t < 0.78
    ? 1.55 * Math.pow(t, 3.6)
    : 1 - Math.pow(1 - t, 2.2) * 0.25;
};

function runRollerCoasterFinale() {
  if (finaleStarted || !finaleStage || !glitchLogo || !comingSoonStage) return;
  finaleStarted = true;

  const stageTop = finaleStage.getBoundingClientRect().top + window.scrollY;
  animateScroll(stageTop, 320, easeOutCubic, () => {
    // 1. Sharp RGB glitch burst
    glitchLogo.classList.add('glitch-active');

    setTimeout(() => {
      glitchLogo.src = 'IMG_1167.jpeg';
    }, 240);

    // 2. Fast crest climb (-110px upward pull)
    setTimeout(() => {
      glitchLogo.classList.remove('glitch-active');
      glitchLogo.classList.add('coaster-crest');
      animateScroll(window.scrollY - 110, 750, easeOutCubic);
    }, 620);

    // 3. Razor-sharp 320ms breath-hold at the peak, then 950ms 380vh freefall slam!
    setTimeout(() => {
      const landingY = comingSoonStage.getBoundingClientRect().top + window.scrollY;
      animateScroll(landingY, 950, freefallCurve, () => {
        comingSoonStage.classList.add('landed');
      });
    }, 1700);
  });
}

if (finaleStage) {
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runRollerCoasterFinale();
      }
    });
  }, { threshold: 0.35 }).observe(finaleStage);
}
