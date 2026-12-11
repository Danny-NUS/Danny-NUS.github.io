// Background music: five pieces by Sascha Ende (ende.app), played in turn on a loop, softly:
// the three gentle ones first, then the two livelier ragtime-style ones.
// They are licensed CC BY 4.0 (with credit optional, as he asks); the files are in
// assets/music/bgm, re-encoded smaller from the downloads, with their tags kept.
//
// Browsers allow no sound until a visitor has clicked, tapped or pressed a key, so main.js starts
// the music at the first of those anywhere on the page, and it fades in. A visitor who pauses it
// stays paused on later visits until they press play again. Every visit opens with one of the
// gentle pieces, a different one each time. The piano and the records quiet it while they play,
// and it waits while the tab is hidden.

export const TRACKS = [
  // gentle: warm piano and guitar; a slow, nostalgic theme; relaxed, bluesy solo piano
  { file: 'silent-movie-72.mp3', title: 'Silent Movie 72', page: 'https://ende.app/en/song/12493-silent-movie-72', lufs: -15.1, gentle: true },
  { file: 'silent-movie-69.mp3', title: 'Silent Movie 69', page: 'https://ende.app/en/song/12489-silent-movie-69', lufs: -16.0, gentle: true },
  { file: 'silken-notes.mp3', title: 'Silken Notes', page: 'https://ende.app/en/song/12285-silken-notes', lufs: -18.1, gentle: true },
  // livelier: playful ragtime and silent-film piano
  { file: 'silent-movie-141.mp3', title: 'Silent Movie 141', page: 'https://ende.app/en/song/13489-silent-movie-141', lufs: -15.4 },
  { file: 'silent-movie-4.mp3', title: 'Silent Movie 4', page: 'https://ende.app/en/song/12457-silent-movie-4', lufs: -16.3 },
];
export const COMPOSER = 'Sascha Ende';
const OFF_KEY = 'studio-music-off';
const OPEN_KEY = 'studio-music-opener';
// how loud the background sits, and every piece evened out to about -17 LUFS before that
const LEVEL = 0.4;
const levelOf = (t) => LEVEL * Math.pow(10, (-17 - t.lufs) / 20);

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
};
export const remembersOff = () => store.get(OFF_KEY) === '1';

