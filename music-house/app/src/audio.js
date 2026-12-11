// The piano: a sampled grand (Salamander Grand Piano by Alexander Holm, CC BY 3.0) once its
// notes have loaded, and a small piano made of oscillators until then. Also the rules that turn
// papers into notes. Nothing plays until the visitor clicks or presses a key.

let ctx = null;
let master = null;
let analyser = null;
let reverb = null;
let offline = false;

function impulse(seconds) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    // a small warm room: dense early reflections, a soft tail with the highs dying first
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const x = Math.random() * 2 - 1;
      lp += (x - lp) * (0.55 - 0.4 * (i / length));
      data[i] = lp * Math.pow(1 - i / length, 3.2);
    }
  }
  return buffer;
}

function wire(context) {
  ctx = context;
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.knee.value = 12;
  compressor.ratio.value = 3;
  compressor.attack.value = 0.008;
  compressor.release.value = 0.2;
  master = ctx.createGain();
  master.gain.value = 0.78;
  analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  analyser.smoothingTimeConstant = 0.6;
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse(2.4);
  reverb = ctx.createGain();
  reverb.gain.value = 0.22;
  // a limiter after the compressor catches the odd loud chord before it clips
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -3;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.12;
  master.connect(compressor);
  reverb.connect(convolver).connect(compressor);
  compressor.connect(limiter).connect(analyser);
  analyser.connect(ctx.destination);
  shared = null;
  crackle = null;
}

export function audio() {
  if (!ctx) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    wire(new Context());
    loadPiano();
  }
  if (!offline && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// For rendering previews offline: route everything into the given OfflineAudioContext.
export function useOffline(context, buffers) {
  offline = true;
  wire(context);
  if (buffers) samples = buffers;
}

export const getAnalyser = () => analyser;
export const now = () => (ctx ? ctx.currentTime : 0);

// ------------------------------------------------------------------ the sampled piano

const SAMPLE_NAMES = ['A1', 'C2', 'Ds2', 'Fs2', 'A2', 'C3', 'Ds3', 'Fs3', 'A3', 'C4', 'Ds4', 'Fs4', 'A4', 'C5', 'Ds5', 'Fs5', 'A5', 'C6', 'Ds6', 'Fs6', 'A6', 'C7'];
const SAMPLE_PC = { C: 0, Ds: 3, Fs: 6, A: 9 };
const sampleMidi = (name) => { const m = /^([A-Z]s?)(\d)$/.exec(name); return 12 * (Number(m[2]) + 1) + SAMPLE_PC[m[1]]; };
let samples = null;      // Map: midi -> AudioBuffer
let loading = null;
let fetched = null;

// Start downloading the notes (about 1.5 MB) as soon as someone shows an interest in music.
export function prefetchPiano() {
  if (fetched || typeof fetch !== 'function') return fetched;
  const base = new URL('piano/', import.meta.url);
  fetched = Promise.all(SAMPLE_NAMES.map((n) => fetch(new URL(`${n}.mp3`, base)).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((data) => [n, data])));
  fetched.catch(() => {});
  return fetched;
}
export function loadPiano() {
  if (loading) return loading;
  if (!ctx) return Promise.resolve(false);
  loading = (prefetchPiano() || Promise.reject(new Error('no fetch')))
    .then((list) => Promise.all(list.map(([n, data]) => new Promise((ok, no) => ctx.decodeAudioData(data, ok, no)).then((buf) => [sampleMidi(n), buf]))))
    .then((list) => { samples = new Map(list); return true; })
    .catch(() => false);
  return loading;
}
// Resolves once the grand has loaded, or after `wait` seconds with the small piano instead.
export function ready(wait = 4) {
  audio();
  return Promise.race([loadPiano(), new Promise((ok) => setTimeout(() => ok(false), wait * 1000))]);
}
export const hasPiano = () => !!samples;
export function pianoBuffers() { return loadPiano().then(() => samples); }

// A bus lets a whole phrase be faded out when the visitor presses stop. A vinyl bus sounds like a
// record: the lows and highs rolled off a little and a faint crackle underneath.
let crackle = null;
function crackleBuffer() {
  if (crackle) return crackle;
  const seconds = 4, length = Math.floor(ctx.sampleRate * seconds);
  crackle = ctx.createBuffer(1, length, ctx.sampleRate);
  const d = crackle.getChannelData(0);
  for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * 0.006;
  for (let k = 0; k < 40; k++) {
    const at = Math.floor(Math.random() * (length - 200)), amp = 0.02 + Math.random() * 0.13, sign = Math.random() < 0.5 ? -1 : 1;
    for (let j = 0; j < 60; j++) d[at + j] += sign * amp * Math.exp(-j / 7) * (j % 2 ? -0.6 : 1);
  }
  return crackle;
}
export function bus({ vinyl = false, level = 1, reverbLevel = 1 } = {}) {
  if (!audio()) return null;
  const gain = ctx.createGain();
  gain.gain.value = level;
  let input = gain, noise = null, timer = 0, wow = null, lfo = null;
  if (vinyl) {
    const low = ctx.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 80;
    const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 1400; body.gain.value = 2.5; body.Q.value = 0.7;
    const high = ctx.createBiquadFilter(); high.type = 'lowpass'; high.frequency.value = 5600; high.Q.value = 0.5;
    input = ctx.createGain();
    input.connect(low).connect(body).connect(high).connect(gain);
    noise = ctx.createBufferSource(); noise.buffer = crackleBuffer(); noise.loop = true;
    const ng = ctx.createGain(); ng.gain.value = 0.6;
    noise.connect(ng).connect(gain); noise.start();
    // wow: the turntable's speed drifts a few cents, slowly
    lfo = ctx.createOscillator(); lfo.frequency.value = 0.55;
    wow = ctx.createGain(); wow.gain.value = 7;
    lfo.connect(wow); lfo.start();
  }
  gain.connect(master);
  const send = ctx.createGain(); send.gain.value = reverbLevel;
  gain.connect(send).connect(reverb);
  return {
    node: input,
    vinyl,
    wow,
    setTimer(id) { timer = id; },
    stop() {
      clearInterval(timer);
      if (this.source) { try { this.source.stop(); } catch (e) { /* already stopped */ } }
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.15);
      setTimeout(() => { if (noise) noise.stop(); if (lfo) lfo.stop(); gain.disconnect(); send.disconnect(); }, 400);
    },
  };
}

