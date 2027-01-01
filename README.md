# Biblical Earth

An interactive atlas of biblical Israel with a navigable 3D Jerusalem. Run `npm ci` and `npm run portable`, then open `portable/Biblical Earth.html` in a modern browser for the complete offline version. It has no map service, API key, or network dependency. Study progress and bookmarks are stored in the current browser profile; moving the file or changing browsers can give it a different storage area.

## Jerusalem in 3D

With Jerusalem selected, press **3D** or keep zooming in over the city after the detailed plan appears. Manual zoom enters 3D; the automatic transitions between study stops stay in 2D. **2D map** or Escape restores the atlas and lesson. In Orbit, you can also zoom out past the city to return.

- **Orbit:** drag to turn, right-drag or Shift-drag to pan, pinch or scroll to zoom. **Viewpoints** takes you to 12 landmarks. Select any floating label to see its notes and focus the camera.
- **Fly:** double-click or double-tap the landscape to descend. Drag to look around. Move with **W A S D**, change altitude with **Q / E**, and hold Shift to speed up. Touch devices show a directional pad. Use Reset for the overview.

The Three.js scene requires WebGL 2 and runs offline. `src/city/` contains the local elevation grid, geometry, presets, and camera controller. The grid uses smoothed modern GLO-30 elevations. Sites use course coordinates, with the platform aligned to the classroom plan. The late Second Temple scene is illustrative: the wall circuit, architecture, streets, vegetation and house placements do not represent verified archaeological footprints. The 2D plan retains sites from other eras.

## Development

Use Node 22.12+ and `npm ci`, then `npm run dev`. `npm run build` generates the web edition in `dist/`. `npm run portable` also writes the single HTML edition. `npm test` builds it and exercises it offline with Playwright Chromium (`npx playwright install chromium` if needed).

- `src/map.js` — Canvas renderer, gesture handling, zoom-dependent labels and feature selection.
- `src/paths.js` — schematic routes, rivers, valleys and Jerusalem features redrawn with reference to the class sheets. Lines are generalized for teaching, not GPS tracks. The city plan combines periods, including the present walls. The shapes of Hula and the southern Dead Sea illustrate earlier water coverage rather than present shorelines.
- `src/atlas.js`, `src/field-notes.js` and `src/locations.json` — normalized course pins, additional places from the sheets, study summaries and context. Debated sites and variant identifications are retained. An unrelated out-of-area pin, an unnamed path and a duplicate city overview pin are omitted.
- `src/guide.js` — 10 course units and a supplementary climate and water study. The references are reading prompts, not a Bible translation. The summaries are study aids, not verbatim lectures.
- `public/notes` and `public/sheets` — optional, untracked copies of the 24 original PDFs from Dr. Roy E. Beacham’s 2026 Bible Geography course, Central Baptist Theological Seminary. **For personal study; do not publish or redistribute the course materials without permission.** A fresh clone works without the handouts. Both builds include any PDFs you add locally. To enable source links, place `0.pdf` through `11.pdf` in each folder in course order and restart the dev server or rebuild.

## Rebuilding the assets (optional)

Everything needed by the app is already generated. To reimport the materials, put the two supplied 2024 KMZs in a source directory with the unzipped `maps/` and `notes/` folders. Run `python scripts/import.py <source-directory>` from the project root. The numbered files are indexed in original filename order.

For new artwork, install Python with `numpy scipy pillow tifffile imagecodecs`. Run `python scripts/terrain.py <cache-directory>` and `python scripts/jerusalem.py <cache-directory>` to download raw elevation rasters and paint the regional relief and local contours. The regional script needs several GB of memory. `python scripts/illustrations.py` generates the original interpretive scenes. Rebuild the app after asset changes.

Relief produced using Copernicus WorldDEM-30 and WorldDEM-90 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved. [Copernicus DEM](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM). The shaded relief uses modern surface elevations, stylized color and generalized contours, not a reconstruction of ancient topography. See `public/notices.txt` for the font and icon licenses.
