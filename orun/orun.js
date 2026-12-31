// The Legends of Orun showcase page.
{
const D = window.ORUN, A = window.ART, $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const SPOTS = [{"id": "dawn", "n": "Dawn Heartstone", "at": [[13.6, 86.2]], "c": "#0b7d70", "t": "The Sunward Accord’s heart, in the southwest. Two towers stand beside it, and it cannot be hurt until both have fallen.","art":"dawnvael"}, {"id": "dusk", "n": "Dusk Heartstone", "at": [[86.1, 14.0]], "c": "#b3231a", "t": "The Eclipse Covenant’s heart, in the northeast. The forest around it is dead. Break it and the match is over.","art":"duskvael"}, {"id": "towers", "n": "Watchtowers", "at": [[16.3, 27.9], [44.2, 56.9], [72.6, 85.4], [16.1, 48.3], [35.4, 65.7], [51.7, 85.6], [27.6, 14.9], [55.8, 43.0], [83.8, 72.1], [48.3, 14.6], [64.5, 34.3], [83.9, 51.6]], "c": "#8a5d00", "t": "Built by both alliances under the treaty. Each lane has three on each side. Bring them down to open the way.","art":"dawnsiege"}, {"id": "grounds", "n": "Training Grounds", "at": [[13.4, 75.5], [20.3, 77.0], [24.3, 86.5], [75.4, 13.8], [77.0, 20.6], [82.9, 24.6]], "c": "#8a5d00", "t": "Each lane has two on each side. Destroy one and your soldiers in that lane become Vaelforged. Destroy all six and every wave becomes Heartforged.", "art": "dawnheart"}, {"id": "lux", "n": "Temple of Lux", "at": [[13.3, 13.5]], "c": "#f0bd4c", "t": "The Guardian of Dawn. Too strong to face alone. A legend who slays both Guardians earns the Clock of Ages, which rewinds allies and protects them for five seconds.", "art": "lux"}, {"id": "nox", "n": "Temple of Nox", "at": [[87.0, 86.7]], "c": "#6a3aa0", "t": "The Guardian of Dusk, at the other end of the river. Both Guardians grow stronger as the match goes on, so do not leave them too late.", "art": "nox"}, {"id": "shards", "n": "Vael Shards", "at": [[41.7, 41.7], [58.3, 58.2]], "c": "#2b8fd6", "t": "Crystals rise in the river and grant Might, Swiftness, Shadow, Renewal, Arcana or Mirrors for a short time. Bounty caches appear in the jungle.", "art": "wisp"}, {"id": "odran", "n": "Odran the Wanderer", "at": [[35.5, 47.5], [64.5, 52.4]], "c": "#7b2cbf", "t": "A hooded trader with a lantern and a cart. He sells what the Free Market does not.", "art": "odran"}, {"id": "shrines", "n": "Forest fountains", "at": [[25.1, 59.0], [40.9, 74.8], [74.8, 40.9], [59.0, 25.3]], "c": "#38a37f", "t": "Two on each side. Drink from one to heal yourself and the allies beside you, then wait five minutes for it to fill again."}, {"id": "camps", "n": "Jungle camps", "at": [[21.8, 36.4], [30.8, 52.8], [47.3, 69.2], [64.0, 78.3], [55.7, 21.3], [42.4, 33.0], [69.0, 47.7], [79.2, 44.5]], "c": "#9a5a20", "t": "Wolves, tuskers, stormhorns, moss golems, tengu and brigands who deserted both sides. They give gold and experience, and they come back.", "art": "tusker"}];
// Opening film
const loop = $('#loop'), pause = $('#pause');
const label = () => { pause.textContent = loop.paused ? 'Play video' : 'Pause video'; };
let wanted = !still; const run = () => loop.play().catch(() => {}).then(label);
pause.onclick = () => { wanted = loop.paused; wanted ? run() : loop.pause(); label(); };
loop.addEventListener('play', label); loop.addEventListener('pause', label); if (wanted) run(); else label();
new IntersectionObserver(e => { if (!e[0].isIntersecting) loop.pause(); else if (wanted) run(); }).observe(loop);
// Clips play only while they are on screen
const clips = [...document.querySelectorAll('[data-loop]')];
if (still) clips.forEach(v => { v.controls = true; });
else { const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .25 }); clips.forEach(v => io.observe(v)); }
// Trailer and picture viewer
const box = $('#box'), reel = $('#reel'), cap = $('#cap'), shots = [...document.querySelectorAll('[data-shot]')], steps = [...box.querySelectorAll('[data-step]')]; let now = 0;
const view = i => { now = (i + shots.length) % shots.length; const b = shots[now], im = b.querySelector('img'); reel.innerHTML = `<img src="${b.dataset.shot}" alt="${im.alt}">`; cap.textContent = im.alt; };
shots.forEach((b, i) => b.onclick = () => { steps.forEach(s => s.hidden = false); view(i); box.showModal(); });
steps.forEach(s => s.onclick = () => view(now + +s.dataset.step));
box.addEventListener('keydown', e => { if (steps[0].hidden) return; if (e.key === 'ArrowRight') view(now + 1); if (e.key === 'ArrowLeft') view(now - 1); });
$('[data-trailer]').onclick = () => { steps.forEach(s => s.hidden = true); wanted = false; loop.pause(); reel.innerHTML = '<video controls autoplay playsinline poster="orun/img/shot-river.webp" src="orun/video/trailer.mp4"></video>'; cap.textContent = 'Legends of Orun, the trailer. Filmed in the game.'; box.showModal(); };
$('#shut').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.addEventListener('close', () => { if (reel.querySelector('video')) { wanted = !still; if (wanted) run(); } reel.innerHTML = ''; });
// The island
const spots = $('#spots'), names = $('#names'), tell = $('#tell');
spots.innerHTML = SPOTS.map(s => s.at.map((p, i) => `<button type="button" class="spot" data-s="${s.id}" style="left:${p[0]}%;top:${p[1]}%;--c:${s.c}" aria-label="${s.n}"${i ? ' tabindex="-1"' : ''}></button>`).join('')).join('');
names.innerHTML = SPOTS.map(s => `<button type="button" data-s="${s.id}">${s.n}</button>`).join('');
const place = id => { const s = SPOTS.find(x => x.id === id); document.querySelectorAll('#island [data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === id)); tell.innerHTML = `<h3>${s.n}</h3><p>${s.t}</p>${s.art ? A.creature(s.art) : ''}`; };
$('#island').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) place(b.dataset.s); }); place('dawn');
// Choose a legend
const stage = $('#legends'), roster = $('#roster');
roster.innerHTML = D.legends.map(l => `<button type="button" data-l="${l.id}" title="${l.name}" aria-label="${l.name}">${A.face(l.id)}</button>`).join('');
const choose = id => { const l = A.legend(id); stage.style.setProperty('--tone', A.tone(l)); roster.querySelectorAll('[aria-pressed=true]').forEach(b => b.removeAttribute('aria-pressed')); roster.querySelector(`[data-l="${id}"]`).setAttribute('aria-pressed', 'true');
  $('#who').innerHTML = A.figure(id, l.full); $('#say').innerHTML = `<h3>${l.full}</h3><p class="role">${l.title}, ${D.realms[l.r].name}</p><q>“${l.quote}”</q><p>${l.story}</p><div class="four">${l.s.map((s, i) => `<a href="orun-codex.html#legend-${id}" title="${s.n}" aria-label="${s.n}">${A.skill(id, i + 1)}</a>`).join('')}</div><div class="act"><a class="btn" href="orun-codex.html#legend-${id}">See skills and builds</a><button type="button" id="any">Show me another</button></div>`;
  $('#any').onclick = () => { choose(D.legends[Math.floor(Math.random() * D.legends.length)].id); $('#any').focus({ preventScroll: true }); }; };
