/* Universe — un-app.js: tabs, redshift → lookback time, the galaxy-collision controls, quiz */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const C = window.SLCosmo;
  function sig(x, n = 3) {
    if (!isFinite(x)) return '—'; if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) { const e = Math.floor(Math.log10(a)); const m = x / Math.pow(10, e); return m.toPrecision(n).replace(/\.?0+$/, '') + ' × 10<sup>' + e + '</sup>'; }
    return x.toLocaleString('en-US', { maximumSignificantDigits: n });
  }
  const facts = (box, rows) => { box.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); };

  /* ================= Redshift → lookback ================= */
  // slider 0–3000 on log(1 + z), z = 0 … 1100 (the cosmic background), fine enough steps at low z
  const Z_MAX = 1100, V_MAX = 3000;
  const zFrom = (v) => Math.pow(10, v / V_MAX * Math.log10(Z_MAX + 1)) - 1;
  const vFrom = (z) => Math.round(Math.log10(z + 1) / Math.log10(Z_MAX + 1) * V_MAX);
  const ZEX = [['Virgo cluster', 0.0043], ['3C 273 (first quasar)', 0.158], ['Cosmic noon', 2], ['Most distant luminous quasar (2021)', 7.64], ['JADES-GS-z14-0 (JWST)', 14.32], ['Cosmic background', 1100]];
  function lookback(zOverride) {
    const z = zOverride != null ? zOverride : zFrom(+$('#zS').value);
    const a = 1 / (1 + z), age = C.ageAt(a), lb = C.AGE0 - age, dc = C.comoving(Math.min(z, 1100));
    $('#zOut').textContent = z < 0.1 ? z.toFixed(4) : z < 10 ? z.toFixed(2) : z.toFixed(1);
    facts($('#zFacts'), [
      ['Light left', `<b>${lb < 1 ? Math.round(lb * 1000) + ' million' : lb.toFixed(2) + ' billion'} years ago</b>`],
      ['Universe’s age then', age < 0.001 ? '~' + sig(age * 1e9, 2) + ' years' : age < 1 ? Math.round(age * 1000) + ' million years' : age.toFixed(2) + ' billion years'],
      ['Universe’s size then', (a * 100 < 1 ? (a * 100).toFixed(2) : (a * 100).toPrecision(3)) + '% of today'],
      ['Distance to it now (comoving)', dc.toFixed(dc < 1 ? 3 : 1) + ' billion ly'],
      ['Wavelengths stretched by', (1 + z).toPrecision(4).replace(/\.?0+$/, '') + '×'],
    ]);
    const f = age / C.AGE0;
    $('#zBar').innerHTML = `<div class="zb-track"><span class="zb-fill" style="width:${(f * 100).toFixed(2)}%"></span><span class="zb-mark" style="left:${(f * 100).toFixed(2)}%"></span></div>
      <div class="zb-labels"><span>Big Bang</span><span>now (${C.AGE0.toFixed(1)} billion years)</span></div>`;
  }
  $('#zS').addEventListener('input', () => { $$('#zEx button').forEach((b) => b.setAttribute('aria-pressed', 'false')); lookback(); });
  ZEX.forEach(([nm, z]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = nm; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { $$('#zEx button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); $('#zS').value = vFrom(Math.min(z, Z_MAX)); lookback(z); });
    $('#zEx').appendChild(b);
  });

  /* ================= Galaxy collision ================= */
  const MG = (() => {
    const m = new window.Merger($('#mgCanvas'));
    const PRE = {
      pro: { label: 'Both prograde: long tails', o: { peri: 1.0, tiltA: 15, tiltB: 30, q: 1 } },
      mix: { label: 'Prograde + retrograde', o: { peri: 1.0, tiltA: 10, tiltB: 170, q: 1 } },
      minor: { label: 'Minor merger', o: { peri: 0.9, tiltA: 20, tiltB: 40, q: 0.3 } },
      wide: { label: 'Wide fly-by', o: { peri: 2.6, tiltA: 10, tiltB: 50, q: 1 } },
    };
    const sync = () => {
      const o = m.opts;
      $('#mgPeri').value = o.peri; $('#mgPeriOut').textContent = Math.round(o.peri * 10) + ' kpc';
      $('#mgTA').value = o.tiltA; $('#mgTAOut').textContent = o.tiltA + '°' + (o.tiltA < 45 ? ' (prograde)' : o.tiltA > 135 ? ' (retrograde)' : '');
      $('#mgTB').value = o.tiltB; $('#mgTBOut').textContent = o.tiltB + '°' + (o.tiltB < 45 ? ' (prograde)' : o.tiltB > 135 ? ' (retrograde)' : '');
      $('#mgQ').value = o.q; $('#mgQOut').textContent = o.q.toFixed(2);
      $('#mgDF').checked = o.friction;
    };
    const play = (on) => { m.play(on); $('#mgPlay').textContent = on ? 'Pause' : 'Play'; $('#mgPlay').setAttribute('aria-pressed', String(on)); };
    m.onEnd = () => play(false);
    m.speed = 2;
    [1, 2, 4].forEach((v) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = v + '×'; b.setAttribute('aria-pressed', String(v === m.speed));
      b.addEventListener('click', () => { m.speed = v; $$('#mgSpeed button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
      $('#mgSpeed').appendChild(b);
    });
    Object.entries(PRE).forEach(([k, p]) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = p.label; b.setAttribute('aria-pressed', String(k === 'pro'));
      b.addEventListener('click', () => { $$('#mgPresets button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); play(false); m.set(p.o); sync(); play(true); });
      $('#mgPresets').appendChild(b);
    });
    m.set(PRE.pro.o);
    const inp = (id, key) => $(id).addEventListener('input', (e) => { $$('#mgPresets button').forEach((x) => x.setAttribute('aria-pressed', 'false')); play(false); m.set({ [key]: +e.target.value }); sync(); });
    inp('#mgPeri', 'peri'); inp('#mgTA', 'tiltA'); inp('#mgTB', 'tiltB'); inp('#mgQ', 'q');
    $('#mgDF').addEventListener('change', (e) => { play(false); m.set({ friction: e.target.checked }); sync(); });
    $('#mgPlay').addEventListener('click', () => play(!m.running));
    $('#mgReset').addEventListener('click', () => { play(false); m.reset(); });
    sync();
    new ResizeObserver(() => { if (!m.running) m.draw(); }).observe($('#mgCanvas'));
    // pause when scrolled away or the page is hidden, resume when back
    let resume = false;
    const away = (gone) => {
      if (gone && m.running) { resume = true; play(false); }
      else if (!gone && resume && !$('#mergers').hidden) { resume = false; play(true); }
    };
    new IntersectionObserver((e) => away(!e[0].isIntersecting)).observe($('#mgCanvas'));
    document.addEventListener('visibilitychange', () => away(document.hidden));
    return { stop() { resume = false; play(false); }, draw() { m.draw(); }, m };
  })();

  /* ================= Quiz ================= */
  const QUIZ = [
    { q: 'Light from a galaxy at redshift z = 2 left it when the universe was about…', a: ['300 million years old', '3.3 billion years old', '7 billion years old', '10.5 billion years old'], c: 1, e: 'In the Planck 2018 model the universe was ~3.3 billion years old at z = 2, so that light has travelled for ~10.5 billion years. Don’t mix up the age then with the lookback time.' },
    { q: 'A galaxy has z = 3. When its light left, the universe was…', a: ['3 times bigger than now', 'One third of its present size', 'One quarter of its present size', 'The same size, but hotter'], c: 2, e: '1 + z = (size now) / (size then) = 4, so the universe was ¼ of its present size.' },
    { q: 'A galaxy at z = 7 is…', a: ['Moving at 7 times the speed of light', 'Seen as the universe was when it was 1/8 of its present size', 'Exactly 7 billion light-years away', 'Inside the Local Group'], c: 1, e: 'v = cz only works for small z. At large z, redshift measures how much space stretched while the light travelled: 1 + z = 8.' },
    { q: 'Why do the most distant galaxies look small, clumpy and blue?', a: ['Dust makes them blue', 'We see them young, before mergers built big galaxies, while they were full of hot young stars', 'Distance makes everything blue', 'They are made of different elements'], c: 1, e: 'Looking far is looking back. Early galaxies were small pieces still forming stars quickly; big galaxies were assembled later by mergers.' },
    { q: 'Star formation across the universe peaked…', a: ['Today', 'About 10 billion years ago (z ≈ 2), "cosmic noon"', 'In the first million years', 'It has stayed constant'], c: 1, e: 'Galaxies formed stars fastest around z ≈ 2, when quasars were also most common. Today’s rate is roughly 10 times lower.' },
    { q: 'When two spiral galaxies merge, the result is usually…', a: ['A bigger spiral', 'An elliptical galaxy', 'An irregular forever', 'Two separate galaxies'], c: 1, e: 'The orderly disk orbits get scrambled into random orbits; gas is used up in a starburst or blown out.' },
    { q: 'In the collision simulation, why do prograde encounters throw out long tails?', a: ['Prograde galaxies are heavier', 'Stars orbiting the same way as the encounter stay in step with the passing galaxy’s pull for longer', 'Dark matter pushes the stars', 'Retrograde galaxies have no stars'], c: 1, e: 'Tidal forces act longest on stars that move along with the companion, so they are flung out into long tails (Toomre & Toomre 1972).' },
    { q: 'Gravitational lensing by a galaxy cluster measures…', a: ['Only the stars’ mass', 'Only the hot gas', 'The total mass, dark matter included', 'The cluster’s temperature'], c: 2, e: 'Light bends with all the mass along its path. Lensing masses come out far above stars plus gas: evidence for dark matter.' },
  ];
  window.SLQuiz.mount($('#uQuiz'), QUIZ);

  /* ================= Tabs ================= */
  window.SLTabs.init({
    key: 'universe', def: 'lookback',
    onTab(id) { if (id === 'lookback') lookback(); if (id === 'mergers') MG.draw(); else MG.stop(); },
  });
  window.__un = { MG, lookback };
})();