let shared = null;
const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// voice: 'grand' (the sampled piano), 'upright' (the same, slightly out of tune with itself, like an
// old upright), 'rhodes' (an electric piano), 'celesta', or 'synth' (the small oscillator piano).
export function note(midi, when = 0, { velocity = 0.8, length = 1.8, out = null, voice = 'grand' } = {}) {
  if (!audio()) return;
  if (!out) { shared = shared || bus(); out = shared; }
  const t = Math.max(when || 0, ctx.currentTime + 0.005);
  if (voice === 'harp') return harp(midi, t, velocity, out);
  if (voice === 'rhodes') return rhodes(midi, t, velocity, length, out);
  if (voice === 'celesta') return celesta(midi, t, velocity, length, out);
  if (voice === 'synth' || !samples) return synth(midi, t, velocity, length, out);
  if (voice === 'upright') {
    sampled(midi, t, velocity * 0.68, length, out, -9);
    sampled(midi, t + 0.004, velocity * 0.68, length, out, 8);
    return;
  }
  sampled(midi, t, velocity, length, out);
}
const wire2 = (out, param, src) => { if (out.wow) { out.wow.connect(param); src.addEventListener('ended', () => { try { out.wow.disconnect(param); } catch (e) { /* gone */ } }); } };

// An electric piano: a sine carrier with a sine modulator at the same pitch whose depth falls as
// the note decays, plus a short metallic tine at the start.
function rhodes(midi, t, velocity, length, out) {
  const f = freq(midi), v = Math.max(0.05, Math.min(1, velocity));
  const decay = Math.max(0.8, 3.6 - (midi - 48) / 22);
  const end = t + Math.max(0.1, length), stop = end + 0.4;
  const car = ctx.createOscillator(); car.frequency.value = f;
  const mod = ctx.createOscillator(); mod.frequency.value = f;
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(f * (0.8 + 2.2 * v), t);
  depth.gain.exponentialRampToValueAtTime(f * 0.12, t + decay * 0.6);
  mod.connect(depth).connect(car.frequency);
  const tine = ctx.createOscillator(); tine.frequency.value = f * 14;
  const tg = ctx.createGain(); tg.gain.setValueAtTime(f * 0.9 * v, t); tg.gain.exponentialRampToValueAtTime(0.01, t + 0.06);
  tine.connect(tg).connect(car.frequency);
  const amp = ctx.createGain();
  const peak = 0.21 * Math.pow(v, 1.2);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(peak, t + 0.005);
  amp.gain.setTargetAtTime(peak * 0.35, t + 0.005, decay * 0.5);
  amp.gain.setTargetAtTime(0, end, 0.08);
  car.connect(amp).connect(out.node);
  [car, mod, tine].forEach((o) => { wire2(out, o.detune, o); o.start(t); o.stop(stop); });
}

