# The Music House

The homepage at the site root: a New York loft at Christmas, one room per part of the page. Everything it loads at
run time lives in `../house/`; this folder holds what makes it.

- `app/` — the page itself (three.js). `npm install && npm run build` writes `../house/house.js`.
  The markup and styles are in the site's root `index.html`.
- `blender/` — the scripts that build the rooms in Blender, bake their light (night, and `daylight.py` for day),
  and export the house (`webexport.py`), the pets and the kitchen's flowers (`hydrangea.py`).
- `tools/` — helpers for the export: denoising the light maps, the walkable floor for the pets, and
  `daycolors.py`, which carries the daytime corner colours onto the house's vertices (with `app/dumpverts.mjs`).

Page content (news, papers, honours, about) is in `../house/scene.json` under `content`.
The previous homepage (the music studio) is kept on the branch `studio-before-music-house`.
