/* Stellar Life — shared/cosmo.js
 * Flat ΛCDM with radiation, Planck 2018-like (H0 = 67.7 km/s/Mpc, Ωm = 0.31, Ωr = 9.1e-5).
 * Ages and distances by integrating da / (a H(a)). Used by the Universe and Big Bang pages.
 */
(function (global) {
  'use strict';
  const COS = { H0: 67.7, Om: 0.31, Or: 9.1e-5 };
  const TH = 977.79 / COS.H0;                       // Hubble time 1/H0 in Gyr (1 kpc/(km/s) = 977.79 Myr)
  const E = (a) => Math.sqrt(COS.Or / (a * a * a * a) + COS.Om / (a * a * a) + (1 - COS.Om - COS.Or));
  // cosmic time at scale factor a (Gyr); substitution a' = a x² keeps the a → 0 end accurate
  function ageAt(a) { const n = 2000; let s = 0; for (let i = 0; i < n; i++) { const x = (i + 0.5) / n, aa = a * x * x; s += 2 * x * a / n / (aa * E(aa)); } return s * TH; }
  // comoving distance to redshift z, in billions of light-years (c/H0 = TH in Gly)
  function comoving(z) { const n = 2000; let s = 0; for (let i = 0; i < n; i++) { const zz = (i + 0.5) / n * z; s += 1 / E(1 / (1 + zz)) * z / n; } return s * TH; }
  const AGE0 = ageAt(1);
  // scale factor at cosmic time t (Gyr), by bisection in log a
  function aAt(tGyr) { let lo = -12, hi = 0.5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (ageAt(Math.pow(10, m)) < tGyr) lo = m; else hi = m; } return Math.pow(10, (lo + hi) / 2); }
  // critical density ρc = 3H0² / 8πG (kg/m³)
  const H0SI = COS.H0 * 1e3 / 3.0857e22, RHO_C = 3 * H0SI * H0SI / (8 * Math.PI * 6.6743e-11);
  global.SLCosmo = { COS, TH, E, ageAt, comoving, aAt, AGE0, RHO_C };
})(window);
