// Entry point: starts the 3D studio when the browser can run it, and keeps the page usable when it cannot.
import { startStudio } from './main.js';

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

async function fontsReady() {
  if (!document.fonts) return;
  const wait = Promise.allSettled([
    document.fonts.load('650 40px "Source Serif 4"'),
    document.fonts.load('600 20px Inter'),
    document.fonts.load('500 20px Inter'),
  ]);
  await Promise.race([wait, new Promise((r) => setTimeout(r, 2500))]);
}

async function boot() {
  const root = document.querySelector('[data-studio]');
  if (!root) return;
  const host = root.querySelector('.studio-stage');
  const dataEl = document.getElementById('studio-papers');
  if (!host || !dataEl || !webglOK()) { root.classList.add('is-fallback'); return; }
  const hud = {
    root,
    labels: root.querySelector('.studio-labels'),
    caption: root.querySelector('.studio-caption'),
    panel: root.querySelector('.studio-panel'),
    go: [...document.querySelectorAll('[data-go]')],
    tune: [...document.querySelectorAll('[data-tune]')],
    copy: (b) => window.homepage?.copy(b),
  };
  try {
    const papers = JSON.parse(dataEl.textContent);
    await fontsReady();
    const studio = startStudio({
      host, hud, papers,
      reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      initialMode: document.documentElement.dataset.mode === 'light' ? 'light' : 'night',
      onMode: (mode) => window.homepage?.setMode(mode === 'light' ? 'light' : 'dark', 'studio'),
    });
    window.studio = studio;
    document.addEventListener('homepage:mode', (e) => studio.setMode(e.detail === 'light' ? 'light' : 'night'));
    root.classList.add('is-live');
  } catch (error) {
    console.error(error);
    root.classList.add('is-fallback');
  }
}

boot();
