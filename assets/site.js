{
// Download buttons. Each one starts as a link to its release page, then becomes a direct link to the newest file.
const Y = window.YEARIS, slots = [...document.querySelectorAll('[data-get]')];
const page = t => `https://github.com/${Y.repo}/releases/tag/${t}`;
slots.forEach(a => { a.href = page(Y.tags[a.dataset.get]); });
if (slots.length) fetch(`https://api.github.com/repos/${Y.repo}/releases?per_page=30`).then(r => r.ok ? r.json() : Promise.reject()).then(list => {
  const files = {};
  for (const k in Y.tags) { const r = list.find(x => x.tag_name === Y.tags[k]); files[k] = r ? r.assets.filter(f => f.browser_download_url.startsWith(`https://github.com/${Y.repo}/`)) : []; }
  slots.forEach(a => {
    const f = files[a.dataset.get].filter(x => x.name.toLowerCase().endsWith(a.dataset.os === 'android' ? '.apk' : '.exe')).sort((x, y) => new Date(y.updated_at) - new Date(x.updated_at))[0];
    if (!f) return;
    a.href = f.browser_download_url; a.hidden = false;
    const v = (f.name.match(/\d+(?:\.\d+)+/) || [''])[0], n = a.parentNode.querySelector(`[data-size="${a.dataset.os}"]`);
    if (n) n.textContent = [v && 'Version ' + v, Math.round(f.size / 1048576) + ' MB'].filter(Boolean).join(', ');
  });
  if (files.launcher.length) document.querySelectorAll('[data-launcher]').forEach(e => { e.hidden = e.dataset.launcher !== 'out'; });
}).catch(() => {});
// Launcher window tabs
document.querySelectorAll('[role=tablist]').forEach(list => {
  const tabs = [...list.querySelectorAll('[role=tab]')];
  const show = t => tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; show(n); n.focus(); } });
  });
});
const cur = document.querySelector('.tabs [aria-current]'), bar = document.querySelector('.tabs');
if (cur && bar) bar.scrollLeft = cur.offsetLeft - bar.offsetLeft - 60;
const L = window.LORE;
// Portraits are stored 15 to a sheet, in the same order as the legends in yearis-data.js.
if (L) L.face = (id, alt) => { const n = L.legends.findIndex(l => l.id === id), k = n % 15; return `<i class="face"${alt ? ` role="img" aria-label="${alt}"` : ''} style="background-image:url(assets/legends/sheet-${Math.floor(n / 15) + 1}.webp);background-position:${k % 5 * 25}% ${Math.floor(k / 5) * 50}%"></i>`; };
// Rows of legend portraits
if (L) document.querySelectorAll('[data-crowd]').forEach(box => {
  const pick = box.dataset.crowd === 'all' ? L.legends : L.legends.filter((l, i) => [0, 4, 8].includes(Math.floor(i / 15)));
  box.innerHTML = pick.map(l => `<a href="wiki.html#legend-${l.id}" title="${l.name}">${L.face(l.id, l.name)}</a>`).join('');
});
// The Broken Concord: train a soldier
const T = document.getElementById('trainer');
if (T && L) {
  let realm = 'ryutatsu', got = { B: true, A: false, M: false };
  const names = { B: 'Blade', A: 'Arrow', M: 'Mystic' }, stage = ['', 'Basic soldier', 'Veteran', 'Elite'], price = { B: [50, 30, 0], A: [50, 0, 30], M: [30, 50, 0] };
  const rb = T.querySelector('[data-realms]'), sb = T.querySelector('[data-schools]'), out = T.querySelector('.result');
  rb.innerHTML = Object.keys(L.units).map(id => `<button type="button" data-r="${id}">${L.realms.find(r => r.id === id).name}</button>`).join('');
  const draw = () => {
    rb.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === realm));
    sb.innerHTML = ['B', 'A', 'M'].map((k, i) => `<button type="button" data-s="${k}" aria-pressed="${got[k]}">${L.schools[realm][i]} (${names[k]})</button>`).join('');
    const key = ['B', 'A', 'M'].filter(k => got[k]).join('');
    if (!key) { out.innerHTML = '<h3>Villager</h3><p style="margin-top:14px">Gathers rice, water, wood and Vael Shards. Send them into a school to make a soldier.</p>'; return; }
    const u = L.units[realm][key], n = key.length, c = [0, 1, 2].map(i => [...key].reduce((s, k) => s + price[k][i], 0)), sh = [0, 0, 20, 60][n];
    out.innerHTML = `<h3>${u[0]}</h3><dl><div><dt>Rank</dt><dd>${stage[n]}</dd></div><div><dt>Damage</dt><dd>${u[1]}</dd></div><div><dt>Armour</dt><dd>${u[2]}</dd></div></dl><p>${u[3]}</p><p style="margin-top:14px" class="hint">Total cost: ${[c[0] && c[0] + ' rice', c[1] && c[1] + ' water', c[2] && c[2] + ' wood', sh && sh + ' Vael Shards'].filter(Boolean).join(', ')}</p>`;
  };
  rb.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { realm = b.dataset.r; draw(); } });
  sb.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const k = b.dataset.s; got[k] = !got[k]; draw(); sb.querySelector(`[data-s=${k}]`).focus(); } });
  draw();
}
const E = document.getElementById('eight');
if (E && L) E.innerHTML = L.realms.filter(r => r.rts).map(r => `<a href="wiki.html#faction-${r.id}" style="background:${r.color}"><img src="assets/realms/${r.id}.webp" alt="" loading="lazy" width="1200" height="560"><span><b>${r.name}</b>${r.rts.style}</span></a>`).join('');
}
