/* expeditions.js — interactive map peak selection */
(function() {
  const PEAKS = {
    everest:    { idx:'01', name:'Everest',       sub:'Nepal / Tibet · Mahalangur Range', alt:'8,849 m', route:'South Col',         grade:'D+',     dur:'62 days', season:'Apr – May', price:'$48,500', link:'expedition-everest.html', note:'highest peak on earth' },
    k2:         { idx:'02', name:'K2',             sub:'Pakistan / China · Karakoram',     alt:'8,611 m', route:'Abruzzi Spur',     grade:'TD',     dur:'55 days', season:'Jun – Aug', price:'$42,000', link:'#',                       note:'the savage mountain' },
    kanch:      { idx:'03', name:'Kanchenjunga',   sub:'Nepal / India · Sikkim border',    alt:'8,586 m', route:'North Face',       grade:'TD-',    dur:'58 days', season:'Apr – May', price:'$36,000', link:'#',                       note:'the five treasures' },
    lhotse:     { idx:'04', name:'Lhotse',         sub:'Nepal · Mahalangur',               alt:'8,516 m', route:'West Face',        grade:'D+',     dur:'52 days', season:'Apr – May', price:'$32,500', link:'#',                       note:'south wall · the line' },
    makalu:     { idx:'05', name:'Makalu',         sub:'Nepal · Sagarmatha',               alt:'8,485 m', route:'NW Ridge',         grade:'D+',     dur:'50 days', season:'Apr – May', price:'$28,500', link:'#',                       note:'the great black' },
    choyu:      { idx:'06', name:'Cho Oyu',        sub:'Nepal / Tibet · Mahalangur',       alt:'8,188 m', route:'NW Ridge',         grade:'PD+',    dur:'38 days', season:'September',  price:'$22,000', link:'#',                       note:'first 8000m climb' },
    dhaulagiri: { idx:'07', name:'Dhaulagiri I',   sub:'Nepal · Myagdi',                   alt:'8,167 m', route:'NE Ridge',         grade:'TD-',    dur:'50 days', season:'Apr – May', price:'$26,000', link:'#',                       note:'the white mountain' },
    manaslu:    { idx:'08', name:'Manaslu',        sub:'Nepal · Mansiri Range',            alt:'8,163 m', route:'NE Face',          grade:'TD-',    dur:'42 days', season:'Sep – Oct', price:'$18,500', link:'#manaslu',                note:'mountain of the spirit' },
    nanga:      { idx:'09', name:'Nanga Parbat',   sub:'Pakistan · Diamir',                alt:'8,126 m', route:'Kinshofer',        grade:'TD',     dur:'52 days', season:'Jun – Jul', price:'$28,000', link:'#',                       note:'the killer mountain' },
    annapurna:  { idx:'10', name:'Annapurna I',    sub:'Nepal · Annapurna Massif',         alt:'8,091 m', route:'North Face',       grade:'TD',     dur:'54 days', season:'Apr – May', price:'$32,000', link:'#',                       note:'highest fatality rate' },
    gash1:      { idx:'11', name:'Gasherbrum I',   sub:'Pakistan / China · Karakoram',     alt:'8,080 m', route:'Japanese Couloir', grade:'TD',     dur:'50 days', season:'Jun – Aug', price:'$22,000', link:'#',                       note:'hidden peak' },
    broad:      { idx:'12', name:'Broad Peak',     sub:'Pakistan / China · Baltoro',       alt:'8,051 m', route:'West Spur',        grade:'D+',     dur:'50 days', season:'Jun – Aug', price:'$19,500', link:'#',                       note:'k3 · the trio' },
    gash2:      { idx:'13', name:'Gasherbrum II',  sub:'Pakistan / China · Karakoram',     alt:'8,035 m', route:'SW Ridge',         grade:'D+',     dur:'48 days', season:'Jun – Aug', price:'$18,500', link:'#',                       note:'the practical 8000er' },
    shisha:     { idx:'14', name:'Shishapangma',   sub:'Tibet · Jugal Himal',              alt:'8,027 m', route:'NW Face',          grade:'PD+',    dur:'40 days', season:'Sep – Oct', price:'$24,000', link:'#',                       note:'the holy plain' },
  };

  const peaks = document.querySelectorAll('.map-peak');
  const detail = document.getElementById('mapDetail');

  function showPeak(id) {
    const p = PEAKS[id]; if (!p) return;
    peaks.forEach(el => el.classList.toggle('is-active', el.dataset.id === id));
    document.getElementById('mDetIdx').textContent     = `№ ${p.idx} / 14 · ${p.note}`;
    document.getElementById('mDetName').textContent    = p.name;
    document.getElementById('mDetSub').textContent     = p.sub;
    document.getElementById('mDetAlt').textContent     = p.alt;
    document.getElementById('mDetRoute').textContent   = p.route;
    document.getElementById('mDetGrade').textContent   = p.grade;
    document.getElementById('mDetDur').textContent     = p.dur;
    document.getElementById('mDetSeason').textContent  = p.season;
    document.getElementById('mDetPrice').textContent   = p.price;
    document.getElementById('mDetLink').setAttribute('href', p.link);
  }

  peaks.forEach(el => {
    el.addEventListener('mouseenter', () => showPeak(el.dataset.id));
    el.addEventListener('click',      () => showPeak(el.dataset.id));
  });

  // Default
  showPeak('everest');

  // Reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.ethos-title, .section-title, h1, h2').forEach(el => io.observe(el));
})();
