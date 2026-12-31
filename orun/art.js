// Draws one picture out of an art sheet. Used by the showcase page and the codex.
{
const D = window.ORUN, px = (i, n) => n < 2 ? 0 : +(i / (n - 1) * 100).toFixed(4);
const cell = (file, cols, rows, c, r, o = {}) => `<i class="cell ${o.cls || ''}"${o.alt ? ` role="img" aria-label="${o.alt}"` : ''} style="background-image:url(orun/img/${file}.webp);background-size:${cols * 100}% ${rows * 100}%;background-position:${px(c, cols)}% ${px(r, rows)}%"></i>`;
const at = {}; D.legends.forEach((l, i) => at[l.id] = i); const it = {}; D.items.forEach((x, i) => it[x.id] = i);
const sheet = (id) => [Math.floor(at[id] / 15) + 1, at[id] % 15];
window.ART = {
  legend: id => D.legends[at[id]], item: id => D.items[it[id]], tone: l => D.realms[l.r].color,
  face: (id, alt) => { const [n, k] = sheet(id); return cell('faces-' + n, 5, 3, k % 5, k / 5 | 0, { alt }); },
  figure: (id, alt) => { const [n, k] = sheet(id); return cell('figures-' + n, 5, 3, k % 5, k / 5 | 0, { alt, cls: 'fig' }); },
  skill: (id, j) => { const [n, k] = sheet(id); return cell('skills-' + n, 5, 15, j, k); }, // 0 passive, 1 to 4 are Q W E R
  skin: (id, j) => { const [n, k] = sheet(id); return cell('skins-' + n, 8, 15, j, k); },
  itemArt: id => cell('items', 13, 8, it[id] % 13, it[id] / 13 | 0),
  form: (k, alt) => { const i = D.formArt.indexOf(k); return cell('forms', 4, 3, i % 4, i / 4 | 0, { alt }); },
  creature: (k, alt) => { const i = D.creatureArt.indexOf(k); return i < 0 ? '' : cell('creatures', 5, 5, i % 5, i / 5 | 0, { alt, cls: 'fig' }); },
};
document.querySelectorAll('[data-form]').forEach(e => { e.outerHTML = window.ART.form(e.dataset.form); });
}
