// Reading standard MIDI files, and turning their notes into timed events for the piano.
//
// performance() is for files typeset from scores, which come out stiff: it takes the liberties a
// player takes (tune on top a little louder, after-beat chords lighter, a hair of unevenness in
// time and touch, a slight broadening into the last chord).
// recording() is for files that already are a performance, like a scanned piano roll: it plays
// every note, pedal and swell exactly where the file has them and adds nothing.

export function parseMidi(buffer) {
  const d = new DataView(buffer);
  let p = 0;
  const tag = () => String.fromCharCode(d.getUint8(p), d.getUint8(p + 1), d.getUint8(p + 2), d.getUint8(p + 3));
  if (tag() !== 'MThd') throw new Error('not a MIDI file');
  const headLen = d.getUint32(p + 4); p += 8;
  const ntrks = d.getUint16(p + 2), division = d.getUint16(p + 4);
  if (division & 0x8000) throw new Error('SMPTE time is not supported');
  p += headLen;
  const tracks = [];
  for (let k = 0; k < ntrks && p < d.byteLength; k++) {
    const id = tag(), len = d.getUint32(p + 4); p += 8;
    const end = p + len;
    if (id !== 'MTrk') { p = end; continue; }
    const events = [];
    let tick = 0, status = 0;
    const vlq = () => { let v = 0, b; do { b = d.getUint8(p++); v = (v << 7) | (b & 0x7f); } while (b & 0x80); return v; };
    while (p < end) {
      tick += vlq();
      let b = d.getUint8(p);
      if (b & 0x80) { status = b; p++; } else b = status;
      const type = status & 0xf0, ch = status & 0x0f;
      if (status === 0xff) {
        const meta = d.getUint8(p++), n = vlq();
        if (meta === 0x51) events.push({ tick, kind: 'tempo', us: (d.getUint8(p) << 16) | (d.getUint8(p + 1) << 8) | d.getUint8(p + 2) });
        else if (meta === 0x58) events.push({ tick, kind: 'meter', num: d.getUint8(p), den: 2 ** d.getUint8(p + 1) });
        p += n;
        if (meta === 0x2f) break;
      } else if (status === 0xf0 || status === 0xf7) {
        p += vlq();
      } else if (type === 0x90 || type === 0x80) {
        const note = d.getUint8(p), vel = d.getUint8(p + 1); p += 2;
        events.push({ tick, kind: type === 0x90 && vel > 0 ? 'on' : 'off', ch, note, vel });
      } else if (type === 0xb0) {
        const cc = d.getUint8(p), val = d.getUint8(p + 1); p += 2;
        if (cc === 64) events.push({ tick, kind: 'pedal', ch, down: val >= 64 });
        else if (cc === 67) events.push({ tick, kind: 'soft', ch, down: val >= 64 });
      } else if (type === 0xc0 || type === 0xd0) {
        p += 1;
      } else {
        p += 2;
      }
    }
    p = end;
    tracks.push(events);
  }
  return { division, tracks };
}

function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// The notes of a file as on/off ticks (held on under the sustain pedal), and a clock for them.
function noteList(midi, bpm) {
  const { division, tracks } = midi;
  const all = tracks.flat();
  const tempos = all.filter((e) => e.kind === 'tempo').sort((a, b) => a.tick - b.tick);
  if (!tempos.length || tempos[0].tick > 0) tempos.unshift({ tick: 0, us: 500000 });
  const scale = bpm ? (60e6 / tempos[0].us) / bpm : 1;
  // ticks to seconds through the tempo map
  const marks = [];
  let sec = 0;
  tempos.forEach((m, i) => { if (i) sec += ((m.tick - tempos[i - 1].tick) / division) * (tempos[i - 1].us / 1e6) * scale; marks.push({ tick: m.tick, sec, us: m.us }); });
  const toSec = (tick) => { let m = marks[0]; for (const x of marks) { if (x.tick <= tick) m = x; else break; } return m.sec + ((tick - m.tick) / division) * (m.us / 1e6) * scale; };

  // pair note-ons with their note-offs; hold notes under the sustain pedal
  const notes = [], softs = [];
  tracks.forEach((events) => {
    const open = new Map(), pedal = new Map(), soft = new Map();
    const sorted = [...events].sort((a, b) => a.tick - b.tick || (a.kind === 'off' ? -1 : 1));
    const pedalUps = [];
    sorted.forEach((e) => {
      if (e.kind === 'pedal') { if (e.down) pedal.set(e.ch, e.tick); else if (pedal.has(e.ch)) { pedalUps.push([e.ch, pedal.get(e.ch), e.tick]); pedal.delete(e.ch); } }
      if (e.kind === 'soft') { if (e.down) soft.set(e.ch, e.tick); else if (soft.has(e.ch)) { softs.push([soft.get(e.ch), e.tick]); soft.delete(e.ch); } }
    });
    sorted.forEach((e) => {
      const key = `${e.ch}:${e.note}`;
      if (e.kind === 'on') {
        if (open.has(key)) { const o = open.get(key); notes.push({ ...o, off: e.tick }); }
        open.set(key, { on: e.tick, note: e.note, vel: e.vel, ch: e.ch });
      } else if (e.kind === 'off' && open.has(key)) {
        const o = open.get(key); open.delete(key);
        let off = e.tick;
        const held = pedalUps.find(([ch, a, b]) => ch === e.ch && a <= off && off < b);
        if (held) off = held[2];
        notes.push({ ...o, off });
      }
    });
  });
  notes.sort((a, b) => a.on - b.on || b.note - a.note);
  const softAt = (tick) => softs.some(([a, b]) => a <= tick && tick < b);
  return { notes, toSec, softAt, division, all };
}

