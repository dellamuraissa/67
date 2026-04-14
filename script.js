// ═══════════════════════════════════════════════════════
//  NOSSO CANTINHO — script.js
//  Personalize as seções marcadas com ✏️
// ═══════════════════════════════════════════════════════

// ─── SENHA ────────────────────────────────────────────
const SENHA = '67';

const moments = [
  {
    title: 'Primeiro encontro',
    desc: '29/03',
    imgs: [
      { img: 'img/foto2.jpeg', caption: '' },
      { img: 'img/foto1.jpeg', caption: '' },
      { img: 'img/foto3.jpeg', caption: '' },
      { img: 'img/foto5.jpeg', caption: '' },
      { img: 'img/foto6.jpeg', caption: '' },
    
    ]
  },
  {
    title: 'Mais um domingo com você',
    desc: '12/04',
    imgs: [
      { img: 'img/foto7.jpeg', caption: '' },
      { img: 'img/foto8.jpeg', caption: '' },
      { img: 'img/foto10.jpeg', caption: '' },
      { img: 'img/foto12.jpeg', caption: '' },
      { img: 'img/foto13.jpeg', caption: '' },


    ]
  },
   {
    title: 'Aliens 67',
    desc: 'Aura + Ego',
    imgs: [
      { img: 'img/foto15.jpeg', caption: '' },
      { img: 'img/foto14.jpeg', caption: '' },
    ]
  },
];

// ─── CARTA ─────────────────────────────────────────────
const carta = `A nossa história não começou do jeito comum… e talvez seja exatamente isso que a torna tão especial.
Eu te conhecia de vista na escola. A gente estava no mesmo lugar, nos mesmos dias… mas nunca nos falamos. Era como se a vida estivesse apenas esperando o momento certo para fazer tudo acontecer.
E o mais engraçado é que, depois, você me contou que já me achava bonita naquela época… mesmo sem nunca ter falado comigo. Talvez, sem a gente saber, a nossa história já estivesse começando ali.
Mas então você apareceu de novo. Na igreja. De um jeito inesperado, mas que fez tudo mudar.
Antes mesmo de qualquer conversa, já existiam os olhares. Aqueles olhares nas missas, discretos, mas cheios de significado. Como se, mesmo em silêncio, a gente já estivesse se encontrando.
Até que um dia você me mandou mensagem… e eu respondi. E foi ali que tudo começou de verdade.
Nossa primeira conversa pessoalmente foi na porta da igreja, simples, mas inesquecível. E, sendo você, claro que não poderia ser de um jeito comum… você fez um slide “Cálculo para uma gatinha”. E, de algum jeito, aquilo fez eu gostar ainda mais de você.
Depois veio o nosso primeiro encontro… e eu ainda sorrio só de lembrar. Você chegou com flores, como se estivesse dentro de um filme. E ainda teve outra “aula”, que acabou com uma criança molhando você… e, mesmo assim, foi perfeito. Porque a gente conversou tanto, riu tanto… que parecia que o tempo nem existia.
Os dias foram passando, e a gente foi se aproximando cada vez mais. Até aquele momento que eu guardo com tanto carinho: a missa de Quinta-feira Santa. Estar ali com você, de mãos dadas… foi simples, mas significou tudo.
Depois de uma semana, nos vimos de novo. Fomos comer, conversar… e trocar presentes. Você com seu buquê de bombons e sua carta, e eu com o meu chocolate e tudo o que eu também sentia por você. Foi ali que eu tive ainda mais certeza do que estava nascendo entre a gente.
A nossa história ainda está só no começo, mas já é cheia de momentos que eu quero guardar para sempre. Porque cada detalhe, por menor que pareça, é parte do que estamos construindo.
E é por isso que eu quero continuar registrando tudo: cada fase, cada memória, cada pedacinho do que é a gente. 
E, se eu pudesse escolher tudo de novo… eu escolheria te reencontrar. Escolheria cada olhar, cada conversa, cada momento.
Escolheria você. Sempre. 

`;


