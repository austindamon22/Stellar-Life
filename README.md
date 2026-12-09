# Stellar Life

Interactive astronomy built from real physics. Watch a star live and die, cut it open to see its fusion shells at their true size, fly around a ray-traced black hole, explore the Milky Way in 3D, and rewind the universe to its first minutes.

No build step and no dependencies: plain HTML, CSS and JavaScript (WebGL for the 3D views, with fallbacks).

## Sections

| Section | What's in it |
|---|---|
| **Life of a Star** (`stars/`) | Birth-mass slider and every life path; GPU cutaway with true-scale layers; fusion chains; how gold and platinum are made; H-R diagram; spacetime and time dilation; black hole camera; star clusters; the distance ladder; star birth; novae, supernovae and mergers; calculators; quiz |
| **Black holes** (`blackholes/`) | What they are, feeding and quasars, mergers and gravitational waves, Hawking radiation and frontiers; quiz |
| **Galaxies** (`galaxies/`) | The Milky Way in 3D; rotation curve and dark matter; weighing Sgr A*; galaxy types and distances; Hubble's law; active galaxies and the unified model; quiz |
| **The Universe of Galaxies** (`universe/`) | Redshift and lookback time; galaxy collisions and how galaxies grew; quiz |
| **The Big Bang** (`big-bang/`) | Expansion with no centre; build a universe (Friedmann); the cosmic microwave background; Big Bang helium; timeline; big questions; quiz |
| **Life in the Universe** (`life/`) | Habitable zones with real planets; the Drake equation; where to look in the Solar System; quiz |
| **Earth** (`solar-system/earth/`) | Interior and seismic waves, plate tectonics, volcanoes, water, air and magnetic field, the Moon and seasons |
| **Small bodies** (`solar-system/small-bodies/`) | Asteroids and Kirkwood gaps, comets, Kuiper belt and Oort cloud, impacts, meteors |
| **Tools of Astronomy** (`tools/`) | Spectroscopy and telescope optics |
| **Missions & Telescopes** (`missions/`) | 38 missions: wavelength filter, atmosphere, orbits, mirrors, timeline, detectors |

Sources and model simplifications are listed on the site's [Sources page](sources.html).

## Run it locally

Open `index.html` in a browser.

## Publish with GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. The site appears at `https://<username>.github.io/<repository>/`.

## Layout

```
index.html          home page
sources.html        sources and simplifications
stars/              Life of a Star (index.html + js/)
blackholes/         Black holes
galaxies/           Galaxies (Milky Way, types, active galaxies)
universe/           The Universe of Galaxies
big-bang/           The Big Bang
life/               Life in the Universe
solar-system/       Earth, small bodies
tools/, missions/   Tools of Astronomy, Missions & Telescopes
shared/             style.css (tokens, light/dark), tabs.js, quiz.js, cosmo.js
```

## License

MIT. See `LICENSE`.
