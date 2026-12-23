export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const authorNames = (paper) => (paper.authors || '').replace(/<\/?b>/g, '').split(',').map((name) => name.trim()).filter(Boolean);
const marker = (symbol, label) => `<sup class="author-mark" aria-label="${label}" title="${label}">${symbol}</sup>`;

export function authorLine(paper) {
  const authors = authorNames(paper).map((author) => {
    const name = author.replace(/[*†]/g, '').trim();
    const displayName = name === 'Junchuan Zhao' ? `<strong>${esc(name)}</strong>` : esc(name);
    return displayName
      + (author.includes('*') ? marker('*', 'Equal contribution') : '')
      + (author.includes('†') ? marker('†', 'Corresponding author') : '');
  });
  return authors.length ? `<p class="rec-authors">${authors.join(', ')}</p>` : '';
}

export function authorLegend(papers) {
  const names = papers.flatMap(authorNames);
  const notes = [];
  if (names.some((name) => name.includes('*'))) notes.push('<span>* Equal contribution</span>');
  if (names.some((name) => name.includes('†'))) notes.push('<span>† Corresponding author</span>');
  return notes.length ? `<p class="author-legend">${notes.join('<span aria-hidden="true"> · </span>')}</p>` : '';
}
