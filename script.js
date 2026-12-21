const splash = document.getElementById('splash');
const enterBtn = document.getElementById('enterBtn');
const mainSite = document.getElementById('mainSite');
const openBtn = document.getElementById('openBtn');
const confettiBtn = document.getElementById('confettiBtn');
const letterModal = document.getElementById('letterModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const doneModalBtn = document.getElementById('doneModalBtn');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

document.body.classList.add('locked');

const staggerTargets = mainSite.querySelectorAll(
  '.badge, .photo-box, .hero-title, .subtitle, .btn, .wishes, .actions, .footer'
);
staggerTargets.forEach((el, idx) => {
  el.classList.add('stagger');
  el.style.transitionDelay = `${140 + idx * 75}ms`;
});

function revealSite() {
  splash.classList.add('hide');
  splash.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  requestAnimationFrame(() => {
    mainSite.classList.add('revealed');
  });
  createConfetti(75);
}

enterBtn.addEventListener('click', revealSite);

function openLetterModal() {
  letterModal.classList.add('open');
  letterModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  createConfetti(140);
}

function closeLetterModal() {
  letterModal.classList.remove('open');
  letterModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
}

openBtn.addEventListener('click', openLetterModal);
closeModalBtn.addEventListener('click', closeLetterModal);
doneModalBtn.addEventListener('click', closeLetterModal);

letterModal.addEventListener('click', (e) => {
  if (e.target === letterModal) {
    closeLetterModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && letterModal.classList.contains('open')) {
    closeLetterModal();
  }
});

let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createConfetti(count = 130) {
  const colors = ['#d4af37', '#f3e5ab', '#ffffff', '#6ee7b7', '#fbbf24'];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 120,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3.2 + 2,
      speedX: (Math.random() - 0.5) * 3.2,
      angle: Math.random() * 360,
      spin: (Math.random() - 0.5) * 8
    });
  }
  if (!animationId) animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.y += p.speedY;
    p.x += p.speedX;
    p.angle += p.spin;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();

    if (p.y > canvas.height + 20) {
      particles.splice(i, 1);
    }
  }

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animate);
  } else {
    animationId = null;
  }
}

confettiBtn.addEventListener('click', () => {
  createConfetti(100);
});