// A concert harp: a plucked string (Karplus-Strong), worked out once per note and kept. Strings ring
// on after the hand leaves them, low ones for longer, so the note's length is not used.
const harpStrings = new Map();
function harpString(midi) {
  if (harpStrings.has(midi)) return harpStrings.get(midi);
  const sr = ctx.sampleRate, f = freq(midi);
  const ring = Math.max(1.2, 5.5 - (midi - 36) * 0.07);
  const n = Math.floor(sr * ring), period = sr / f, p = Math.max(2, Math.floor(period));
  const frac = period - p;
  const buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  // the pluck: soft noise shaped like a finger near the middle of the string
  const line = new Float32Array(p + 1);
  let s0 = 0;
  for (let i = 0; i <= p; i++) { const x = i / p; s0 += ((Math.random() * 2 - 1) - s0) * 0.5; line[i] = s0 * 0.5 + Math.sin(Math.PI * x) * 0.6; }
  const loss = Math.pow(0.001, 1 / (ring * f));       // each trip round the string loses this much
  const bright = Math.min(0.5, 0.18 + (midi - 40) / 160);
  let idx = 0, prev = 0;
  for (let i = 0; i < n; i++) {
    const a = line[idx], b = line[(idx + 1) % (p + 1)];
    const v = a + (b - a) * frac;
    const y = loss * ((1 - bright) * v + bright * prev);
    prev = v; line[idx] = y; d[i] = y;
    idx = (idx + 1) % (p + 1);
  }
  // a short body bloom and a gentle fade so nothing clicks
  for (let i = 0; i < n; i++) { const t = i / sr; d[i] *= Math.min(1, t / 0.004) * (i > n - 2000 ? (n - i) / 2000 : 1); }
  harpStrings.set(midi, buf);
  return buf;
}
function harp(midi, t, velocity, out) {
  const src = ctx.createBufferSource(); src.buffer = harpString(midi);
  const v = Math.max(0.05, Math.min(1, velocity));
  const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 1800 + 6000 * v; tone.Q.value = 0.2;
  const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 220; body.gain.value = 3; body.Q.value = 0.8;
  const amp = ctx.createGain(); amp.gain.value = 0.55 * Math.pow(v, 1.3);
  src.connect(tone).connect(body).connect(amp).connect(out.node);
  src.start(t);
}

