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

// 5. Roller Coaster Finale: Glitch -> Slow Climb -> Hanging Crest -> 300vh Freefall -> G-Force Slam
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

// Slow climb easing (decelerates right at the top edge)
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// True roller coaster gravity curve (accelerates hard into freefall, then catches at bottom)
const coasterDropEase = (t) => {
  return t < 0.65
    ? 2.2 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

function runRollerCoasterFinale() {
  if (finaleStarted || !finaleStage || !glitchLogo || !comingSoonStage) return;
  finaleStarted = true;

  // Phase 1: Center the stage and trigger the RGB glitch
  const stageTop = finaleStage.getBoundingClientRect().top + window.scrollY;
  animateScroll(stageTop, 450, easeOutCubic, () => {
    glitchLogo.classList.add('glitch-active');

    // Swap to Souqly FLUID mid-glitch
    setTimeout(() => {
      glitchLogo.src = 'IMG_1167.jpeg';
    }, 300);

    // Phase 2: Slow, tense roller-coaster climb upward (-85px) + logo crest pull-back
    setTimeout(() => {
      glitchLogo.classList.remove('glitch-active');
      glitchLogo.classList.add('coaster-crest');
      animateScroll(window.scrollY - 85, 1150, easeOutCubic);
    }, 800);

    // Phase 3: Brief terrifying hang at the peak (550ms dead stop), then 300vh freefall drop!
    setTimeout(() => {
      const landingY = comingSoonStage.getBoundingClientRect().top + window.scrollY;
      animateScroll(landingY, 1650, coasterDropEase, () => {
        comingSoonStage.classList.add('landed');
      });
    }, 2500);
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
