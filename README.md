# Junchuan Zhao — Personal Homepage

Static academic homepage published with GitHub Pages. It opens on a small 3D music studio:
the room, the name, direct Publications and CV links, and "Read the full page". That last link leads to the regular homepage
below (`#page`), which carries the same content as a plain, readable page under its own masthead.

## The studio

Built with three.js. Every object is modelled in code and every texture is drawn on a canvas,
so the scene needs no 3D model files.

| Object | Opens | What you can do |
| --- | --- | --- |
| Record crate | Publications | Flip through 18 records (newest at the front), filter by area, put one on the turntable to hear its phrase |
| Grand piano | Piano | Click keys or play with the keyboard (A–; white keys, W E T Y U O P black keys, Z/X octave). "Play my papers" plays every paper as one note, oldest first |
| Microphone | On stage | Performances and covers |
| Corkboard | News | The latest news, pinned as notes |
| Desk and monitor | About | Bio, education, teaching, service, honours, contact. The monitor shows a live spectrogram of whatever is playing |
| Chalkboard easel | Teaching | NUS courses and teaching appointments |
| Review table | Service | Peer review, including ACL ARR, and academic community activities |
| Arc lamp | | Switches day and night (the same as the sun/moon button) |
| Wall frames | Publications | Opens that paper |

Each of the seven places carries a brass dot; its name appears on hover or keyboard focus, and
stays visible on touch screens. Esc steps back to the overview. Arrow keys flip records while
the crate is open. Sound only starts after a click or key press. Phones get place
buttons arranged in two rows, and one finger scrolls the page (two fingers turn the room). The
mobile overview fits the room between the name and those controls. The desktop overview fits a larger room silhouette into the available screen. Without WebGL or without
JavaScript the room collapses and the regular page is the homepage.

The rest of the room is furniture: herringbone parquet, panelled walls, velvet drapes, a worn
rug, a lounge chair and side table, a bookcase with a radio, three opal pendants, a picture
light, a valve amplifier and a metronome on the cabinet, and a ball clock that shows the
visitor's own time. Lamps, valves and halos are lit at night and off by day.

## Structure

- `index.html` — page markup; three regions are generated (see below)
- `assets/site.css` — all styles: the studio interface first, then the page (masthead, sections)
- `assets/site.js` — day/night, publication filters and search, copy buttons
- `assets/studio.js` — the built 3D studio (generated; do not edit by hand)
- `studio/src/` — studio source: `props.js` (the room and its furniture), `textures.js` (canvas
  textures: parquet, rug, marble, cane, skyline, record sleeves), `audio.js` (the synthesised
  piano and how papers become notes), `panels.js` (side panel), `main.js` (camera, lighting,
  hotspots, interaction), `index.js` (entry)
- `assets/publications.json` — publication data
- `scripts/render_publications.py` — standard-library renderer for the publication regions
- `assets/img/thumbs/` — web-sized paper figures; `assets/img/` keeps the full-size originals
- `assets/files/` — CV
- `danny-musician/` — the standalone music site

## Local preview

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/`. The site uses `.nojekyll`; GitHub Pages serves the files
as they are.

## Changing the studio

```bash
cd studio
npm install
npm run build      # writes ../assets/studio.js
npm run watch      # rebuilds on save
```

Use `npm ci` in place of `npm install` to reproduce the versions in the lockfile.

Commit `assets/studio.js` together with the source. `studio/node_modules` is ignored.

Where things are, when you want to change them:

- Wall, wood, leather and velvet colours: `makeMaterials()` in `props.js`.
- A piece of furniture: its `build…()` function in `props.js`; `main.js` adds it to the scene.
- Anything that should glow at night: make its material with `lampMat()` and add `halo()`;
  both register with `M.fx`, and `applyLight()` in `main.js` fades them with the mode.
- The brass dots: the `LABELS` list at the top of `main.js` (which place, and where in the room).
- Night and day lighting: the `MODES` table in `main.js`.

## Updating publications

Edit `assets/publications.json`, then run:

```bash
python3 scripts/render_publications.py
```

This rewrites three regions of `index.html`:

- `DATA` — the records the studio reads (crate, turntable, the tune, the score on the piano)
- `SELECTED` — the figure cards under "Selected publications": one card per row, all alike,
  in the order given by `selected`
- `PUBLICATIONS` — the full list, grouped by year

The studio picks up new papers automatically; no rebuild is needed.

## News

News is one list, `<ul class="news">` inside `.news-panel` in `index.html`, newest first. The
panel shows the first few items and scrolls for the rest, so add a new `<li>` at the top and
leave the older ones in place. The studio's corkboard pins the first six items (it uses each
item's `data-note` as the short text), and its side panel shows the whole list.

Keep entries in the desired order within each year; years render newest first. Each entry has
a stable `id`, `title`, `authors`, `conference`, `venue`, `year`, `category` and `links`.
Categories can be a string or a list using `speech`, `music`, `human` and `affective`.
Authors may use `<b>` for emphasis; keep `*` and `†`. Your role (first, co-first,
corresponding or co-author) is read from these markers and shown on the records and in the list.
Link keys are `pdf` (Paper), `page` (Demo), `code` and `data`.

Optional fields:

- `selected` — a number (1, 2, 3, …) puts the paper in the Selected cards in that order; the
  last three selected papers with figures also hang on the studio wall
- `image` — a figure in `assets/img/thumbs/` for the card and the wall frame
- `short` — the paper's short name, when the title has no "Name:" prefix. A selected paper
  with no short name shows its whole title on the card, set smaller.
- `blurb` — one plain sentence for the Selected card and the record. Without one, a card with
  a short name shows the full title there.
- `summary` — a collapsible overview in the list
- `bibtex` — a citation (use JSON `\n` escapes for line breaks)
- `new` — a New badge, on the list and on the record sleeve

To make a thumbnail from a full-size figure, save it about 1200 px wide as WebP into
`assets/img/thumbs/`.

To inspect the generated fragments without changing the homepage:

```bash
python3 scripts/render_publications.py --output /tmp/danny-publications.html
```