// A celesta: an octave up, a pure tone with a faint bell partial, dying away quickly.
function celesta(midi, t, velocity, length, out) {
  const f = freq(midi + 12), v = Math.max(0.05, Math.min(1, velocity));
  const decay = Math.max(0.35, 1.5 - (midi - 60) / 40);
  const stop = t + decay * 3;
  const amp = ctx.createGain();
  const peak = 0.15 * Math.pow(v, 1.2);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(peak, t + 0.003);
  amp.gain.setTargetAtTime(0, t + 0.003, decay * 0.45);
  amp.gain.setTargetAtTime(0, t + Math.max(0.12, length), 0.15);
  amp.connect(out.node);
  [[1, 1], [4.07, 0.12 * v], [2.0, 0.08]].forEach(([ratio, level]) => {
    const o = ctx.createOscillator(); o.frequency.value = f * ratio;
    const g = ctx.createGain(); g.gain.setValueAtTime(level, t); if (ratio > 1) g.gain.setTargetAtTime(0, t, 0.08);
    o.connect(g).connect(amp);
    wire2(out, o.detune, o); o.start(t); o.stop(stop);
  });
}

// One note from the grand: the nearest recorded note, tuned by playback rate, darker when soft,
// and damped with a short release when the key comes up.
function sampled(midi, t, velocity, length, out, cents = 0) {
  let best = 0, gap = 99;
  for (const m of samples.keys()) { const d = Math.abs(midi - m); if (d < gap || (d === gap && m > best)) { best = m; gap = d; } }
  const src = ctx.createBufferSource();
  src.buffer = samples.get(best);
  src.playbackRate.value = Math.pow(2, (midi - best) / 12);
  if (cents) src.detune.value = cents;
  wire2(out, src.detune, src);
  const v = Math.max(0.05, Math.min(1, velocity));
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 900 + 13000 * Math.pow(v, 1.6);
  tone.Q.value = 0.3;
  const amp = ctx.createGain();
  const peak = 1.55 * Math.pow(v, 1.45);
  amp.gain.setValueAtTime(peak, t);
  const off = t + Math.max(0.09, length);
  const release = midi < 45 ? 0.5 : midi > 84 ? 0.22 : 0.34;
  amp.gain.setValueAtTime(peak, off);
  amp.gain.setTargetAtTime(0, off, release / 3);
  src.connect(tone).connect(amp).connect(out.node);
  src.start(t);
  src.stop(off + release * 2.5);
}

// Until the grand loads: three partials that fade at different rates, a felt-hammer thump and a
// lowpass that closes as the note decays.
function synth(midi, t, velocity, length, out) {
  const f = freq(midi);
  const decay = Math.max(0.6, length * (1.25 - (midi - 48) / 64));
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(0.27 * velocity, t + 0.004);
  amp.gain.exponentialRampToValueAtTime(0.11 * velocity, t + 0.12);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.Q.value = 0.4;
  tone.frequency.setValueAtTime(Math.min(12000, f * (6 + velocity * 6)), t);
  tone.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.6), t + decay);
  tone.connect(amp).connect(out.node);
  [[1, 1, 1], [2, 0.42, 0.55], [3, 0.16, 0.32], [1.0035, 0.5, 0.9]].forEach(([ratio, level, fade]) => {
    const osc = ctx.createOscillator();
    osc.type = ratio === 3 ? 'triangle' : 'sine';
    osc.frequency.value = f * ratio;
    wire2(out, osc.detune, osc);
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay * fade);
    osc.connect(g).connect(tone);
    osc.start(t);
    osc.stop(t + decay + 0.05);
  });
  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.03), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = Math.min(4000, f * 3);
  const hg = ctx.createGain();
  hg.gain.value = 0.05 * velocity;
  src.connect(band).connect(hg).connect(out.node);
  src.start(t);
}

