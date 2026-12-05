# Junchuan Zhao — Personal Homepage

Static academic homepage published with GitHub Pages. It opens on a small 3D music studio, seen
full screen from the front, facing the window: the name on a glass panel with Publications and CV
links, "Read the full page", and "Explore in 3D", which turns to the whole room as a model you can
rotate ("Front view" comes back). In the front view, dragging sideways (or the left and right arrow
keys, a sideways trackpad swipe, a sideways swipe on a phone, or the glass arrows at the two sides
of the room) walks the camera along the room, as far each way as the picture still lands on the
walls and floor. The arrows are always there on touch screens; with a mouse they appear while the
pointer is over the room, and each goes pale at its end of the room. Toward the fireside the camera steps
closer as it goes (the room has no right-hand wall, so from the front view's distance the far end
of the back wall would come into the picture), ending in front of the fireplace and the tree. The first time someone visits, a note above that button says
what it does. Pointing at the name panel opens one line about the research. That last link leads to the regular homepage
below (`#page`), which carries the same content as a plain, readable page under its own masthead.

## The studio

Built with three.js. Every object is modelled in code and every texture is drawn on a canvas,
so the scene needs no 3D model files.

| Object | Opens | What you can do |
| --- | --- | --- |
| Record crate | Publications | Flip through 18 records (newest at the front), filter by area, put one on the turntable to hear its tune (see Music below) |
| Grand piano | Piano | Click keys or play with the keyboard (A–; white keys, W E T Y U O P black keys, Z/X octave). The panel plays the piano's one piece, Gershwin's The Man I Love from a 1920s piano roll (see Music below); out of the holidays "Play my papers" plays every paper as one note, oldest first |
| Microphone | On stage | Performances and covers |
| Corkboard | News | The latest news, pinned as notes |
| Desk and monitor | About | Bio, education, teaching, service, honours, contact. The monitor shows a live spectrogram of whatever is playing |
| Chalkboard easel | Teaching | NUS courses and teaching appointments |
| Review table | Service | Peer review, including ACL ARR, and academic community activities |
| Arc lamp | | Switches day and night (the same as the sun/moon button) |
| Wall frames | Publications | Opens that paper |
| Window | | Steps up to the window to look out (in the holidays, on a snowy village); a second click steps back |
| Radio (on the bookcase) | | Plays or pauses the background music (the same as the music pill); notes rise from it while it plays |

Each of the nine places carries a brass dot; its name appears on hover or keyboard focus, and
stays visible on touch screens. Esc steps back to the overview. Arrow keys flip records while
the crate is open. Sound only starts after a click or key press.

**Phones.** A web page cannot turn a phone sideways by itself (Safari on the iPhone has no
orientation lock at all; Android allows one only in full screen, after a tap), so the studio
adapts to how the phone is held. Held upright, a phone cannot show the whole front view, so it
opens on the 3D view of the whole room, with place buttons in two rows under it; a sideways swipe
turns the room, an upward swipe scrolls the page, and "Front view" faces the window, where a
sideways swipe walks along the room (the walk ends at the fireplace and the tree, before the last
stretch where the camera would have to lunge forward). A button by the day/night switch offers
the sideways view: on Android it goes full screen in landscape (a button next to it leads back
out); on an iPhone it shows a note to turn the phone, and to switch off rotation lock if the screen
stays upright. The first time, that note also shows by itself for a few seconds. Until the visitor
picks a view with the button, turning the phone switches between the two: upright shows the whole
room, sideways faces the window. Turned sideways, or in any window
under 520px tall and wider than it is tall, the studio has its own layout: the room fills the
screen, the name shrinks to one line with its two links, the brass dots replace the place
buttons, "Read the full page" and "Explore in 3D" sit small at the foot, and a panel opens down
the right side with the room moving left to make space, as on a computer. Held upright, a panel
opens as a sheet from the bottom and the close-up shows in the strip above it: the camera stays
where it stands on a computer and the lens widens, rather than stepping back out through the walls.
The
mobile overview fits the room between the name and those controls. The desktop overview fits a larger room silhouette into the available screen. Without WebGL or without
JavaScript the room collapses and the regular page is the homepage.

**Automatic rotation.** The 3D overview slowly sweeps from side to side on phones and computers,
keeping the open side of the room visible. Dragging takes over immediately; the sweep resumes
four seconds after release. The pause button stops it until resumed. Front view and close-ups
stay still, and reduced-motion preferences leave automatic rotation off by default.

