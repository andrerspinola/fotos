const photos = [
  {
    src: 'img1.jpg',
    main: 'Sei lá, porra. Tava com mó sono. Parecia que eu tava na noia.',
    sub: 'soneca papai'
  },
  {
    src: 'img2.jpg',
    main: 'meu braço de cigarro solto tava daora, e até que você é gatinha',
    sub: 'dps da briga'
  },
  {
    src: 'img3.jpg',
    main: 'BEM GAY, GAY DMSSSSSSSSS',
    sub: 'bem gay'
  },
  {
    src: 'img4.jpg',
    main: 'Aqui tava bolada: “Por que tá seco?”, “Sai”, “Não encosta”, “Você é muito chato”, “Não quero”, “Seu grosso”. Ainda cheirou meu pé.',
    sub: 'bravona'
  },
  {
    src: 'img5.jpg',
    main: 'TAMANHO DA CABEÇA DA CEARENSE, PQP',
    sub: 'ceara'
  }
];

let current = 0;

const photoEl  = document.getElementById('photo');
const overlay  = document.getElementById('overlay');
const capMain  = document.getElementById('cap-main');
const capSub   = document.getElementById('cap-sub');
const btn      = document.getElementById('shutterBtn');
const flashEl  = document.getElementById('flash');
const dotsEl   = document.getElementById('dots');
const circle   = document.getElementById('progress-circle');

const CIRCUMFERENCE = 220;

/* ── build dots ── */
photos.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  dotsEl.appendChild(d);
});

function updateDots(idx) {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
}

function updateProgress(idx) {
  const pct = (idx + 1) / photos.length;
  circle.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct);
}

function showCaption(p) {
  capMain.classList.remove('visible');
  capSub.classList.remove('visible');
  void capMain.offsetWidth; // reflow
  capMain.textContent = p.main;
  capSub.textContent  = p.sub;
  setTimeout(() => {
    capMain.classList.add('visible');
    capSub.classList.add('visible');
  }, 50);
}

function loadPhoto(idx, first = false) {
  const p = photos[idx];

  if (first) {
    photoEl.src = p.src;
    overlay.classList.add('gone');
    showCaption(p);
    updateDots(idx);
    updateProgress(idx);
    return;
  }

  /* flash */
  flashEl.classList.add('snap');
  setTimeout(() => flashEl.classList.remove('snap'), 150);

  /* wipe curtain */
  overlay.classList.remove('gone');
  setTimeout(() => {
    photoEl.src = p.src;
    overlay.classList.add('gone');
    showCaption(p);
    updateDots(idx);
    updateProgress(idx);
  }, 350);
}

btn.addEventListener('click', () => {
  current = (current + 1) % photos.length;
  loadPhoto(current);
});

/* init */
loadPhoto(0, true);
