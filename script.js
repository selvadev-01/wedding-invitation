/* Prasanth & Hajira · Wedding Reception */
(() => {
  'use strict';

  /* ---------- edit these ---------- */
  const CONFIG = {
    eventStart: '2026-12-13T18:00:00+05:30',
    eventStartUtc: '20261213T123000Z',
    eventEndUtc: '20261213T163000Z',
    title: 'Prasanth & Hajira Wedding Reception',
    place: 'Vinayaga Mahal, Opp. Medical College Gate, Thanjavur',
    // Replace with the exact Google Maps share link of the hall when you have it.
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vinayaga%20Mahal%2C%20Medical%20College%20Road%2C%20Thanjavur'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate = hasGsap && !reduced;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- language ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  function setLang(lang) {
    root.lang = lang;
    $$('[data-en]').forEach(el => { el.innerHTML = el.dataset[lang] || el.dataset.en; });
    $$('.lang button').forEach(b => b.classList.toggle('is-on', b.dataset.lang === lang));
    store.set('inv-lang', lang);
    if (hasGsap) ScrollTrigger.refresh();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const urlLang = new URLSearchParams(location.search).get('lang');
  const startLang = ['en', 'ta'].includes(urlLang) ? urlLang : store.get('inv-lang');
  if (startLang === 'ta') setLang('ta');

  /* ---------- links ---------- */
  $('#mapBtn').href = CONFIG.mapsUrl;
  $('#calBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(CONFIG.title)
    + '&dates=' + CONFIG.eventStartUtc + '/' + CONFIG.eventEndUtc
    + '&location=' + encodeURIComponent(CONFIG.place)
    + '&details=' + encodeURIComponent('We look forward to celebrating with you.');

  try {
    const qr = window.qrcode(0, 'M');
    qr.addData(CONFIG.mapsUrl);
    qr.make();
    $('#qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  } catch (e) {
    $('#qrCard').style.display = 'none';
  }

  $('#shareBtn').addEventListener('click', async () => {
    const text = root.lang === 'ta'
      ? 'பிரசாந்த் & ஹாஜிரா திருமண வரவேற்பு · ஞாயிறு, 13 டிசம்பர் 2026, மாலை 6:00 மணி · விநாயகா மஹால், தஞ்சாவூர்'
      : 'Prasanth & Hajira · Wedding Reception · Sunday, 13 December 2026, 6:00 PM · Vinayaga Mahal, Thanjavur';
    const url = location.href.split('#')[0];
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text, url }); } catch (e) { /* dismissed */ }
    } else {
      window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank', 'noopener');
    }
  });

  /* ---------- countdown ---------- */
  const target = new Date(CONFIG.eventStart).getTime();
  const pad = n => String(n).padStart(2, '0');
  const cd = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  function tick() {
    const left = Math.max(0, target - Date.now());
    cd.d.textContent = pad(Math.floor(left / 864e5));
    cd.h.textContent = pad(Math.floor(left / 36e5) % 24);
    cd.m.textContent = pad(Math.floor(left / 6e4) % 60);
    cd.s.textContent = pad(Math.floor(left / 1e3) % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- petals ---------- */
  const petalBox = $('#petals');
  function ambientPetals() {
    if (reduced) return;
    const w = petalBox.clientWidth;
    for (let i = 0; i < 6; i++) {
      const p = document.createElement('i');
      p.className = 'petal amb';
      const x = rnd(0, w);
      p.style.setProperty('--x0', x + 'px');
      p.style.setProperty('--x1', (x + rnd(-90, 90)) + 'px');
      p.style.setProperty('--d', rnd(12, 20) + 's');
      p.style.setProperty('--delay', rnd(-20, 0) + 's');
      p.style.setProperty('--r', rnd(300, 800) + 'deg');
      p.style.setProperty('--s', rnd(.6, 1.05));
      petalBox.appendChild(p);
    }
  }
  function burst(cx, cy, count, kind) {
    if (!animate) return;
    const box = petalBox.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const p = document.createElement('i');
      p.className = kind ? 'petal ' + kind : 'petal';
      petalBox.appendChild(p);
      const ang = rnd(-Math.PI, 0);
      const dist = rnd(70, 230);
      gsap.set(p, { x: cx - box.left, y: cy - box.top, scale: rnd(.6, 1.3), rotation: rnd(0, 360) });
      gsap.timeline({ onComplete: () => p.remove() })
        .to(p, { x: '+=' + Math.cos(ang) * dist, y: '+=' + (Math.sin(ang) * dist - 30), rotation: '+=' + rnd(120, 300), duration: rnd(.7, 1.1), ease: 'power2.out' })
        .to(p, { y: '+=' + rnd(260, 520), x: '+=' + rnd(-60, 60), rotation: '+=' + rnd(200, 520), rotationX: rnd(180, 540), autoAlpha: 0, duration: rnd(1.6, 2.6), ease: 'power1.in' });
    }
  }

  /* ---------- gate ---------- */
  const gate = $('#gate');
  const openBtn = $('#openBtn');
  let opened = false;
  let heroIntro = null;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  root.classList.add('locked');

  function finishGate() {
    root.classList.remove('locked');
    ambientPetals();
    if (hasGsap) ScrollTrigger.refresh();
    if (animate) {
      // the view through the doors is the hero itself, so the gate simply dissolves
      gsap.to(gate, { autoAlpha: 0, duration: .7, ease: 'power1.out', onComplete: () => gate.remove() });
      if (heroIntro) heroIntro.play();
    } else {
      gate.remove();
    }
  }

  // golden dust drifting out of the doorway, towards the viewer
  function motes(cx, cy, w, h, count) {
    const fx = $('#gateFx');
    for (let i = 0; i < count; i++) {
      const m = document.createElement('i');
      m.className = 'mote';
      fx.appendChild(m);
      const x = cx + rnd(-.34, .34) * w, y = cy + rnd(-.4, .4) * h;
      const dur = rnd(2.4, 4.2), delay = rnd(0, 2.6);
      gsap.fromTo(m, { x, y, scale: rnd(.3, .8) }, {
        x: x + (x - cx) * rnd(1.2, 3.2) + rnd(-30, 30),
        y: y + (y - cy) * rnd(.8, 2) - rnd(10, 90),
        scale: rnd(1.3, 3.4), duration: dur, delay, ease: 'power1.out'
      });
      gsap.to(m, { keyframes: { opacity: [0, rnd(.6, 1), 0], easeEach: 'sine.inOut' }, duration: dur, delay });
    }
  }

  /* ---------- background music ---------- */
  // Browsers only allow sound after a touch, so it starts with the tap that opens the gate.
  const bgm = $('#bgm');
  const musicBtn = $('#musicBtn');
  const MUSIC_VOLUME = .55;
  let musicOn = false;
  function setMusic(on) {
    musicOn = on;
    musicBtn.classList.toggle('is-on', on);
    musicBtn.setAttribute('aria-pressed', String(on));
    if (!on) { bgm.pause(); return; }
    bgm.volume = hasGsap ? 0 : MUSIC_VOLUME;
    const p = bgm.play();
    if (p && p.catch) p.catch(() => setMusic(false));
    if (hasGsap) gsap.to(bgm, { volume: MUSIC_VOLUME, duration: 2.2, ease: 'none', overwrite: true });
  }
  let musicChosen = false;   // once the guest uses the button, their choice is respected
  musicBtn.addEventListener('click', () => { musicChosen = true; setMusic(!musicOn); });
  // the very first tap anywhere on the page turns the music on
  const firstTouch = e => {
    if (e.target.closest && e.target.closest('#musicBtn')) return;
    document.removeEventListener('click', firstTouch, true);
    document.removeEventListener('touchend', firstTouch, true);
    if (!musicOn && !musicChosen) setMusic(true);
  };
  document.addEventListener('click', firstTouch, true);
  document.addEventListener('touchend', firstTouch, true);
  document.addEventListener('visibilitychange', () => {
    if (!musicOn) return;
    if (document.hidden) bgm.pause(); else bgm.play().catch(() => setMusic(false));
  });

  function openGate() {
    if (opened) return;
    opened = true;
    if (!musicOn && !musicChosen) setMusic(true);
    openBtn.style.animation = 'none';
    if (!animate) {
      gate.style.transition = 'opacity .5s';
      gate.style.opacity = '0';
      setTimeout(finishGate, 520);
      return;
    }
    // The seal breaks, the ribbon comes undone and falls away, then the heavy doors unlatch,
    // swing inwards and we walk through onto the balcony beyond.
    const front = $('#stageFront');
    const s = $('#stage').getBoundingClientRect();
    const cx = s.left + s.width / 2, cy = s.top + s.height * .46;

    const tl = gsap.timeline({ onComplete: finishGate });
    tl.to(openBtn, { scale: 1.45, autoAlpha: 0, duration: .5, ease: 'power2.in' })
      .add(() => burst(cx, s.top + s.height * .62, 14), '-=.1')

      // untie
      .addLabel('untie')
      .to('.bow', { y: 26, rotation: 5, duration: .32, ease: 'power1.in' }, 'untie')
      .to('.bow', { y: s.height * .5, rotation: -16, autoAlpha: 0, duration: 1, ease: 'power2.in' }, 'untie+=.32')
      .to('.ribbon-l', { rotation: 7, duration: .35, ease: 'power1.in' }, 'untie+=.1')
      .to('.ribbon-r', { rotation: -7, duration: .35, ease: 'power1.in' }, 'untie+=.14')
      .to('.ribbon-l', { xPercent: -112, y: 70, duration: .95, ease: 'power2.in' }, 'untie+=.4')
      .to('.ribbon-r', { xPercent: 112, y: 70, duration: .95, ease: 'power2.in' }, 'untie+=.44')

      // unlatch: a crack of light, a small jolt, the flowers stir
      .addLabel('unlatch', 'untie+=1.15')
      .to('.seam', { autoAlpha: 1, duration: .3, ease: 'power2.out' }, 'unlatch')
      .to('.door-l', { rotationY: 2.4, duration: .24, ease: 'power2.out' }, 'unlatch')
      .to('.door-r', { rotationY: -2.4, duration: .24, ease: 'power2.out' }, 'unlatch+=.04')
      .to(front, { y: 2.5, duration: .06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 'unlatch')
      .to('.arch', { rotation: .8, duration: .5, ease: 'sine.out' }, 'unlatch')

      // the swing
      .addLabel('swing', 'unlatch+=.6')
      .to('.door-l', { rotationY: 96, duration: 3, ease: 'power2.inOut' }, 'swing')
      .to('.door-r', { rotationY: -96, duration: 3, ease: 'power2.inOut' }, 'swing+=.14')
      .to('.door-l', { rotationY: 88, duration: .9, ease: 'sine.inOut' }, 'swing+=3')
      .to('.door-r', { rotationY: -88, duration: .9, ease: 'sine.inOut' }, 'swing+=3.14')
      .to('.door-shade', { opacity: 1, duration: 2.4, ease: 'power1.in' }, 'swing')
      .to('.seam', { scaleX: 7, autoAlpha: 0, duration: 1.5, ease: 'power2.in' }, 'swing+=.15')
      .fromTo('.sv-img', { scale: 1.32 }, { scale: 1, duration: 4.9, ease: 'power2.out' }, 'swing')
      .to('.sv-glow', { opacity: 0, duration: 3.2, ease: 'power1.inOut' }, 'swing+=.5')
      .to('.rays', { autoAlpha: .7, duration: 1.6, ease: 'power1.in' }, 'swing+=.4')
      .to('.rays', { rotation: 13, duration: 5, ease: 'none' }, 'swing')
      .to('.rays', { autoAlpha: 0, duration: 1.4, ease: 'power1.inOut' }, 'swing+=2.2')
      .to(front, { scale: 1.1, duration: 3.4, ease: 'sine.inOut' }, 'swing')
      .to('.arch', { keyframes: [{ rotation: -.7, duration: .9 }, { rotation: .5, duration: .9 }, { rotation: -.2, duration: .9 }, { rotation: 0, duration: .8 }], ease: 'sine.inOut' }, 'swing')
      .add(() => motes(cx - s.left, cy - s.top, s.width, s.height, 40), 'swing+=.5')
      .add(() => burst(cx, cy + s.height * .06, 26), 'swing+=1.5')

      // walk through, out onto the balcony
      .addLabel('walk', 'swing+=3.4')
      .to(front, { scale: 3.4, duration: 1.5, ease: 'power2.in' }, 'walk')
      .to('.arch', { autoAlpha: 0, duration: .6 }, 'walk+=.75');
  }
  openBtn.addEventListener('click', openGate);
  // a tap anywhere on the door opens it too, not only on the seal
  $('#stage').addEventListener('click', openGate);

  /* ---------- venue reveal (scratch card) ---------- */
  const venue = $('#venue');
  const canvas = $('#scratch');
  const card = $('#scratchCard');
  let revealed = false;

  function revealVenue() {
    if (revealed) return;
    revealed = true;
    card.classList.add('is-touched');
    venue.classList.remove('is-locked');
    $('#revealBtn').style.display = 'none';
    const note = $('#scratchNote');
    if (!animate) {
      canvas.remove();
      note.style.display = 'none';
      return;
    }
    const r = card.getBoundingClientRect();
    gsap.to(canvas, { autoAlpha: 0, scale: 1.04, duration: .7, ease: 'power2.out', onComplete: () => canvas.remove() });
    gsap.to(note, { autoAlpha: 0, duration: .3 });
    if (r.top < window.innerHeight && r.bottom > 0) burst(r.left + r.width / 2, r.top + r.height / 2, 30, 'heart');
    gsap.from('.v-item', { y: 26, autoAlpha: 0, duration: .9, stagger: .11, ease: 'power3.out', delay: .25 });
    ScrollTrigger.refresh();
  }

  function initScratch() {
    venue.classList.add('is-locked');
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let started = false;

    function paint(img) {
      const r = card.getBoundingClientRect();
      if (!r.width) return;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const w = canvas.width, h = canvas.height;
      ctx.globalCompositeOperation = 'source-over';
      if (img) {
        const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        ctx.drawImage(img, (w - img.naturalWidth * s) / 2, (h - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
      } else {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#d9506a'); g.addColorStop(.45, '#a82845'); g.addColorStop(.7, '#e0738a'); g.addColorStop(1, '#8a1e3c');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      const sheen = ctx.createLinearGradient(0, 0, w, 0);
      sheen.addColorStop(0, 'rgba(255,255,255,0)'); sheen.addColorStop(.5, 'rgba(255,240,238,.14)'); sheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheen; ctx.fillRect(0, 0, w, h);
      // a stitched heart on top of the petals marks where to brush
      ctx.save();
      ctx.translate(w * .14, h * .13);
      ctx.scale(w * .72 / 100, h * .72 / 92);
      ctx.setLineDash([3.2, 3.2]);
      ctx.lineWidth = 1.1; ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255, 244, 240, .9)';
      ctx.stroke(new Path2D('M50 90C20 66 2 48 2 27 2 12 13 2 26 2c10 0 19 6 24 15C55 8 64 2 74 2c13 0 24 10 24 25 0 21-18 39-48 63z'));
      ctx.restore();
    }

    const foil = new Image();
    const foilReady = () => (foil.complete && foil.naturalWidth ? foil : null);
    foil.onload = () => { if (!started) paint(foil); };
    foil.src = 'assets/art/petals.webp';
    paint(foilReady());
    window.addEventListener('resize', () => { if (!started && !revealed) paint(foilReady()); });
    window.addEventListener('load', () => { if (!started && !revealed) paint(foilReady()); });

    // coverage is tracked on a coarse grid (no pixel reads, so it also works from file://)
    const GX = 10, GY = 7;
    const hit = new Set();
    let last = null;
    function pos(e) {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    }
    function scratchTo(p) {
      const w = canvas.width, h = canvas.height;
      const from = last || p;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = 46 * dpr;
      ctx.beginPath();
      ctx.moveTo(from.x * w, from.y * h);
      ctx.lineTo(p.x * w + .01, p.y * h + .01);
      ctx.stroke();
      for (let i = 0; i <= 4; i++) {
        const x = from.x + (p.x - from.x) * i / 4, y = from.y + (p.y - from.y) * i / 4;
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          const gx = Math.floor(x * GX + dx * .45), gy = Math.floor(y * GY + dy * .45);
          if (gx >= 0 && gx < GX && gy >= 0 && gy < GY) hit.add(gx + ':' + gy);
        }
      }
      last = p;
      // the heart only fills part of its bounding box, so a third of the grid is most of the heart
      if (hit.size / (GX * GY) > .33) revealVenue();
    }
    // every few strokes a petal is flicked loose from under the finger
    let strokes = 0;
    canvas.addEventListener('pointermove', e => {
      if (last && ++strokes % 7 === 0) burst(e.clientX, e.clientY, 1);
    });
    canvas.addEventListener('pointerdown', e => {
      started = true;
      card.classList.add('is-touched');
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
      last = null;
      scratchTo(pos(e));
    });
    canvas.addEventListener('pointermove', e => { if (last) scratchTo(pos(e)); });
    const end = () => { last = null; };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerleave', end);
    $('#revealBtn').addEventListener('click', revealVenue);
  }
  initScratch();

  /* ---------- motion ---------- */
  // Without the animation library (offline) or with reduced motion, everything is simply visible.
  if (!animate) return;

  gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);
  gsap.defaults({ ease: 'power3.out' });

  // hero intro, played once the gate has opened
  heroIntro = gsap.timeline({ paused: true })
    .from('.arch-line path', { strokeDashoffset: 1, duration: 1.5, ease: 'power2.inOut', stagger: .12 }, .1)
    .from('.mono-lg .mono-p', { x: -16, y: -10, autoAlpha: 0, duration: 1 }, .45)
    .from('.mono-lg .mono-h', { x: 16, y: 10, autoAlpha: 0, duration: 1 }, .55)
    .from('.mono-lg .mono-amp', { scale: 0, autoAlpha: 0, duration: .7, ease: 'back.out(2.2)' }, .95)
    .from('.arch-flower', { scale: 0, rotation: -140, transformOrigin: '50% 50%', duration: .9, ease: 'back.out(2)' }, .95)
    .from('.hero-eyebrow', { y: 14, autoAlpha: 0, duration: 1.1 }, .7)
    .from('.names .w', { yPercent: 118, duration: 1.15, stagger: .12, ease: 'power4.out' }, .85)
    .from('.tagline', { y: 12, autoAlpha: 0, duration: .9 }, 1.35)
    .from('.hero-date > *', { y: 12, autoAlpha: 0, duration: .7, stagger: .07 }, 1.5)
    .from('.hero-note', { autoAlpha: 0, scale: .6, rotation: -22, duration: .8, ease: 'back.out(1.8)' }, 1.9)
    .from('.scroll-cue', { autoAlpha: 0, y: -8, duration: .8 }, 2.2);

  // Scroll hint: if the guest stays on the hero, the page lifts a little by itself and settles back,
  // showing there is more below. It stops for good the moment they touch, scroll or press a key.
  let nudgeTween = null, nudgeTimer = null, nudgesLeft = 3;
  const stopNudge = () => {
    nudgesLeft = 0;
    clearTimeout(nudgeTimer);
    if (nudgeTween) { nudgeTween.kill(); nudgeTween = null; }
  };
  function nudge() {
    if (nudgesLeft <= 0 || window.scrollY > 4) return;
    nudgesLeft--;
    const pos = { y: 0 };
    nudgeTween = gsap.to(pos, {
      y: Math.round(window.innerHeight * .2), duration: 1.1, ease: 'power2.inOut', yoyo: true, repeat: 1, repeatDelay: .35,
      onUpdate: () => window.scrollTo(0, pos.y),
      onComplete: () => { nudgeTween = null; nudgeTimer = setTimeout(nudge, 3000); }
    });
  }
  // starts as soon as the names are on screen, without waiting for the rest of the intro
  heroIntro.add(() => {
    // listen only from here on, so the tap that opened the gate does not cancel the hint
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(t => window.addEventListener(t, stopNudge, { passive: true }));
    nudgeTimer = setTimeout(nudge, 150);
  }, 1.9);

  // hero parallax (on other elements than the intro animates, so the two never fight)
  const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero-bg', { scale: 1.12, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero-content', { y: -70, autoAlpha: .15, ease: 'none', scrollTrigger: heroST });

  // generic reveals
  $$('[data-reveal]').forEach(el => {
    gsap.from(el, { y: 30, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // the photo arch settles into place while the peacock glides past
  gsap.fromTo('.photo-frame', { rotation: -5, scale: .9, y: 50 }, {
    rotation: 1.5, scale: 1, y: 0, ease: 'none',
    scrollTrigger: { trigger: '.photo-stage', start: 'top 92%', end: 'center 52%', scrub: .6 }
  });
  gsap.fromTo('.photo-frame img', { scale: 1.16 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.photo-stage', start: 'top 92%', end: 'bottom 40%', scrub: .6 }
  });
  gsap.fromTo('.photo-peacock', { x: -70, y: 50, rotation: 10, autoAlpha: 0 }, {
    x: 26, y: -22, rotation: -4, autoAlpha: 1, ease: 'none',
    scrollTrigger: { trigger: '.photo-stage', start: 'top 80%', end: 'center 40%', scrub: .8 }
  });
  gsap.from('.photo-note', { autoAlpha: 0, scale: .6, rotation: -24, duration: .8, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.photo-stage', start: 'center 62%' } });

  // paper plane follows the dotted route
  if (window.MotionPathPlugin) {
    gsap.set('#flightDraw', { strokeDashoffset: 1 });
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.flight', start: 'top 88%', end: 'top 22%', scrub: .7 } })
      .to('#flightDraw', { strokeDashoffset: 0 }, 0)
      .to('#plane', { motionPath: { path: '#flightPath', align: '#flightPath', alignOrigin: [.5, .5], autoRotate: true } }, 0);
  }

  // date number rises inside its arch, countdown and calendar button follow
  gsap.from('.date-num', { yPercent: 40, autoAlpha: 0, duration: 1.2, scrollTrigger: { trigger: '.date-card', start: 'top 74%' } });
  gsap.from('.cd', { y: 18, autoAlpha: 0, duration: .8, stagger: .08, scrollTrigger: { trigger: '.countdown', start: 'top 90%' } });
  gsap.from('#calBtn', { y: 18, autoAlpha: 0, duration: .8, clearProps: 'transform', scrollTrigger: { trigger: '#calBtn', start: 'top 94%' } });

  // skyline drifts sideways
  gsap.fromTo('.skyline img', { xPercent: 5 }, { xPercent: -5, ease: 'none', scrollTrigger: { trigger: '.skyline', start: 'top bottom', end: 'bottom top', scrub: true } });

  // if someone scrolls past without scratching, the venue opens by itself
  ScrollTrigger.create({ trigger: '#scratchCard', start: 'bottom 30%', once: true, onEnter: revealVenue });

  // wax seal lands
  gsap.from('.seal', { scale: 1.9, rotation: -28, autoAlpha: 0, duration: .9, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.closing', start: 'top 62%' } });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
