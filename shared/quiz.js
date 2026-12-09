/* Stellar Life — shared/quiz.js: one-question-at-a-time quiz with explanations.
 * SLQuiz.mount(box, questions) — questions: [{ q, a: [answers], c: index of the right one, e: why }].
 * Answer order is shuffled per question (seeded, so it is stable until Restart).
 */
(function (global) {
  'use strict';
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function mount(box, QUIZ) {
    if (!box) return;
    let qi = 0, score = 0, answered = false, seed = 1;
    const id = box.id || 'quiz';
    const order = (i, n) => { const r = rng(i * 31 + seed * 101), a = Array.from({ length: n }, (_, k) => k); for (let k = n - 1; k > 0; k--) { const j = (r() * (k + 1)) | 0; [a[k], a[j]] = [a[j], a[k]]; } return a; };
    function render() {
      if (qi >= QUIZ.length) {
        const f = score / QUIZ.length;
        box.innerHTML = `<div class="card"><p class="progress">Done</p><h3>${score} / ${QUIZ.length}</h3><p class="muted">${f >= 0.85 ? 'Excellent.' : f >= 0.65 ? 'Solid. Review the ones you missed.' : 'Work back through the tabs, then try again.'}</p><div class="actions"><button class="btn btn-primary" type="button" data-q="restart">Restart</button></div></div>`;
        box.querySelector('[data-q=restart]').addEventListener('click', () => { qi = 0; score = 0; seed++; render(); });
        return;
      }
      const q = QUIZ[qi]; answered = false;
      box.innerHTML = `<form class="card" novalidate><p class="progress">Question ${qi + 1} of ${QUIZ.length} · score ${score}</p>
        <fieldset><legend>${q.q}</legend>${order(qi, q.a.length).map((i) => `<label class="opt"><input type="radio" name="${id}-a" value="${i}"> ${q.a[i]}</label>`).join('')}</fieldset>
        <p class="err" hidden>Pick an answer first.</p><p class="fb" aria-live="polite" hidden></p>
        <div class="actions"><button class="btn btn-primary" type="submit">Check</button></div></form>`;
      const f = box.querySelector('form'), err = f.querySelector('.err'), fb = f.querySelector('.fb'), btn = f.querySelector('button[type=submit]');
      f.addEventListener('change', () => { err.hidden = true; });
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        if (answered) { qi++; render(); box.querySelector('legend, h3').scrollIntoView({ block: 'nearest' }); return; }
        const sel = f.querySelector('input:checked'); if (!sel) { err.hidden = false; return; }
        answered = true; const p = +sel.value, ok = p === q.c; if (ok) score++;
        f.querySelectorAll('.opt').forEach((o) => { const inp = o.querySelector('input'), i = +inp.value; if (i === q.c) o.classList.add('right'); else if (i === p) o.classList.add('wrong'); inp.disabled = true; });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${q.e}`;
        btn.textContent = qi === QUIZ.length - 1 ? 'See score' : 'Next question';
      });
    }
    render();
  }
  global.SLQuiz = { mount };
})(window);
