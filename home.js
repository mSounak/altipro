/* ============================================================
   HOME.JS — scroll cinematic, altitude chart, nav state
   ============================================================ */

(function() {

  // ---- Nav state: light over hero, solid after ----
  const nav = document.getElementById('nav');
  const hero = document.querySelector('.hero');
  const updateNav = () => {
    const heroBottom = hero.getBoundingClientRect().bottom;
    if (heroBottom < 80) {
      nav.classList.remove('is-light');
      nav.classList.add('is-solid');
    } else {
      nav.classList.add('is-light');
      nav.classList.remove('is-solid');
    }
  };
  updateNav();

  // ---- Hero is now a static dark editorial layout — no scroll-cinematic ----
  // (We just toggle nav solid past the hero.)

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ---- Altitude chart: render peaks as horizontal rows ----
  const peaks = [
    { id: 'everest',  name: 'Everest',     range: 'Mahalangur · Khumbu',  alt: 8849, country: 'Nepal / Tibet', first: '1953', route: 'South Col / SE Ridge', grade: 'D+ · PD-snow',     dur: '62 days', season: 'April – May',          summits: '11 of 12', price: '$48,500' },
    { id: 'k2',       name: 'K2',          range: 'Karakoram · Baltoro',  alt: 8611, country: 'Pakistan',      first: '1954', route: 'Abruzzi Spur',         grade: 'TD · technical',   dur: '55 days', season: 'June – August',        summits: '6 of 9',   price: '$42,000' },
    { id: 'kanch',    name: 'Kanchenjunga',range: 'Sikkim border',        alt: 8586, country: 'Nepal / India', first: '1955', route: 'North Face',           grade: 'TD-',              dur: '58 days', season: 'April – May',          summits: '7 of 8',   price: '$36,000' },
    { id: 'lhotse',   name: 'Lhotse',      range: 'Mahalangur',           alt: 8516, country: 'Nepal',         first: '1956', route: 'West Face',            grade: 'D+',               dur: '52 days', season: 'April – May',          summits: '9 of 10',  price: '$32,500' },
    { id: 'makalu',   name: 'Makalu',      range: 'Sagarmatha',           alt: 8485, country: 'Nepal',         first: '1955', route: 'NW Ridge',             grade: 'D+',               dur: '50 days', season: 'April – May',          summits: '5 of 6',   price: '$28,500' },
    { id: 'choyu',    name: 'Cho Oyu',     range: 'Mahalangur · Tibet',   alt: 8188, country: 'Nepal / Tibet', first: '1954', route: 'NW Ridge',             grade: 'PD+',              dur: '38 days', season: 'September',            summits: '12 of 12', price: '$22,000' },
    { id: 'manaslu',  name: 'Manaslu',     range: 'Mansiri · Gorkha',     alt: 8163, country: 'Nepal',         first: '1956', route: 'NE Face',              grade: 'TD-',              dur: '42 days', season: 'September – October', summits: '10 of 12', price: '$18,500' },
    { id: 'annapurna',name: 'Annapurna I', range: 'Annapurna Massif',     alt: 8091, country: 'Nepal',         first: '1950', route: 'North Face',           grade: 'TD',               dur: '54 days', season: 'April – May',          summits: '4 of 6',   price: '$32,000' },
    { id: 'amadablam',name: 'Ama Dablam',  range: 'Khumbu',               alt: 6812, country: 'Nepal',         first: '1961', route: 'Southwest Ridge',      grade: 'TD',               dur: '28 days', season: 'October – November',   summits: '14 of 14', price: '$11,400' },
  ];

  const ALT_MIN = 6500;
  const ALT_MAX = 9000;
  const altChart = document.getElementById('altChart');

  if (altChart) {
    peaks.forEach((pk) => {
      const pct = (pk.alt - ALT_MIN) / (ALT_MAX - ALT_MIN);
      const barWidth = Math.max(8, pct * 100); // % of bar-wrap

      const el = document.createElement('div');
      el.className = 'alt-row';
      if (['everest','k2','manaslu','amadablam','kanch','lhotse','annapurna','makalu','choyu'].includes(pk.id)) el.classList.add('is-flag');
      el.dataset.id = pk.id;
      el.innerHTML = `
        <div class="alt-row-name">${pk.name}<small>${pk.range}</small></div>
        <div class="alt-row-bar-wrap">
          <div class="alt-row-bar" style="width:${barWidth}%;"></div>
        </div>
        <div class="alt-row-meta">${pk.summits}<span class="alt-row-meta-sub">summits ${pk.id === 'everest' ? '2025' : '2024'}</span></div>
        <div class="alt-row-alt">${pk.alt.toLocaleString()} m</div>
      `;
      el.addEventListener('mouseenter', () => showPeak(pk));
      el.addEventListener('click',      () => showPeak(pk));
      altChart.appendChild(el);
    });

    showPeak(peaks[0]);
  }

  // Hook up map peaks too
  document.querySelectorAll('.map-pk').forEach(el => {
    const id = el.dataset.id;
    const pk = peaks.find(p => p.id === id);
    if (!pk) return;
    el.addEventListener('mouseenter', () => showPeak(pk));
    el.addEventListener('click',      () => showPeak(pk));
  });

  // Tab toggle: map / list
  const tabs = document.querySelectorAll('.alt-tab');
  const altMap = document.getElementById('altMap');
  const altChartEl = document.getElementById('altChart');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      const view = tab.dataset.view;
      altMap.hidden = (view !== 'map');
      altChartEl.hidden = (view !== 'list');
    });
  });

  function showPeak(pk) {
    document.querySelectorAll('.alt-row').forEach(el => el.classList.toggle('is-active', el.dataset.id === pk.id));
    document.querySelectorAll('.map-pk').forEach(el => el.classList.toggle('is-active', el.dataset.id === pk.id));
    document.getElementById('pkName').textContent = pk.name;
    document.getElementById('pkMeta').textContent = `${pk.alt.toLocaleString()} m · ${pk.country} · 1st ascent ${pk.first}`;
    document.getElementById('pkRoute').textContent = pk.route;
    document.getElementById('pkGrade').textContent = pk.grade;
    document.getElementById('pkDur').textContent = pk.dur;
    document.getElementById('pkSeason').textContent = pk.season;
    document.getElementById('pkSummits').textContent = pk.summits;
    if (document.getElementById('pkPrice')) document.getElementById('pkPrice').textContent = pk.price;
  }

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal, .section-title, .ethos-title, .inq-title').forEach(el => io.observe(el));

})();
