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
const cur = document.querySelector('.tabs [aria-current]'), bar = document.querySelector('.tabs');
if (cur && bar) bar.scrollLeft = cur.offsetLeft - bar.offsetLeft - 60;
const L = window.LORE;
// Portraits and figures come from the game, 15 to a sheet, in the same order as the legends in yearis-data.js.
if (L) L.face = (id, alt, kind = 'face') => { const n = L.legends.findIndex(l => l.id === id), k = n % 15; return `<i class="${kind === 'face' ? 'face' : 'fig'}"${alt ? ` role="img" aria-label="${alt}"` : ''} style="background-image:url(orun/img/${kind}s-${Math.floor(n / 15) + 1}.webp);background-position:${k % 5 * 25}% ${Math.floor(k / 5) * 50}%"></i>`; };
// Rows of legend portraits
if (L) document.querySelectorAll('[data-crowd]').forEach(box => {
  const pick = box.dataset.crowd === 'all' ? L.legends : L.legends.filter((l, i) => [0, 4, 8].includes(Math.floor(i / 15)));
  box.innerHTML = pick.map(l => `<a href="wiki.html#legend-${l.id}" title="${l.name}">${L.face(l.id, l.name)}</a>`).join('');
});
// Home page: silent game clips play only while they are on screen, and the trailers open in a window.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.reel').forEach(box => {
  const v = box.querySelector('video'), b = box.querySelector('button'); let stopped = calm, seen = false;
  const go = () => { if (seen && !stopped) v.play().catch(() => {}); else v.pause(); b.textContent = stopped ? 'Play video' : 'Pause video'; };
  b.onclick = () => { stopped = !stopped; go(); };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }, { threshold: .2 }).observe(box); go();
});
const cinema = document.querySelector('.cinema');
if (cinema) {
  const v = cinema.querySelector('video');
  document.querySelectorAll('[data-film]').forEach(b => b.onclick = () => { v.src = b.dataset.film; v.poster = b.dataset.poster; cinema.querySelector('span').textContent = b.dataset.name; cinema.showModal(); v.play().catch(() => {}); });
  cinema.querySelector('div button').onclick = () => cinema.close();
  cinema.onclick = e => { if (e.target === cinema) cinema.close(); };
  cinema.onclose = () => { v.pause(); v.removeAttribute('src'); v.load(); };
}
}