// getContext: returns the page's AudioContext (created on the first gesture), or null.
// onChange(state): called whenever the state or the piece changes.
export function createMusic({ getContext, onChange = () => {}, onTrack = () => {} }) {
  const el = new Audio();
  el.preload = 'none';
  let ctx = null, gain = null;
  // idle: never started; starting; playing; paused (by the visitor); quiet (for the piano, a record or a hidden tab)
  let state = 'idle';
  // this visit opens with a gentle piece, the next gentle one after last visit's
  const gentle = TRACKS.filter((t) => t.gentle).length || 1;
  let index = (Number(store.get(OPEN_KEY)) || 0) % gentle;
  let opened = false;
  let loaded = -1, pauseTimer = 0, resumeTimer = 0, quietFor = new Set();
  let playToken = 0;
  const failed = new Set();

  const set = (s) => { if (s !== state) { state = s; onChange(state); } };
  function graph() {
    if (gain || ctx === false) return;
    ctx = getContext() || false;
    if (!ctx) return;
    try {
      const src = ctx.createMediaElementSource(el);
      gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(ctx.destination);
    } catch (e) { ctx = false; gain = null; }
  }
  // fade to a level over some seconds (Web Audio where there is one; the element's volume elsewhere)
  function fade(to, secs) {
    if (gain) {
      const g = gain.gain, t = ctx.currentTime;
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(to, t + Math.max(0.01, secs));
    } else {
      const from = el.volume, start = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - start) / (secs * 1000));
        el.volume = Math.min(1, Math.max(0, from + (to - from) * k));
        if (k < 1) requestAnimationFrame(step);
      };
      step();
    }
  }
  function load(i) {
    index = (i + TRACKS.length) % TRACKS.length;
    loaded = index;
    el.src = new URL(`music/bgm/${TRACKS[index].file}`, import.meta.url).href;
    if (!opened) { opened = true; store.set(OPEN_KEY, String((index + 1) % gentle)); }
    onTrack(TRACKS[index]);
  }
  function start(secs) {
    const token = ++playToken;
    clearTimeout(pauseTimer);
    graph();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    if (loaded !== index) load(index);
    if (gain) gain.gain.value = Math.min(gain.gain.value, 0.0001); else el.volume = 0;
    set('starting');
    return el.play().then(() => {
      if (token !== playToken || state !== 'starting') return false;
      set('playing');
      fade(levelOf(TRACKS[index]), secs);
      return true;
    }).catch((error) => {
      if (token !== playToken || state !== 'starting') return false;
      // A media failure can reject play() before its error event arrives. Autoplay denial
      // simply returns to idle so a later gesture can try again.
      if (el.error || error?.name === 'NotSupportedError') skipFailed();
      else set('idle');
      return false;
    });
  }
  function hush(secs, next) {
    ++playToken;
    fade(0, secs);
    clearTimeout(pauseTimer);
    pauseTimer = setTimeout(() => el.pause(), secs * 1000 + 30);
    set(next);
  }
  el.addEventListener('ended', () => {
    // the next piece, in turn; a short fade-in so it arrives gently
    failed.clear();
    load(index + 1);
    if (state === 'playing') start(1.5);
  });
  function skipFailed() {
    // a piece that will not load: skip it once, and stop if none will
    if (state !== 'playing' && state !== 'starting') return;
    ++playToken;
    failed.add(index);
    if (failed.size === TRACKS.length) {
      el.pause(); loaded = -1;
      set('idle');
      return;
    }
    let next = (index + 1) % TRACKS.length;
    while (failed.has(next)) next = (next + 1) % TRACKS.length;
    load(next); start(1.5);
  }
  el.addEventListener('error', () => { if (el.error) skipFailed(); });

  const api = {
    get state() { return state; },
    get track() { return TRACKS[index]; },
    get progress() { return el.duration ? el.currentTime / el.duration : 0; },
    get element() { return el; },
    // the visitor pressed play (or the first gesture started it): fadeSecs is the fade-in
    play({ fadeSecs = 4, byVisitor = false } = {}) {
      if (byVisitor) store.set(OFF_KEY, null);
      quietFor.clear(); clearTimeout(resumeTimer);
      if (state === 'playing' || state === 'starting') return Promise.resolve(true);
      failed.clear();
      return start(fadeSecs);
    },
    pause() {
      store.set(OFF_KEY, '1');
      quietFor.clear(); clearTimeout(resumeTimer);
      if (state === 'playing' || state === 'starting') hush(0.7, 'paused');
      else set('paused');
    },
    toggle() { if (state === 'playing' || state === 'starting') api.pause(); else api.play({ fadeSecs: 2, byVisitor: true }); },
    // something else wants the room (why: 'piano', 'record', 'keys', 'hidden'); on = true to
    // quiet the music, false when it is done. It comes back once nothing wants quiet.
    quiet(why, on) {
      if (on) {
        clearTimeout(resumeTimer);
        if (state === 'playing' || state === 'starting') { quietFor.add(why); hush(why === 'hidden' ? 0.4 : 0.8, 'quiet'); }
        else if (state === 'quiet') quietFor.add(why);
        return;
      }
      if (!quietFor.delete(why) || quietFor.size || state !== 'quiet') return;
      // a moment's pause, so that one piece ending and another starting does not let it through
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { if (state === 'quiet' && !quietFor.size) start(why === 'hidden' ? 1.2 : 2.5); }, why === 'hidden' ? 0 : 1200);
    },
  };
  document.addEventListener('visibilitychange', () => api.quiet('hidden', document.hidden));
  return api;
}