The grand has a full 88-key keyboard, its maker's name on the fallboard, a lyre with three
brass pedals, and under the lid a gold plate with copper-wound bass strings, steel trebles,
tuning pins and dampers (drawn by `pianoInteriorTexture()` in `textures.js`). On the music desk is
an open folio of real engraved music, two pages typeset from Mutopia's public-domain LilyPond
sources: Gruber's original 1818 Stille Nacht in the holidays, Joplin's Solace the rest of the year
(`assets/score/`, with a README). Wood surfaces carry a drawn grain in colour and relief, the
speakers a woven cloth, the leather a pebbled grain, the daybed a bouclé and the chimneypiece a
honed limestone.

In the back corner a snake plant stands in a glazed pot on a saucer, and by the chalkboard a bird
of paradise in a white bowl; their leaves are shaped and textured (bands and yellow margins,
veined paddles with a few tears).

The rest of the room is furniture: herringbone parquet, panelled walls, velvet drapes gathered by
brass tie-backs, a worn
rug, a lounge chair and side table, a bookcase with a radio, three opal pendants, a picture
light, a valve amplifier and a metronome on the cabinet, and a ball clock that shows the
visitor's own time. Lamps, valves and halos are lit at night and off by day.

To the right of the studio is a fireside: a limestone fireplace with an old brick firebox, a fire
of charred logs on glowing embers with sparks rising, brass andirons and fender, a stand of fire
irons and a basket of logs; a round mirror and candlesticks on the mantel, a daybed, a round
coffee table and a wool rug. The room's width is
one number, `ROOM.x1` in `props.js`; the fireplace position is `HEARTH`.

### Christmas

From 1 December to 6 January (by the visitor's clock) the room is decorated: a fir tree hung with
glass baubles, gold beads and warm lights under a gold star, with wrapped gifts below; a garland
of fir, cones and berries along the mantel with three knitted stockings on brass holders; a wreath
round the mirror with a velvet bow; a swag of fir with lights over the window and frost on its
panes; old-fashioned bulbs along the cornice; and a tartan throw on the daybed. The greenery is
built from many small cards that each show a drawn fir sprig, so it reads as needles.

The window then looks out on a snowy village at night (or by day, with the room): cottages with
lit windows, smoking chimneys and Christmas lights under their eaves, a lamplit lane with
festoons of bulbs strung from lamp to lamp and wreaths on the posts, a snowy fence, a church, a
lit tree and a snowman in a little square, firs (some wearing lights), hills, the moon, twinkling
stars and snow falling at every depth. Every fifty seconds a sleigh and reindeer cross in front
of the moon, trailing golden sparkles. It is a small 3D world behind the back
wall, drawn only through the window opening (a stencil mask), so it shifts with the camera like a
real view and never shows over the walls. Click the window to step up to it. Out of the holidays
the window shows the city skyline as before.

The rest of the year a tall plant stands where the tree was. The switch is `data-festive` on the
studio header in `index.html`: `auto` (the dates above), `on` or `off`. Add `?festive=on` or
`?festive=off` to the address to preview either way. The decorations are `studio/src/festive.js`,
the view outside `studio/src/snowscape.js`, and their textures `studio/src/wintertex.js`.

### Music

**Background music.** Five piano pieces by Sascha Ende (ende.app, CC BY 4.0; see
`assets/music/README.md`) play softly in turn, on a loop: three gentle ones first, then two
livelier ones. Each visit opens with one of the gentle pieces, a different one each time. Browsers allow no sound until a visitor
has clicked, tapped or pressed a key, so the music starts at the first of those anywhere on the
page (a tap counts once the finger lifts; a click on a link, Tab and Escape do not count) and
fades in over four seconds. Each new piece is credited for a few seconds under the room.

**The music pill.** A small glass pill by the day/night button always shows the music. Before it
starts it reads "Play music" and its play button breathes a few times; while background music
plays it shows moving bars, the piece's name, a pause button and a thin line for how far the piece
has got. One tap pauses or plays. While the piano or a record plays, the pill shows that piece
with a stop button instead, and the background music fades out; it fades back in a moment after
the piece ends or is stopped. It also waits while the visitor plays the piano's keys (it comes back
five seconds after the last key) and while the tab is hidden. The wooden radio on the bookcase
is the same switch in the room, and notes rise from it while the music plays. A visitor who pauses
it stays paused on later visits until they press play. On an upright phone the pill hangs under the day/night button with just the bars and the
button.