// Play a list of timed events ({t, midi, velocity, length}) from t0 on a bus. Notes are handed to
// the audio clock a couple of seconds ahead, so a long piece does not build thousands of nodes at
// once, and stopping the bus stops the rest.
export function playEvents(events, t0, out, { ahead = 2, voice = 'grand', onNote = null } = {}) {
  if (!out) return;
  const list = [...events].sort((a, b) => a.t - b.t);
  let i = 0;
  const pump = () => {
    const horizon = ctx.currentTime + ahead;
    while (i < list.length && t0 + list[i].t < horizon) {
      const ev = list[i++];
      note(ev.midi, t0 + ev.t, { velocity: ev.velocity, length: ev.length, out, voice });
      if (onNote) onNote(ev, t0 + ev.t);
    }
    if (i >= list.length) clearInterval(id);
  };
  const id = setInterval(pump, 200);
  out.setTimer?.(id);
  pump();
}
// Offline (no clock to wait for): schedule everything at once.
export function renderEvents(events, t0, out, voice = 'grand') {
  events.forEach((ev) => note(ev.midi, t0 + ev.t, { velocity: ev.velocity, length: ev.length, out, voice }));
}

// A recording (an .mp3 on a record): fetched, decoded and played on the bus. Resolves to its length.
export async function playFile(url, t0, out) {
  if (!audio() || !out) return 0;
  const data = await (await fetch(url)).arrayBuffer();
  const buf = await new Promise((ok, no) => ctx.decodeAudioData(data, ok, no));
  const src = ctx.createBufferSource(); src.buffer = buf;
  wire2(out, src.detune, src);
  src.connect(out.node); src.start(Math.max(t0, ctx.currentTime));
  out.source = src;
  return buf.duration;
}

// ------------------------------------------------------------------ papers as music

// I, vi, IV, V over the years, starting from the first year with a paper.
const PROGRESSION = [[0, 'M'], [9, 'm'], [5, 'M'], [7, 'M']];
// Chord-tone register for each research area: voice sits highest.
const REGISTER = { speech: 5, music: 3, human: 2, affective: 1 };

export function chordTone(root, quality, k) {
  const triad = quality === 'M' ? [0, 4, 7] : [0, 3, 7];
  return 48 + root + triad[((k % 3) + 3) % 3] + 12 * Math.floor(k / 3);
}

// Every paper gets one beat; a paper in two areas plays a two-note chord.
export function scorePapers(papers) {
  const years = [...new Set(papers.map((p) => p.year))].sort();
  const firstBeat = {};
  papers.forEach((p, i) => { if (firstBeat[p.year] === undefined) firstBeat[p.year] = i; });
  return papers.map((paper, beat) => {
    const [root, quality] = PROGRESSION[years.indexOf(paper.year) % PROGRESSION.length];
    const inBar = beat - firstBeat[paper.year];
    const pitches = paper.cats.map((cat) => chordTone(root, quality, REGISTER[cat] + (inBar % 3)));
    return { paper, beat, pitches, bass: inBar === 0 ? 48 + root - (root > 7 ? 12 : 0) : null };
  });
}

// A short phrase for one record on the turntable, seeded by the paper itself.
export function recordPhrase(paper, years) {
  const [root, quality] = PROGRESSION[Math.max(0, years.indexOf(paper.year)) % PROGRESSION.length];
  const seed = [...paper.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const base = REGISTER[paper.cats[0]];
  const shape = [0, 1, 2, 3, 2, 1, 2, 4];
  const events = [];
  for (let bar = 0; bar < 2; bar++) {
    const [r2, q2] = bar ? PROGRESSION[(PROGRESSION.findIndex(([r]) => r === root) + 2) % 4] : [root, quality];
    events.push({ t: bar * 2.4, midi: 36 + r2 + (r2 > 4 ? 0 : 12), velocity: 0.55, length: 2.6 });
    shape.forEach((step, i) => {
      const k = base - 1 + ((step + seed + bar) % 5);
      events.push({ t: bar * 2.4 + i * 0.3, midi: chordTone(r2, q2, k), velocity: i % 2 ? 0.5 : 0.7, length: 1.4 });
    });
  }
  events.push({ t: 4.8, midi: chordTone(root, quality, base + 3), velocity: 0.7, length: 2.6 });
  events.push({ t: 4.8, midi: chordTone(root, quality, base + 1), velocity: 0.5, length: 2.6 });
  return events;
}

export const RESOLVE = [48, 60, 64, 67, 72];