// A recorded performance, played as it is. The roll's own dynamics sit in a narrow band of MIDI
// velocities, so they are spread over the sampled piano's range; the soft pedal takes a little off.
export function recording(midi, { lo = null, hi = null } = {}) {
  const { notes, toSec, softAt } = noteList(midi, null);
  if (!notes.length) return { events: [], duration: 0 };
  const vels = notes.map((n) => n.vel).sort((a, b) => a - b);
  const v0 = lo ?? vels[Math.floor(vels.length * 0.02)], v1 = hi ?? vels[vels.length - 1];
  const times = notes.map((n) => toSec(n.on));
  const events = notes.map((n, i) => {
    const t = times[i], end = toSec(n.off);
    const x = Math.max(0, Math.min(1, (n.vel - v0) / Math.max(1, v1 - v0)));
    let v = 0.32 + 0.56 * x;
    if (softAt(n.on)) v *= 0.86;
    // the tune is the top note of whatever is struck within 40 ms
    let top = true;
    for (let j = i - 1; j >= 0 && t - times[j] < 0.04; j--) if (notes[j].note > n.note) { top = false; break; }
    for (let j = i + 1; j < notes.length && times[j] - t < 0.04; j++) if (notes[j].note > n.note) { top = false; break; }
    const part = top && n.note >= 60 ? 'melody' : n.note < 48 ? 'bass' : 'chord';
    return { t, midi: n.note, velocity: v, length: Math.max(0.05, end - t), part };
  });
  const duration = events.reduce((m, e) => Math.max(m, e.t + e.length), 0) + 1.2;
  return { events, duration };
}

// opts.bpm: the quarter-note tempo to play at (the file's own tempo changes keep their proportions).
export function performance(midi, { bpm = null, seed = 7, transpose = 0 } = {}) {
  const { notes, toSec, division, all } = noteList(midi, bpm);
  const meter = all.find((e) => e.kind === 'meter') || { num: 4, den: 4 };
  const barTicks = division * 4 * (meter.num / meter.den);
  if (!notes.length) return { events: [], duration: 0 };

  // the shape of each moment: which note is on top, which is the bass, which chords are after-beats
  const groups = new Map();
  notes.forEach((n) => { const g = groups.get(n.on) || []; g.push(n); groups.set(n.on, g); });
  const rand = rng(seed);
  const lastOn = notes[notes.length - 1].on;
  const endSec = toSec(lastOn);
  const events = [];
  groups.forEach((g, tick) => {
    const top = Math.max(...g.map((n) => n.note)), bottom = Math.min(...g.map((n) => n.note));
    const onBeat = tick % division === 0, downbeat = tick % barTicks === 0;
    const chordy = g.length >= 3;
    g.forEach((n) => {
      let v = 0.24 + 0.48 * (n.vel / 127);
      if (n.note === top && g.length > 1) v += 0.07;
      if (downbeat) v += 0.04; else if (!onBeat && chordy && n.note !== top) v -= 0.07;
      if (n.note === bottom && n.note < 52) v += 0.03;
      v *= 0.95 + rand() * 0.1;
      let t = toSec(n.on), end = toSec(n.off);
      // broaden the last few seconds a little
      const slow = (x) => { const over = x - (endSec - 3); return over > 0 ? x + over * over * 0.06 : x; };
      t = slow(t); end = slow(end);
      const part = n.note === top && g.length >= 1 && n.note >= 60 ? 'melody' : n.note === bottom && n.note < 52 ? 'bass' : 'chord';
      events.push({ t: Math.max(0, t + (rand() - 0.5) * 0.012), midi: n.note + transpose, velocity: Math.max(0.08, Math.min(1, v)), length: Math.max(0.06, (end - t) * 0.96 + (n.on === lastOn ? 1.6 : 0)), part });
    });
  });
  events.sort((a, b) => a.t - b.t);
  const duration = events.reduce((m, e) => Math.max(m, e.t + e.length), 0) + 0.8;
  return { events, duration };
}
