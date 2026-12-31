// The Broken Concord module: shared helpers, the weekly line-up and everything that moves on the landing page.
(() => {
const D = window.CONCORD, A = 'assets/concord/', $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const UT = ['v', 'B', 'A', 'M', 'BA', 'BM', 'AM', 'BAM', 'S'], BT = ['hall', 'hearth', 'B', 'A', 'M', 'yard', 'rel', 'stable', 'uniq', 'well', 'lamp', 'shrine', 'forge', 'tower', 'wall', 'gate'], ORDER = ['tat', 'ety', 'ash', 'heb'];
const pc = (i, n) => n > 1 ? i / (n - 1) * 100 : 0, label = a => a ? ` role="img" aria-label="${a.replace(/"/g, '&quot;')}"` : ' aria-hidden="true"';
const C = window.BC = {
  D, UT, BT, ORDER, calm,
  realm: id => D.realms.find(r => r.id === id),
  crest: id => `${A}img/crest-${id}.svg`,
  soldier: (f, t, alt) => `<i class="bc-s"${label(alt)} style="background-image:url(${A}img/soldiers-${f}.webp);background-position:${pc(UT.indexOf(t), 9)}% 0"></i>`,
  building: (f, t, alt) => { const i = BT.indexOf(t); return `<i class="bc-b"${label(alt)} style="background-image:url(${A}img/buildings-${f}.webp);background-position:${pc(i % 4, 4)}% ${pc(i / 4 | 0, 4)}%"></i>`; },
  face: (id, alt) => { const i = D.legends.findIndex(l => l.id === id); return `<i class="bc-l"${label(alt)} style="background-position:${pc(i % 8, 8)}% ${pc(i / 8 | 0, 5)}%"></i>`; },
  skill: (id, k) => { const i = D.legends.findIndex(l => l.id === id); return `<i class="bc-k" aria-hidden="true" style="background-position:${pc(i % 4 * 5 + k, 20)}% ${pc(i / 4 | 0, 10)}%"></i>`; },
  cost: c => Object.entries(c || {}).map(([k, v]) => v + ' ' + k).join(', '),
  // Three legends for each realm, new every Sunday at midnight Philippine time. This is the same sum the game does, so the site always agrees with it.
  week(now = Date.now()) {
    const WK = 6048e5, W0 = Date.UTC(2026, 11, 26, 16), w = Math.max(0, Math.floor((now - W0) / WK)), at = Object.fromEntries(D.legends.map(l => [l.id, l.at]));
    const rnd = s => { let x = (s * 2654435761) >>> 0 || 7; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
    const shuf = (L, s) => { const r = rnd(s), Q = [...L]; for (let i = 0; i < 8; i++) r(); for (let i = Q.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [Q[i], Q[j]] = [Q[j], Q[i]]; } return Q; };
    const stream = (L, seed, need) => { const n = L.length, out = []; let c = 0;
      while (out.length < need) { let P = shuf(L, seed * 977 + c * 131 + 17); const open = out.length % 3;
        if (open) { const cur = out.slice(-open), a = 3 - open, ok = P.filter(x => !cur.includes(x)), no = P.filter(x => cur.includes(x)); P = [...ok.slice(0, Math.max(a, 1)), ...shuf([...ok.slice(Math.max(a, 1)), ...no], seed * 31 + c)]; }
        for (let s = (3 - open) % 3; s + 2 < n; s += 3) { const T = [0, 1, 2].map(i => at[P[s + i]]); if (T[0] === T[1] && T[1] === T[2]) for (let j = s + 3; j < n; j++) if (at[P[j]] !== T[0]) { [P[s + 2], P[j]] = [P[j], P[s + 2]]; break; } }
        out.push(...P); c++; } return out; };
    const f = {}; ['ash', 'ety', 'heb', 'tat'].forEach((k, i) => { f[k] = stream(D.legends.filter(l => l.f === k).map(l => l.id), i + 3, w * 3 + 3).slice(w * 3, w * 3 + 3); });
    return { f, ends: W0 + (w + 1) * WK };
  }
};
if (!$('[data-bc-page=home]')) return;

// ---------- videos only play while they are on screen ----------
const seen = new IntersectionObserver(L => L.forEach(e => { const v = e.target; if (e.isIntersecting && !v.dataset.off) { if (v.dataset.src && !v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 });
const watch = v => { if (calm) { v.controls = true; if (v.dataset.src) v.src = v.dataset.src; } else seen.observe(v); };
const hero = $('.bc-hero video'), stop = $('.bc-still');
watch(hero); if (calm) stop.hidden = true;
stop.onclick = () => { const off = hero.dataset.off = hero.dataset.off ? '' : '1'; off ? hero.pause() : hero.play(); stop.textContent = off ? 'Play background' : 'Pause background'; };

// ---------- trailer and pictures ----------
const box = $('.bc-box'), inside = $('.in', box), say = $('.row span', box); let shot = -1; const shots = $$('.bc-shots button');
const showShot = i => { shot = (i + shots.length) % shots.length; const m = $('img', shots[shot]); inside.innerHTML = `<img src="${m.src}" alt="${m.alt}">`; say.textContent = m.alt; $$('[data-go]', box).forEach(b => b.hidden = false); if (!box.open) box.showModal(); };
shots.forEach((b, i) => b.onclick = () => showShot(i));
$$('[data-trailer]').forEach(b => b.onclick = () => { shot = -1; hero.pause(); inside.innerHTML = `<video src="${A}video/trailer.mp4" poster="${A}img/trailer-poster.webp" controls autoplay playsinline></video>`; say.textContent = 'Everything in this trailer was filmed inside the game.'; $$('[data-go]', box).forEach(x => x.hidden = true); box.showModal(); });
box.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) showShot(shot + +g.dataset.go); else if (e.target === box || e.target.closest('[data-close]')) box.close(); });
box.addEventListener('keydown', e => { if (shot >= 0 && /^Arrow(Left|Right)$/.test(e.key)) showShot(shot + (e.key === 'ArrowRight' ? 1 : -1)); });
box.addEventListener('close', () => { inside.innerHTML = ''; if (!hero.dataset.off && !calm) hero.play().catch(() => {}); });

// ---------- the prologue: one short film drawn by the page itself ----------
{
  const T = $('.bc-stage'), cv = $('canvas', T), g = cv.getContext('2d'), line = $('.bc-say', T), play = $('[data-p=play]', T), prev = $('[data-p=prev]', T), next = $('[data-p=next]', T);
  const lay = Object.fromEntries($$('.lay', T).map(e => [e.dataset.l, e]));
  // [seconds, picture, start scale and focus, end scale and focus, words, what the canvas draws]
  const S = [
    [6.5, 'map', [1.02, 50, 50], [2.5, 50.6, 53], 'Three continents. One small island where the three seas meet.'],
    [6, 'stone', [1.02, 50, 50], [1.35, 50, 40], 'Here the great powers signed the Concord of Orun, under two crystals.'],
    [7.5, null, 0, 0, 'It held for 212 years. Then the Dusk Heartstone cracked.', 'crack'],
    [3, 'ety', [1.02, 40, 60], [1.16, 60, 40], 'Now whole realms are landing on Orun.', 'ember'],
    [3, 'ash', [1.16, 60, 40], [1.02, 40, 60], 'They bring their farmers,', 'ember'],
    [3, 'heb', [1.02, 60, 60], [1.16, 40, 40], 'their forges,', 'ember'],
    [3, 'tat', [1.16, 50, 30], [1.02, 50, 60], 'and their gods.', 'ember'],
    [6, 'clash', [1.02, 50, 50], [1.22, 50, 60], 'One of these armies is yours.', 'ember']];
  const total = S.reduce((a, s) => a + s[0], 0), P = []; let t = 0, on = false, last = 0, cur = -1, W = 0, H = 0, broke = false;
  const at = x => { let a = 0; for (let i = 0; i < S.length; i++) { if (x < a + S[i][0] || i === S.length - 1) return [i, x - a]; a += S[i][0]; } };
  const start = i => S.slice(0, i).reduce((a, s) => a + s[0], 0), ez = k => k * k * (3 - 2 * k), cl = k => Math.max(0, Math.min(1, k)), mix = (a, b, k) => a + (b - a) * k;
  const size = () => { const r = devicePixelRatio > 1 ? 1.5 : 1; W = T.clientWidth; H = T.clientHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); };
  const add = o => { if (P.length < 260) P.push(o); };
  const gem = (x, y, s, L, crack, split) => { // eight flat faces, lit from the left
    const F = [[-1, 0, -.32, 0, 0, -1.75, L[0]], [-.32, 0, .42, 0, 0, -1.75, L[1]], [.42, 0, 1, 0, 0, -1.75, L[2]], [-1, 0, -.32, 0, 0, 1.75, L[1]], [-.32, 0, .42, 0, 0, 1.75, L[2]], [.42, 0, 1, 0, 0, 1.75, L[3]]];
    F.forEach((f, i) => { const d = split * (i % 3 - 1), v = split * .12 * (i > 2 ? 1 : -1); g.fillStyle = f[6]; g.beginPath(); g.moveTo(x + (f[0] + d) * s, y + (f[1] + v) * s); g.lineTo(x + (f[2] + d) * s, y + (f[3] + v) * s); g.lineTo(x + (f[4] + d) * s, y + (f[5] + v) * s); g.closePath(); g.fill(); });
    if (crack > 0) { const Z = [[.1, -1.45], [-.14, -.9], [.2, -.5], [.02, -.05], [.4, .3], [.08, .75], [.16, 1.35]]; g.strokeStyle = '#fff4d8'; g.lineWidth = s * .05; g.lineJoin = 'bevel'; g.shadowColor = '#ffd9a0'; g.shadowBlur = s * .3; g.beginPath(); const n = crack * (Z.length - 1); Z.forEach((p, i) => { if (i > n + 1) return; const q = i > n ? Z[i - 1].map((v, j) => mix(v, p[j], n - i + 1)) : p; g[i ? 'lineTo' : 'moveTo'](x + q[0] * s, y + q[1] * s); }); g.stroke(); g.shadowBlur = 0; } };
  const draw = dt => {
    const [i, u] = at(t), s = S[i], k = cl(u / s[0]);
    if (i !== cur) { cur = i; line.textContent = s[4]; if (s[5] === 'crack') { broke = false; P.length = 0; } prev.disabled = !i; }
    for (const id in lay) { let o = 0; const j = S.findIndex(q => q[1] === id), a = start(j), b = a + S[j][0]; if (t >= a - .01 && (t < b + .7)) o = Math.min(cl((t - a) / .7), j === S.length - 1 ? 1 : cl((b + .7 - t) / .7)); if (calm) o = j === i ? 1 : 0; lay[id].style.opacity = o; if (o) { const m = calm ? 0 : ez(cl((t - a) / (S[j][0] + .7))), A0 = S[j][2], B0 = S[j][3]; lay[id].style.transformOrigin = `${mix(A0[1], B0[1], m)}% ${mix(A0[2], B0[2], m)}%`; lay[id].style.transform = `scale(${mix(A0[0], B0[0], m)})`; } }
    g.clearRect(0, 0, W, H);
    if (s[5] === 'crack') {
      const z = Math.min(W * .1, H * .15), y = H * .37 + (calm ? 0 : Math.sin(u * 1.3) * z * .06), c = cl((u - 2.2) / 2), b = cl((u - 4.6) / .5), sh = c > 0 && b < 1 && !calm ? Math.sin(u * 60) * z * .02 * c : 0, fade = cl(u / .6);
      g.globalAlpha = fade; const gl = (x, col, r) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
      gl(W / 2 - z * 1.7, '#5fe8da66', z * 4); gl(W / 2 + z * 1.7, `rgba(255,80,50,${.35 + .4 * c - .5 * b})`, z * (4 + c * 2));
      gem(W / 2 - z * 1.7, y, z, ['#e4fffa', '#9ff0e4', '#4fd3c4', '#1f8f86'], 0, 0); gem(W / 2 + z * 1.7 + sh, y, z, ['#ffc9b4', '#ff7a5c', '#e2412c', '#8f1a14'], c, b * .22); g.globalAlpha = 1;
      if (b > 0 && !broke) { broke = true; if (!calm) for (let n = 0; n < 90; n++) { const a = Math.random() * 6.28, v = (.4 + Math.random() * 1.6) * z * 2.6; add({ x: W / 2 + z * 1.7, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - z, s: 2 + Math.random() * z * .11, r: Math.random() * 6, w: (Math.random() - .5) * 9, c: ['#ff7a5c', '#e2412c', '#ffd0b8', '#ff9a4c'][n % 4], l: 0, L: 1.6 + Math.random() * 1.6, d: 1 }); } }
      if (b > 0 && b < 1) { g.fillStyle = `rgba(255,236,214,${(1 - b) * .8})`; g.fillRect(0, 0, W, H); }
    } else if (s[5] === 'ember' && !calm && on && Math.random() < dt * 26) add({ x: Math.random() * W, y: H + 8, vx: 10 + Math.random() * 26, vy: -40 - Math.random() * 90, s: 1.2 + Math.random() * 2.6, r: 0, w: 0, c: '#ffb35a', l: 0, L: 5 + Math.random() * 4 });
    for (let n = P.length; n--;) { const p = P[n]; p.l += dt; if (p.l > p.L) { P.splice(n, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; if (p.d) { p.vy += H * .22 * dt; p.vx *= 1 - dt * .5; } p.r += p.w * dt; g.globalAlpha = Math.min(1, (1 - p.l / p.L) * 1.6); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.r); if (p.d) { g.beginPath(); g.moveTo(0, -p.s * 1.7); g.lineTo(p.s, 0); g.lineTo(0, p.s * 1.7); g.lineTo(-p.s * .7, 0); g.fill(); } else g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); g.restore(); } g.globalAlpha = 1;
  };
  const loop = n => { if (!on) return; const dt = Math.min(.05, (n - last) / 1000); last = n; t += dt; if (t >= total) { t = total - .001; go(false); play.textContent = 'Watch again'; } draw(dt); if (on) requestAnimationFrame(loop); };
  const go = v => { on = v; play.textContent = v ? 'Pause' : 'Play'; if (v) { last = performance.now(); requestAnimationFrame(loop); } };
  const jump = d => { P.length = 0; const i = Math.max(0, Math.min(S.length - 1, cur + d)); t = start(i) + (calm ? S[i][0] * .9 : on ? 0 : Math.min(1.2, S[i][0] / 2)); draw(0); if (!on) play.textContent = 'Play'; };
  play.onclick = () => { if (!on && (fresh || t >= total - .01)) { t = 0; P.length = 0; } fresh = false; go(!on); }; prev.onclick = () => { fresh = false; jump(-1); }; next.onclick = () => { fresh = false; jump(1); };
  if (calm) play.hidden = true; else new IntersectionObserver(e => { if (!e[0].isIntersecting && on) go(false); }).observe(T);
  addEventListener('resize', () => { size(); draw(0); }); let fresh = true; size(); t = 1.6; draw(0); play.textContent = 'Play the prologue'; C.tale = { at: x => { t = x; draw(0); }, total };
}

// ---------- train a soldier ----------
{
  const R = $('.bc-trainer'), picks = $('[data-bc=realms]'), fig = $('.bc-figure', R), card = $('.bc-card', R); let f = 'tat', got = { B: true, A: false, M: false };
  picks.innerHTML = ORDER.map(k => `<button type="button" data-f="${k}"><img src="${C.crest(k)}" alt="">${C.realm(k).short}</button>`).join('');
  const rank = ['Worker', 'Basic soldier', 'Veteran', 'Elite'], U = t => D.soldiers.find(s => s.f === f && s.t === t), Bd = t => D.buildings.find(b => b.f === f && b.t === t);
  const draw = focus => {
    $$('button', picks).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); const t = 'BAM'.split('').filter(k => got[k]).join('') || 'v', u = U(t), n = t === 'v' ? 0 : t.length;
    fig.innerHTML = C.soldier(f, t, u.n);
    card.innerHTML = `<div aria-live="polite"><h3>${u.n}</h3><dl><div><dt>Rank</dt><dd>${rank[n]}</dd></div>${n ? `<div><dt>Damage</dt><dd>${u.dmg}</dd></div><div><dt>Armour</dt><dd>${u.arm}</dd></div><div><dt>Total cost</dt><dd>${C.cost(u.cost)}</dd></div>` : ''}</dl><p>${u.ab ? `<strong>${u.ab}.</strong> ` : ''}${u.tx}</p></div><div class="bc-schools">${['B', 'A', 'M'].map((k, i) => `<button type="button" data-s="${k}" aria-pressed="${got[k]}">${C.building(f, k)}${Bd(k).n}<small>${['Blade', 'Arrow', 'Mystic'][i]}</small></button>`).join('')}</div><p style="margin-top:18px"><a href="broken-concord-codex.html#soldier-${f}-${t}">Read about the ${u.n}</a></p>`;
    if (focus) $(`[data-s=${focus}]`, card).focus();
  };
  picks.onclick = e => { const b = e.target.closest('button'); if (b) { f = b.dataset.f; draw(); } };
  card.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { got[b.dataset.s] = !got[b.dataset.s]; draw(b.dataset.s); } }; draw();
}

