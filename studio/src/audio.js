// A small piano made of oscillators, plus the rules that turn papers into notes.
// Nothing plays until the visitor clicks or presses a key.

let ctx = null;
let master = null;
let analyser = null;
let reverb = null;

function impulse(seconds) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
  }
  return buffer;
}

export function audio() {
  if (!ctx) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    ctx = new Context();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.ratio.value = 3;
    master = ctx.createGain();
    master.gain.value = 0.7;
    analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.6;
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse(2.2);
    reverb = ctx.createGain();
    reverb.gain.value = 0.28;
    master.connect(compressor);
    reverb.connect(convolver).connect(compressor);
    compressor.connect(analyser);
    analyser.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const getAnalyser = () => analyser;
export const now = () => (ctx ? ctx.currentTime : 0);

// A bus lets a whole phrase be faded out when the visitor presses stop.
export function bus() {
  if (!audio()) return null;
  const gain = ctx.createGain();
  gain.connect(master);
  gain.connect(reverb);
  return {
    node: gain,
    stop() {
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.12);
      setTimeout(() => gain.disconnect(), 400);
    },
  };
}

let shared = null;
const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// One piano-like note: three partials that fade at different rates, a felt-hammer thump and a lowpass
// that closes as the note decays.
export function note(midi, when = 0, { velocity = 0.8, length = 1.8, out = null } = {}) {
  if (!audio()) return;
  if (!out) { shared = shared || bus(); out = shared; }
  const t = Math.max(when || 0, ctx.currentTime + 0.005);
  const f = freq(midi);
  const decay = Math.max(0.6, length * (1.25 - (midi - 48) / 64));
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(0.22 * velocity, t + 0.004);
  amp.gain.exponentialRampToValueAtTime(0.09 * velocity, t + 0.12);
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
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay * fade);
    osc.connect(g).connect(tone);
    osc.start(t);
    osc.stop(t + decay + 0.05);
  });
  // hammer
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