// ═══════════════════════════════════════════════════════
//  NÃO É NECESSÁRIO EDITAR ABAIXO DESTA LINHA
// ═══════════════════════════════════════════════════════

// ─── SENHA ───────────────────────────────────────────────
function checkPassword() {
  const v = document.getElementById('passwordInput').value;
  if (v === SENHA) {
    const ls = document.getElementById('lockScreen');
    ls.classList.add('fade-out');
    setTimeout(() => { ls.style.display = 'none'; initSite(); }, 800);
  } else {
    const inp = document.getElementById('passwordInput');
    inp.classList.add('error');
    document.getElementById('lockError').textContent = 'Senha incorreta, meu bem… tente novamente';
    setTimeout(() => inp.classList.remove('error'), 500);
  }
}
function clearError() { document.getElementById('lockError').innerHTML = '&nbsp;'; }

// ─── INIT ─────────────────────────────────────────────────
function initSite() {
  createParticles();
  renderMoments();
  initScrollAnimations();
}

// ─── PARTÍCULAS ───────────────────────────────────────────
function createParticles() {
  const container = document.getElementById('particles');
  const symbols = ['♥', '✦', '·', '✿', '°', '♡', '+'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.fontSize = (8 + Math.random() * 6) + 'px';
    p.style.opacity = 0.3 + Math.random() * 0.3;
    container.appendChild(p);
  }
}

// ─── MÚSICA ───────────────────────────────────────────────
let audioCtx = null, playing = false, oscillators = [];
function toggleMusic() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const btn = document.getElementById('musicBtn');
  if (playing) {
    oscillators.forEach(o => { try { o.stop(); } catch(e){} });
    oscillators = []; playing = false;
    btn.textContent = '♪'; btn.classList.remove('playing');
  } else {
    const notes = [261.63,293.66,329.63,349.23,392,440,493.88];
    const melody = [0,2,4,5,4,2,0,5,4,2,4,0,2,5,4,2];
    let time = audioCtx.currentTime;
    melody.forEach((n,i) => {
      const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = notes[n]*0.5;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0, time+i*0.6);
      g.gain.linearRampToValueAtTime(0.06, time+i*0.6+0.05);
      g.gain.linearRampToValueAtTime(0, time+i*0.6+0.55);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(time+i*0.6); o.stop(time+i*0.6+0.6);
      oscillators.push(o);
    });
    playing = true; btn.textContent = '♬'; btn.classList.add('playing');
    setTimeout(() => { if(playing){playing=false;btn.textContent='♪';btn.classList.remove('playing');} }, melody.length*600+500);
  }
}