roster.onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; choose(b.dataset.l); if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); };
choose('sentatsu');
// Shapes in 3D. The viewer file loads only when somebody asks for it.
const FORMS = [['kraken', 'Kraken (Aihkol)'], ['serpent', 'Great Serpent (Senhebi)'], ['dragon', 'Dragon (Sentatsu)'], ['tyrant', 'Tyrant lizard (Kito)'], ['gorilla', 'Gorilla (Kito)'], ['rhino', 'Rhino (Kito)'], ['cheetah', 'Cheetah (Kito)']];
const forms = $('#forms'), cage = $('#cage'); let V = null, want = 'kraken';
forms.innerHTML = FORMS.map(f => `<button type="button" data-f="${f[0]}" aria-pressed="${f[0] === want}">${f[1]}</button>`).join('');
const open3d = () => { const w = $('#wake'); if (w) { w.textContent = 'Loading…'; w.disabled = true; } const go = () => { try { cage.innerHTML = '<canvas tabindex="0" role="img" aria-label="3D model. Drag or use the arrow keys to turn it."></canvas><div class="tools"><button type="button" data-z="strike">Attack</button><button type="button" data-z="in">Closer</button><button type="button" data-z="out">Farther</button></div>'; V = window.OrunViewer.mount(cage.querySelector('canvas'), want); } catch { cage.innerHTML = '<div class="wait"><p>This browser cannot show 3D. The codex has pictures of every form.</p></div>'; } };
  if (window.OrunViewer) return go(); const s = document.createElement('script'); s.src = 'orun/viewer.js'; s.onload = go; s.onerror = () => { if (w) { w.textContent = 'Try again'; w.disabled = false; } }; document.body.append(s); };
$('#wake').onclick = open3d;
forms.onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; want = b.dataset.f; forms.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); V ? V.show(want) : $('#wake') && open3d(); };
cage.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b && V) ({ strike: () => V.strike(), in: () => V.zoom(.85), out: () => V.zoom(1.18) })[b.dataset.z](); });
// Updates
$('#news').innerHTML = D.updates.slice(0, 3).map(u => `<div><h3>${u.title}<small>Version ${u.v}</small></h3><ul>${u.groups.flatMap(g => g.items.length ? g.items : [g.h]).slice(0, 4).map(t => `<li>${t}</li>`).join('')}</ul></div>`).join('');
}
