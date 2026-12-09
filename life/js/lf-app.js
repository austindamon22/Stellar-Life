/* Life — lf-app.js: tabs and quiz (the interactives live in lf-life.js) */
(function () {
  'use strict';
  const QUIZ = [
    { q: 'The habitable zone is the range of distances where…', a: ['Life definitely exists', 'Liquid water could exist on a planet\'s surface', 'A planet has an atmosphere', 'Stars can form'], c: 1, e: 'It\'s about temperature: not so hot that water boils away, not so cold it freezes. Venus, well inside the inner edge, is not habitable.' },
    { q: 'Around a red dwarf, the habitable zone is…', a: ['Farther out than around the Sun', 'Much closer in, because the star is dim', 'The same as around the Sun', 'Nonexistent'], c: 1, e: 'Its edges scale as √L. A star 1/400 as bright has its zone 1/20 as far away, close enough that planets usually become tidally locked.' },
    { q: 'Why are A-type stars poor places to look for complex life?', a: ['Their planets are too cold', 'They live only ~1 billion years, less than life on Earth took to get complex', 'They have no planets', 'They are too far away'], c: 1, e: 'Earth needed ~4 billion years to produce animals. A 2 M☉ star leaves the main sequence after ~1 billion.' },
    { q: 'Which Drake-equation terms have we actually measured?', a: ['All of them', 'Star formation rate, fraction of stars with planets, and habitable planets per system', 'Only L', 'None of them'], c: 1, e: 'Kepler and other surveys pinned down planets. How often life, intelligence and technology arise is still unknown.' },
    { q: 'Why is Enceladus a target in the search for life?', a: ['It has a thick oxygen atmosphere', 'It sprays a salty, organic-rich subsurface ocean into space', 'It is in the Sun\'s habitable zone', 'Fossils were found there'], c: 1, e: 'Cassini sampled the plumes: water, salts, organics and molecular hydrogen, a possible energy source for microbes.' },
  ];
  window.SLQuiz.mount(document.getElementById('lQuiz'), QUIZ);
  window.SLTabs.init({ key: 'life', def: 'hz', onTab(id) { window.LFLife.show(id); } });
})();
