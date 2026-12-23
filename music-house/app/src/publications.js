import { authorLegend, authorLine, esc } from './publication-authors.js';

export const roleText = { first: 'First author', cofirst: 'Co-first author', corresponding: 'Corresponding author', coauthor: 'Co-author' };
export const linkPills = (l, demoFirst = false) => (demoFirst ? ['demo', 'paper', 'code', 'data'] : ['paper', 'demo', 'code', 'data']).filter((k) => l[k])
  .map((k) => `<a class="pill${demoFirst && k === 'demo' ? ' strong' : ''}" href="${esc(l[k])}">${k === 'demo' && demoFirst ? 'Listen to the demo' : k[0].toUpperCase() + k.slice(1)}</a>`).join('');

export const newsList = (news, archive = false) => `<ol class="news"${archive ? ' tabindex="0" aria-label="News archive"' : ''}>${news.map((n) => `<li><time datetime="${esc(n.iso)}">${esc(n.date)}</time><div>${n.html}</div></li>`).join('')}</ol>`;

// Keep the turntable's original track indices independent of the reading order.
export function publications(order, play = false) {
  const selected = order.filter(p => p.selected).sort((a, b) => a.selected - b.selected);
  const others = order.filter(p => !p.selected);
  const rows = list => `<ol class="recs">${list.map(p => {
    const i = order.indexOf(p);
    const title = p.short && !p.title.startsWith(p.short + ':') ? p.short + ' · ' + p.title : p.title;
    return `<li class="rec" data-id="${esc(p.id)}">
      ${play ? `<button type="button" class="rec-play" data-play="${i}" aria-label="Put ${esc(p.short || p.title)} on the turntable"><span aria-hidden="true"></span></button>` : ''}<div class="rec-body">
        <p class="rec-title">${esc(title)}</p>
        ${authorLine(p)}
        <div class="pub-footer"><p class="rec-meta">${esc(p.where)} · ${roleText[p.role] || ''}</p>
          <p class="rec-links">${linkPills(p.links)}</p></div>
      </div>
    </li>`;
  }).join('\n')}</ol>`;
  return `<div class="pub-list">${authorLegend(order)}${rows(selected)}
    ${others.length ? `<details class="pub-more"><summary>More publications <span>(${others.length})</span></summary>${rows(others)}</details>` : ''}
  </div>`;
}