// ─── MOMENTOS COM CARROSSEL ───────────────────────────────
function renderMoments() {
  const list = document.getElementById('momentsList');

  moments.forEach((moment, mi) => {
    const section = document.createElement('div');
    section.className = 'moment-section fade-in';
    section.style.transitionDelay = (mi * 0.1) + 's';

    // header do momento
    const header = document.createElement('div');
    header.className = 'moment-header';
    header.innerHTML = `<h3 class="moment-title">${moment.title}</h3><p class="moment-desc">${moment.desc}</p>`;

    // carrossel
    const carousel = document.createElement('div');
    carousel.className = 'carousel';
    carousel.dataset.idx = '0';

    const track = document.createElement('div');
    track.className = 'carousel-track';

    moment.imgs.forEach((photo, pi) => {
      const slide = document.createElement('div');
      slide.className = 'carousel-slide';

      if (photo.img) {
        slide.innerHTML = `
          <img class="carousel-img" src="${photo.img}" alt="${photo.caption}">
          <div class="carousel-caption">${photo.caption}</div>`;
      } else {
        slide.innerHTML = `
          <div class="carousel-placeholder">
            <span class="ph-icon">[ ]</span>
            <span class="ph-text">${photo.caption}</span>
          </div>`;
      }

      slide.addEventListener('click', () => openModal({ img: photo.img, date: moment.title, desc: photo.caption }));
      track.appendChild(slide);
    });

    carousel.appendChild(track);

    // controles (só aparece se tiver mais de 1 foto)
    const dots = document.createElement('div');
    dots.className = 'carousel-dots';
    moment.imgs.forEach((_, di) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (di === 0 ? ' active' : '');
      dot.addEventListener('click', () => goToSlide(carousel, di));
      dots.appendChild(dot);
    });

    const controls = document.createElement('div');
    controls.className = 'carousel-controls';

    if (moment.imgs.length > 1) {
      const prev = document.createElement('button');
      prev.className = 'carousel-btn';
      prev.innerHTML = '‹';
      prev.addEventListener('click', () => shiftSlide(carousel, -1));

      const next = document.createElement('button');
      next.className = 'carousel-btn';
      next.innerHTML = '›';
      next.addEventListener('click', () => shiftSlide(carousel, 1));

      controls.appendChild(prev);
      controls.appendChild(dots);
      controls.appendChild(next);
    }

    // swipe touch
    let touchStartX = 0;
    carousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) shiftSlide(carousel, diff > 0 ? 1 : -1);
    });

    section.appendChild(header);
    section.appendChild(carousel);
    if (moment.imgs.length > 1) section.appendChild(controls);
    list.appendChild(section);
  });
}

function goToSlide(carousel, idx) {
  const track = carousel.querySelector('.carousel-track');
  const slides = track.querySelectorAll('.carousel-slide');
  const total = slides.length;
  idx = (idx + total) % total;
  carousel.dataset.idx = idx;
  track.style.transform = `translateX(-${idx * 100}%)`;

  const parent = carousel.closest('.moment-section');
  parent.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
}

function shiftSlide(carousel, dir) {
  const cur = parseInt(carousel.dataset.idx) || 0;
  const total = carousel.querySelectorAll('.carousel-slide').length;
  goToSlide(carousel, (cur + dir + total) % total);
}

// ─── ENVELOPE / CARTA ─────────────────────────────────────
let letterOpened = false;
function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  const flap = document.getElementById('envFlap');
  const seal = document.getElementById('envSeal');
  const env  = document.getElementById('envelope');
  const wrap = document.getElementById('envelopeWrap');
  const letterWrap = document.getElementById('letterWrap');

  seal.style.opacity = '0';
  flap.classList.add('open');

  setTimeout(() => {
    env.classList.add('shrink');
  }, 600);

  setTimeout(() => {
    wrap.style.display = 'none';
    letterWrap.classList.add('visible');
    startTyping();
  }, 1100);
}

// ─── EFEITO DE DIGITAÇÃO ──────────────────────────────────
function startTyping() {
  const el     = document.getElementById('typedText');
  const cursor = document.getElementById('cursor');
  let i = 0;
  function type() {
    if (i < carta.length) {
      el.textContent = carta.slice(0, ++i);
      const ch = carta[i - 1];
      const delay = ch === '\n' ? 160 : (ch === '.' || ch === '!' || ch === '?') ? 130 : 24;
      setTimeout(type, delay);
    } else {
      cursor.style.animation = 'none';
      cursor.style.opacity = '0';
    }
  }
  type();
}

// ─── MODAL ────────────────────────────────────────────────
function openModal(m) {
  const modal = document.getElementById('modal');
  const img   = document.getElementById('modalImg');
  const ph    = document.getElementById('modalPlaceholder');
  if (m.img) {
    img.src = m.img; img.style.display = 'block'; ph.style.display = 'none';
  } else {
    img.style.display = 'none'; ph.style.display = 'flex';
  }
  document.getElementById('modalDate').textContent = m.date;
  document.getElementById('modalDesc').textContent = m.desc;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e, force) {
  if (force || !e || e.target === document.getElementById('modal')) {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ─── ANIMAÇÕES DE SCROLL ──────────────────────────────────
function initScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}