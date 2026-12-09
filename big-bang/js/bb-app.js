/* Big Bang — bb-app.js: tabs, theme redraws and quiz (the interactives live in bb-cosmo.js) */
(function () {
  'use strict';
  const QUIZ = [
    { q: 'Where did the Big Bang happen?', a: ['At the centre of the universe', 'Near the Milky Way', 'Everywhere: all of space was in it', 'At the edge of the universe'], c: 2, e: 'Space itself expanded from a hot, dense state everywhere at once. Every galaxy sees the others receding, so there is no centre.' },
    { q: 'The cosmic microwave background was emitted at ~3000 K but is 2.7 K today because…', a: ['It lost energy hitting dust', 'Expansion stretched its wavelengths ~1100×', 'It was always 2.7 K', 'Stars absorbed it'], c: 1, e: 'T falls as 1/a: the universe has grown ~1100× since recombination, so 3000 K → 2.7 K.' },
    { q: 'Why is about 25% of ordinary matter helium?', a: ['Stars made it all', 'In the first minutes, almost every neutron (about 1 per 7 protons) ended up in helium-4', 'Helium is the most stable element', 'It came from the Sun'], c: 1, e: 'Y = 2(n/p)/(1 + n/p) = 2(1/7)/(8/7) = 0.25.' },
    { q: 'What does dark energy do?', a: ['Holds galaxies together', 'Makes the expansion speed up', 'Slows the expansion', 'Makes up the CMB'], c: 1, e: 'Its density stays constant as space grows while matter thins out, so about 6 billion years ago it began to speed up the expansion.' },
    { q: 'Roughly what is our universe made of?', a: ['90% stars, 10% gas', '5% ordinary matter, 27% dark matter, 68% dark energy', '50% dark matter, 50% ordinary matter', '68% ordinary matter, 32% dark energy'], c: 1, e: 'Planck 2018: 4.9% ordinary, 26.8% dark matter, 68.3% dark energy.' },
    { q: 'If the universe had lots of matter and no dark energy (Ω_m = 3), it would…', a: ['Expand faster forever', 'Expand forever, slowing', 'Stop expanding and collapse in a Big Crunch', 'Stay the same size'], c: 2, e: 'Enough gravity halts the expansion and pulls everything back together.' },
    { q: 'Why does the age of the oldest stars matter for the Big Bang model?', a: ['It doesn’t', 'No star can be older than the universe, so their ages (~12–13 billion years) are a check on the 13.8-billion-year age', 'Old stars make the background radiation', 'They set the value of dark energy'], c: 1, e: 'Globular-cluster turnoffs and cool white dwarfs give ages that fit just inside the age from the expansion: an independent cross-check.' },
  ];
  window.SLQuiz.mount(document.getElementById('bQuiz'), QUIZ);
  const B = window.BBCosmo;
  window.SLTabs.init({ key: 'bigbang', def: 'expansion', onTab(id) { B.show(id); } });
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', B.redraw);
  new MutationObserver(B.redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