// ---------- the four realms ----------
{
  const sec = $('.bc-realms'), tabs = $('[role=tablist]', sec), out = $('.bc-panel', sec), tone = { tat: '#1f4a6b', ety: '#7a2f22', ash: '#3a5a34', heb: '#46305f' }, weapon = { tat: 'dragons', ety: 'solas', ash: 'winds', heb: 'orochi' };
  tabs.innerHTML = ORDER.map(k => `<button type="button" role="tab" id="bc-t-${k}" aria-controls="bc-panel" data-f="${k}"><img src="${C.crest(k)}" alt="">${C.realm(k).name}</button>`).join('');
  const show = (f, which = 'land') => { const r = C.realm(f); $$('button', tabs).forEach(b => { const on = b.dataset.f === f; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); sec.style.setProperty('--tone', tone[f]); out.setAttribute('aria-labelledby', 'bc-t-' + f);
    out.innerHTML = `<div class="bc-film"><video muted loop playsinline preload="none"></video><div><button type="button" data-w="land">The village</button><button type="button" data-w="war">${r.sup[0]}</button></div></div><div class="bc-text"><h3>${r.name}</h3><p>${r.style}</p><dl><div><dt>Strength</dt><dd>${r.strength}</dd></div><div><dt>Superweapon: ${r.sup[0]}</dt><dd>${r.sup[1]}</dd></div><div><dt>${r.uniq[0]}</dt><dd>${r.uniq[1]}</dd></div></dl><a class="btn" href="broken-concord-codex.html#realm-${f}">Open the codex page</a></div>`;
    const v = $('video', out), film = w => { const n = w === 'war' ? weapon[f] : 'village-' + f; v.poster = `${A}img/${n}.webp`; v.removeAttribute('src'); v.dataset.src = `${A}video/${n}.mp4`; $$('[data-w]', out).forEach(b => b.setAttribute('aria-pressed', b.dataset.w === w)); seen.unobserve(v); watch(v); };
    $('.bc-film div', out).onclick = e => { const b = e.target.closest('[data-w]'); if (b) film(b.dataset.w); }; film(which); };
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.f); };
  tabs.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const i = ORDER.indexOf(document.activeElement.dataset.f), k = ORDER[(i + d + 4) % 4]; show(k); $('#bc-t-' + k).focus(); } }; show('tat');
}

// ---------- day and night ----------
$('.bc-dn input').oninput = e => $('.bc-dn').style.setProperty('--x', e.target.value + '%');

// ---------- this week's legends ----------
{
  const w = C.week(), box = $('.bc-week'), left = w.ends - Date.now(), d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24;
  box.innerHTML = ORDER.map(f => `<div><h3><img src="${C.crest(f)}" alt="">${C.realm(f).short}</h3><ul>${w.f[f].map(id => D.legends.find(l => l.id === id)).map(l => `<li><a href="broken-concord-codex.html#legend-${l.id}">${C.face(l.id)}<span><b>${l.n}</b>${l.title}</span></a></li>`).join('')}</ul></div>`).join('');
  $('[data-bc=left]').textContent = `The next change is in ${d ? d + (d === 1 ? ' day' : ' days') + ' and ' : ''}${h} ${h === 1 ? 'hour' : 'hours'}.`;
}
})();
