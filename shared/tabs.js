/* Stellar Life — shared/tabs.js: tab controller for pages with one .tabs tablist.
 * SLTabs.init({ key, def, onTab }) — key namespaces localStorage, def is the default tab id,
 * onTab(id) runs after each switch. Also fires 'sl:tab' (detail.id) on document.
 * ARIA tabs, arrow/Home/End keys, hashchange, history.replaceState, phone tab-bar fades,
 * and <a class="tab-link" href="#id" data-scroll="blockId"> links between tabs.
 */
(function (global) {
  'use strict';
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const smooth = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function init(o) {
    const tabs = $$('.tabs [role=tab]'), bar = document.querySelector('.tabs');
    const store = { get(k) { try { return localStorage.getItem(o.key + '-' + k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(o.key + '-' + k, v); } catch (e) { /* unavailable */ } } };
    let current = null;
    const valid = (id) => tabs.some((t) => t.getAttribute('aria-controls') === id);
    function tabSync() {
      if (!bar) return;
      const max = bar.scrollWidth - bar.clientWidth, more = bar.clientWidth > 0 && max > 2;
      bar.classList.toggle('fade-l', more && bar.scrollLeft > 2);
      bar.classList.toggle('fade-r', more && bar.scrollLeft < max - 2);
    }
    function tabReveal() {
      if (!bar) return;
      const t = tabs.find((x) => x.getAttribute('aria-selected') === 'true');
      if (t && bar.scrollWidth > bar.clientWidth + 2) {
        const b = bar.getBoundingClientRect(), r = t.getBoundingClientRect(), m = 40;
        let to = bar.scrollLeft;
        if (r.left < b.left + m) to += r.left - b.left - m;
        else if (r.right > b.right - m) to += r.right - b.right + m;
        if (to !== bar.scrollLeft) bar.scrollTo({ left: to, behavior: smooth() ? 'smooth' : 'auto' });
      }
      tabSync();
    }
    function show(id, focus) {
      tabs.forEach((t) => { const on = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; if (on && focus) t.focus(); });
      current = id; store.set('tab', id);
      if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
      if (o.onTab) o.onTab(id);
      document.dispatchEvent(new CustomEvent('sl:tab', { detail: { id } }));
      tabReveal();
    }
    if (bar) { bar.classList.add('tabs-fade'); bar.addEventListener('scroll', tabSync, { passive: true }); addEventListener('resize', tabReveal); }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t.getAttribute('aria-controls')));
      t.addEventListener('keydown', (e) => {
        const n = tabs.length; let j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % n; if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
        if (e.key === 'Home') j = 0; if (e.key === 'End') j = n - 1;
        if (j !== null) { e.preventDefault(); show(tabs[j].getAttribute('aria-controls'), true); }
      });
    });
    addEventListener('hashchange', () => { const h = location.hash.slice(1); if (valid(h) && h !== current) show(h); });
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a.tab-link'); if (!a) return;
      const id = (a.getAttribute('href') || '').slice(1); if (!valid(id)) return;
      e.preventDefault(); show(id);
      const to = document.getElementById(a.dataset.scroll || '') || document.getElementById(id);
      requestAnimationFrame(() => to.scrollIntoView({ behavior: smooth() ? 'smooth' : 'auto', block: 'start' }));
    });
    const h = location.hash.slice(1), s = store.get('tab');
    show(valid(h) ? h : valid(s) ? s : o.def);
    return { show, current: () => current };
  }
  global.SLTabs = { init };
})(window);
