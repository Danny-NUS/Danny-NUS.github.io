// The side panel that opens when an object in the studio is clicked.
// Content for News, About and On stage is cloned from the page below, so it is written once.
import { CAT, countWord } from './textures.js';

const ROLE = {
  first: 'First author', cofirst: 'Co-first author', corresponding: 'Corresponding author', coauthor: 'Co-author',
};
const LINK_LABEL = { paper: 'Paper', demo: 'Demo', code: 'Code', data: 'Data' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const KEYMAP = [
  ['a', 0], ['w', 1], ['s', 2], ['e', 3], ['d', 4], ['f', 5], ['t', 6], ['g', 7], ['y', 8], ['h', 9],
  ['u', 10], ['j', 11], ['k', 12], ['o', 13], ['l', 14], ['p', 15], [';', 16],
];

export class Panels {
  constructor(root, hooks) {
    this.root = root;
    this.hooks = hooks;
    this.title = root.querySelector('.panel-title');
    this.sub = root.querySelector('.panel-sub');
    this.body = root.querySelector('.panel-body');
    this.name = null;
    root.querySelector('.panel-close').addEventListener('click', () => hooks.onClose());
    root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); hooks.onClose(); } });
  }

  get isOpen() { return !this.root.hidden; }

  open(name) {
    this.name = name;
    const build = {
      papers: () => this.buildPapers(),
      piano: () => this.buildPiano(),
      stage: () => this.buildClone('On stage', 'Where the questions come from', '#about .stage', ['h3']),
      news: () => this.buildNews(),
      about: () => this.buildAbout(),
      teaching: () => this.buildClone('Teaching', 'Courses at NUS', '#teaching', ['h3']),
      service: () => this.buildClone('Service', 'Reviewing & academic community', '#service', ['h3']),
    }[name];
    if (!build) return;
    this.body.innerHTML = '';
    this.body.scrollTop = 0;
    build();
    this.root.dataset.panel = name;
    this.root.hidden = false;
    void this.root.offsetWidth; // let the closed state render once, so the slide-in animates
    this.root.classList.add('is-open');
    this.root.querySelector('.panel-close').focus({ preventScroll: true });
  }

  close() {
    this.root.classList.remove('is-open');
    this.name = null;
    clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => { if (!this.root.classList.contains('is-open')) this.root.hidden = true; }, 320);
  }

  head(title, sub) {
    this.title.textContent = title;
    this.sub.textContent = sub;
  }

  // ------------------------------------------------------------ publications

  buildPapers() {
    const { papers, state } = this.hooks.records();
    this.head('Publications', `${papers.length} records, newest at the front`);
    const counts = {};
    papers.forEach((p) => p.cats.forEach((c) => { counts[c] = (counts[c] || 0) + 1; }));
    const chips = [['all', 'All', papers.length], ...Object.entries(CAT).map(([k, v]) => [k, v.label, counts[k] || 0])];
    this.body.innerHTML = `
      <div class="crate-chips" role="group" aria-label="Filter records">
        ${chips.map(([k, label, n]) => `<button type="button" class="crate-chip" data-filter="${k}" aria-pressed="${state.filter === k}" style="--c:${k === 'all' ? 'var(--ink)' : CAT[k].color}"><i></i>${esc(label)} <span>${n}</span></button>`).join('')}
      </div>
      <div class="record-card" aria-live="polite"></div>
      <ol class="record-list"></ol>
      <p class="panel-credit">Each record plays a public-domain piece, ragtime${this.hooks.festive?.() ? ' or a carol' : ''}, from scores typeset by the Mutopia Project. Piano sound: Salamander Grand Piano, recorded by Alexander Holm (CC BY 3.0).</p>`;
    this.body.querySelectorAll('.crate-chip').forEach((b) => b.addEventListener('click', () => this.hooks.onFilter(b.dataset.filter)));
    this.renderPapers();
  }

  renderPapers() {
    if (this.name !== 'papers') return;
    const { papers, order, state } = this.hooks.records();
    this.body.querySelectorAll('.crate-chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
    const card = this.body.querySelector('.record-card');
    const focusedAction = card.contains(document.activeElement)
      ? document.activeElement.closest('[data-act]')?.dataset.act : null;
    const current = state.current >= 0 ? order[state.current] : null;
    if (current) {
      const cat = CAT[current.cats[0]];
      const links = Object.entries(current.links).map(([k, href]) => `<a class="pill" href="${esc(href)}" target="_blank" rel="noopener">${LINK_LABEL[k]}</a>`).join('');
      const playing = state.playingId === current.id;
      card.innerHTML = `
        <p class="record-meta"><span class="record-dot" style="--c:${cat.color}"></span><b>${esc(current.venue)} ${current.year}</b><span>${ROLE[current.role]}</span></p>
        <h3>${esc(current.title)}</h3>
        <p class="record-authors">${current.authors}</p>
        ${current.blurb || current.summary ? `<p class="record-blurb">${esc(current.blurb || current.summary)}</p>` : ''}
        <div class="record-links">${links}</div>
        <div class="record-transport">
          <button type="button" class="transport" data-act="prev" aria-label="Previous record"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3 5 8l5.5 5"/></svg></button>
          <button type="button" class="transport play" data-act="play">${playing ? 'Lift the needle' : 'Put it on the turntable'}</button>
          <button type="button" class="transport" data-act="next" aria-label="Next record"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5.5 3 5.5 5-5.5 5"/></svg></button>
        </div>`;
    } else {
      card.innerHTML = `<p class="record-empty">Pick a record from the list, or use the arrow keys to flip through the crate.</p>
        <div class="record-transport"><button type="button" class="transport play" data-act="next">Pull the first record</button></div>`;
    }
    card.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      const act = b.dataset.act;
      if (act === 'prev') this.hooks.onStep(-1);
      if (act === 'next') this.hooks.onStep(1);
      if (act === 'play') this.hooks.onPlay();
    }));
    if (focusedAction) card.querySelector(`[data-act="${focusedAction}"]`)?.focus({ preventScroll: true });
    const list = this.body.querySelector('.record-list');
    list.innerHTML = order.map((p, i) => {
      const hidden = !this.hooks.matches(p);
      return `<li${hidden ? ' hidden' : ''}><button type="button" data-index="${i}" aria-current="${i === state.current}" style="--c:${CAT[p.cats[0]].color}">
        <span class="rl-mark" data-role="${p.role}"></span><span class="rl-name">${esc(p.short || p.title)}</span><span class="rl-venue">${esc(p.venue)} ${p.year}</span></button></li>`;
    }).join('');
    list.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      this.hooks.onPick(Number(b.dataset.index));
      // The list and detail now share one scroll area: bring the selected paper back into view.
      this.body.scrollTop += card.getBoundingClientRect().top - this.body.getBoundingClientRect().top - 4;
      const heading = card.querySelector('h3');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }));
  }

  // ------------------------------------------------------------ piano

  buildPiano() {
    this.head('Piano', 'Click the keys, or play with your keyboard');
    const whites = [['a', 'C'], ['s', 'D'], ['d', 'E'], ['f', 'F'], ['g', 'G'], ['h', 'A'], ['j', 'B'], ['k', 'C'], ['l', 'D'], [';', 'E']];
    const blacks = [['w', 0], ['e', 1], ['t', 3], ['y', 4], ['u', 5], ['o', 7], ['p', 8]];
    this.body.innerHTML = `
      <div class="keys-legend" aria-hidden="true">
        ${whites.map(([k, n]) => `<span class="kw" data-key="${k}"><b>${k.toUpperCase()}</b><small>${n}</small></span>`).join('')}
        ${blacks.map(([k, i]) => `<span class="kb" data-key="${k}" style="--i:${i}"><b>${k.toUpperCase()}</b></span>`).join('')}
      </div>
      <p class="panel-note">Z and X move down or up an octave.</p>
      <div class="panel-block">
        <h4>On the music desk</h4>
        <p>George Gershwin's 1924 song, as the pianist Adam Carroll recorded it for an Ampico player-piano roll in the late 1920s. The roll's holes were scanned note for note, so the touch, pedalling and rubato are all his. The records in the crate hold ragtime${this.hooks.festive?.() ? ' and carols' : ''}, each in its own sound.</p>
        <ol class="setlist">
          ${this.hooks.pianoSet().map((it, i) => `<li><button type="button" class="set-item" data-act="tune" data-piece="${i}" aria-pressed="false"><span class="set-icon" aria-hidden="true"></span><span class="set-title">${it.title}</span><span class="set-style">${it.performer ? `${it.composer}, played by ${it.performer}` : `${it.composer}, ${it.year}`}</span></button></li>`).join('')}
        </ol>
        <p class="panel-credit">Roll: Ampico 209613, scanned by Terry Smythe (kunstderfuge.com, non-commercial use). Piano sound: Salamander Grand Piano, recorded by Alexander Holm (CC BY 3.0).</p>
      </div>
      ${this.hooks.festive?.() ? '' : `<div class="panel-block">
        <h4>${countWord(this.hooks.records().papers.length)} papers, one tune</h4>
        <p>Each paper plays one note, oldest first. The chords move through C, A minor, F and G as the years change, and voice papers sit highest.</p>
        <button type="button" class="transport play wide" data-act="tune" data-piece="papers">${this.tuneLabel()}</button>
      </div>`}`;
    this.body.querySelectorAll('[data-act="tune"]').forEach((b) => b.addEventListener('click', () => this.hooks.onTune(b.dataset.piece === 'papers' ? 'papers' : Number(b.dataset.piece || 0))));
    this.syncTune(this.hooks.tunePlaying(), this.hooks.playingPiece?.() ?? -1);
  }

  tuneLabel() { return 'Play my papers'; }

  syncTune(playing, index = 0) {
    this.body.querySelectorAll('[data-act="tune"]').forEach((b) => {
      if (b.classList.contains('set-item')) {
        const on = playing && Number(b.dataset.piece) === index;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('is-playing', on);
      } else {
        b.textContent = playing && index === 'papers' ? 'Stop' : this.tuneLabel();
      }
    });
  }

  flashKey(letter) {
    const el = this.body.querySelector(`.keys-legend [data-key="${CSS.escape(letter)}"]`);
    if (!el) return;
    el.classList.add('is-down');
    setTimeout(() => el.classList.remove('is-down'), 160);
  }

  // ------------------------------------------------------------ cloned sections

  buildClone(title, sub, selector, drop = []) {
    this.head(title, sub);
    const source = document.querySelector(selector);
    if (!source) return;
    const copy = source.cloneNode(true);
    drop.forEach((sel) => copy.querySelectorAll(sel).forEach((n) => n.remove()));
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    this.body.append(copy);
    this.retarget();
  }

  buildNews() {
    this.head('News', 'Pinned to the corkboard');
    document.querySelectorAll('#news .news').forEach((list) => {
      const copy = list.cloneNode(true);
      this.body.append(copy);
    });
    this.retarget();
  }

  buildAbout() {
    this.head('About', 'Ph.D. student, National University of Singapore');
    ['#about .about', '#record .record', '#contact .contact-mail', '#contact .contact-links'].forEach((sel) => {
      const n = document.querySelector(sel);
      if (!n) return;
      const copy = n.cloneNode(true);
      copy.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
      this.body.append(copy);
    });
    this.retarget();
  }

  // Links to papers inside cloned content pull that record instead of scrolling away.
  retarget() {
    this.body.querySelectorAll('a[href^="#"]').forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      if (!this.hooks.hasPaper(id)) return;
      a.addEventListener('click', (e) => { e.preventDefault(); this.hooks.onOpenPaper(id); });
    });
    this.body.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; });
    this.body.querySelectorAll('.copy-text').forEach((b) => b.addEventListener('click', () => this.hooks.onCopy(b)));
  }
}
