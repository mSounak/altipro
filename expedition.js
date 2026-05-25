/* expedition.js — camp detail interaction */
(function() {
  const CAMPS = {
    bc:     { name: 'Base Camp',     sub: '5,364 m · Khumbu Glacier · Day 12',           body: 'A tent city on a moving glacier. AltiPro maintains a private dining dome, oxygen storage, satellite uplink, and full medical kit. You\'ll spend 14 nights here across two rotations.',    o2:'None',          rope:'N/A',                 time:'8 days trek',   grade:'N/A' },
    c1:     { name: 'Camp 1',        sub: '6,065 m · top of the Icefall · Day 24',       body: 'Set above the Khumbu Icefall on the lip of the Western Cwm. Reached pre-dawn via ladders and fixed lines. Short overnights only — we keep clients moving up to Camp 2 quickly.', o2:'None',          rope:'Fixed · jumar',       time:'5–7 hours',     grade:'PD+' },
    c2:     { name: 'Camp 2 · ABC',  sub: '6,500 m · Western Cwm · Day 26',              body: 'Advanced base camp at the foot of the Lhotse Face. Heated dining tent, sleep tents, supplemental O₂ on standby. Two acclimatisation rotations sleep here. Pasta, dal bhat, real coffee.', o2:'Standby',       rope:'N/A in camp',         time:'4 hours',       grade:'PD' },
    c3:     { name: 'Camp 3',        sub: '7,200 m · Lhotse Face · Day 39',              body: 'Tents cut into the 50° ice of the Lhotse Face. One night without oxygen for acclimatisation, one with. Wake up to the wall above you and Pumori below. No place to make mistakes.', o2:'0.5–1 L/min',   rope:'Fixed · ascender',    time:'5–7 hours',     grade:'AD' },
    c4:     { name: 'Camp 4 · S. Col', sub: '7,950 m · Death Zone · Day 51',             body: 'The South Col. Wind-scoured saddle between Everest and Lhotse. Brief stop only — arrive late afternoon, leave for the summit at 22:00. Oxygen on continuously from here up.',  o2:'1.5–2 L/min',   rope:'Fixed · clip-through',time:'5–6 hours',     grade:'AD' },
    summit: { name: 'Summit',        sub: '8,849 m · Top of the world · Day 52',         body: 'Up the southeast ridge through the balcony, across the Cornice Traverse, over the South Summit and Hillary Step. Top out around 06:00. Five-minute window. Then start back down.',  o2:'3–4 L/min',     rope:'Fixed · clip-through',time:'8–10 hours',    grade:'D+ · D' },
  };

  const camps = document.querySelectorAll('.camp');

  function showCamp(id) {
    const c = CAMPS[id]; if (!c) return;
    camps.forEach(el => el.classList.toggle('is-active', el.dataset.id === id));
    document.getElementById('cName').textContent  = c.name;
    document.getElementById('cSub').textContent   = c.sub;
    document.getElementById('cBody').textContent  = c.body;
    document.getElementById('cO2').textContent    = c.o2;
    document.getElementById('cRope').textContent  = c.rope;
    document.getElementById('cTime').textContent  = c.time;
    document.getElementById('cGrade').textContent = c.grade;
  }

  camps.forEach(el => {
    el.addEventListener('mouseenter', () => showCamp(el.dataset.id));
    el.addEventListener('click',      () => showCamp(el.dataset.id));
  });

  showCamp('bc');

  // ---- Nav scroll behaviour ----
  const nav = document.getElementById('nav');
  const hero = document.querySelector('.det-hero');
  if (hero) {
    const updateNav = () => {
      const heroBottom = hero.getBoundingClientRect().bottom;
      if (heroBottom < 80) {
        nav.classList.remove('is-light');
        nav.classList.add('is-solid', 'is-dark');
      } else {
        nav.classList.add('is-light');
        nav.classList.remove('is-solid', 'is-dark');
      }
    };
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }
})();
