{
const cfg = (window.YEARIS || {}).launcher || {};
// Launcher buttons: a real link once config.js has one, a plain "coming soon" label until then.
document.querySelectorAll('[data-get]').forEach(slot => {
  const os = slot.dataset.get, it = cfg[os] || {}, file = os === 'windows' ? 'Yearis Launcher.exe' : 'Yearis Launcher.apk';
  const ready = /^https:\/\//.test(it.url || '');
  const el = document.createElement(ready ? 'a' : 'span');
  el.className = 'btn';
  if (ready) { el.href = it.url; el.textContent = 'Download ' + file; } else { el.setAttribute('aria-disabled', 'true'); el.textContent = 'Coming soon'; }
  slot.append(el);
  const v = slot.closest('div').querySelector('[data-version]');
  if (v && it.version) v.textContent = 'Version ' + it.version;
});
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
// Rows of legend portraits
if (L) document.querySelectorAll('[data-crowd]').forEach(box => {
  const pick = box.dataset.crowd === 'all' ? L.legends : box.dataset.crowd.split(' ').map(id => L.legends.find(l => l.id === id));
  box.innerHTML = pick.map(l => `<a href="wiki.html#legend-${l.id}" title="${l.name}"><img src="assets/legends/${l.id}.webp" alt="${l.name}" width="480" height="480" loading="lazy"></a>`).join('');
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
if (E && L) E.innerHTML = L.realms.filter(r => r.rts).map(r => `<a href="wiki.html#faction-${r.id}" style="background:${r.color}"><img src="assets/realms/${r.id}.webp" alt="" loading="lazy" width="1200" height="560"><span><b>${r.name}</b>${r.rts.style}. Superweapon: ${r.rts.weapon}.</span></a>`).join('');
}