All the music is by real composers, played by real people or from real scores. The list of
pieces, and which plays where, is `studio/src/music.js`; the files are in `assets/music/` with a
README listing each source and its terms.

- Piano: one piece, George Gershwin's The Man I Love (1924), as the pianist Adam Carroll recorded
  it for an Ampico reproducing-piano roll in the late 1920s (roll 209613). Terry Smythe scanned
  the roll's holes to MIDI, so every note, pedal and swell is the 1920s performance; the studio
  plays the file exactly as it is (`recording()` in `studio/src/midi.js`), with the keys going down
  as it plays. Sound: a sampled grand (Salamander Grand Piano by Alexander Holm, CC BY 3.0, in
  `assets/piano/`, downloaded only when someone heads for the music; a small synthesised piano
  stands in until then). Out of the holidays the panel also has "Play my papers", which plays
  every paper as one note. **Before publishing:** the roll's MIDI file carries a notice from
  kunstderfuge.com that it may not be republished without permission (non-commercial use only);
  see `assets/music/README.md`.
- Records: Scott Joplin's rags (1899–1909), his concert waltz Bethena and his serenade Solace,
  Charles Hunter's Possum and Taters, and six Christmas carols in their old hymnal or original
  settings, from public-domain scores typeset by the Mutopia Project and turned into MIDI with
  LilyPond. The studio plays the notes as written, at a chosen tempo, with a little human
  unevenness (`performance()` in `midi.js`). Each record plays a piece in its own sound: the grand, an old upright (the grand
  slightly out of tune with itself), an electric piano, a celesta, or a little synth piano. In the
  holidays every third record is a carol. Records play through a vinyl filter: rolled-off lows and
  highs, crackle, and a slow wow in the pitch.
- To add a piece, put a `.mid` file in `assets/music/` and add a line to `PIECES` in `music.js`.
  An `.mp3` also works for a record (an AI-generated track you hold the rights to, say); it plays
  as it is, without the keys moving. Only add music you are free to publish.

## Structure

- `index.html` — page markup; three regions are generated (see below)
- `assets/site.css` — all styles: the studio interface first, then the page (masthead, sections)
- `assets/site.js` — day/night, publication filters and search, copy buttons
- `assets/studio.js` — the built 3D studio (generated; do not edit by hand)
- `studio/src/` — studio source: `props.js` (the room and its furniture), `festive.js` (the
  Christmas decorations), `snowscape.js` (the snowy view from the window), `wintertex.js` (their
  textures, and the leather, bouclé and limestone), `textures.js` (canvas textures: parquet, rugs, marble, cane, flame,
  skyline, record sleeves, wood grain, the inside of the piano), `audio.js` (the sampled grand
  and the other voices, the record filter, and how papers become notes), `midi.js` (reads MIDI
  files and plays them like a person), `music.js` (the pieces and which plays where),
  `bgm.js` (the background music), `panels.js` (side panel), `main.js`
  (camera, lighting, hotspots, interaction), `index.js` (entry and the holiday switch)
- `assets/publications.json` — publication data
- `scripts/render_publications.py` — standard-library renderer for the publication regions
- `assets/img/thumbs/` — web-sized paper figures; `assets/img/` keeps the full-size originals
- `assets/files/` — CV
- `assets/piano/` — the piano samples (CC BY 3.0, credited in its README)
- `assets/music/` — the pieces, as MIDI files, with a README of their sources and terms
- `assets/score/` — the engraved pages on the piano's music desk, with a README of their sources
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
- The front view: `FRONT` in `main.js` (where the eye stands, where it looks, the lens);
  `frontFit()` steps back just far enough that the room fills the screen edge to edge.
- The 3D overview: `VIEWS.home` (wide screens, fairly square-on) and `VIEWS.homeNarrow`
  (phones, along the room's length). `frameHomeRoom()` centres the room on the screen.

## Updating publications

Edit `assets/publications.json`, then run:

```bash
python3 scripts/render_publications.py
```

This rewrites three regions of `index.html`:

- `DATA` — the records the studio reads (crate, turntable, and the papers' tune)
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
