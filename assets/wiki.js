{
const L = window.LORE, view = document.getElementById('view'), q = document.getElementById('q');
const realm = id => L.realms.find(r => r.id === id), legend = id => L.legends.find(l => l.id === id);
const face = L.face, land = id => `assets/realms/${id}.webp`;
const card = l => `<li><a href="#legend-${l.id}">${face(l.id)}<b>${l.name}</b><span>${l.pos[0]}, ${realm(l.realm).name.split(',')[0]}</span></a></li>`;
const mini = ids => `<div class="mini">${ids.map(legend).map(l => `<a href="#legend-${l.id}">${face(l.id)}${l.name}</a>`).join('')}</div>`;
const realmCard = r => `<a href="#faction-${r.id}"><img src="${land(r.id)}" alt="" width="1200" height="560" loading="lazy"><b>${r.name}</b>${r.line}</a>`;
const opts = a => a.map(x => `<option>${x}</option>`).join('');
const conts = ['Marra', 'Kandestor', 'Sharisen'], about = { Marra: 'The human realms: crowded, ambitious and divided. Seven powers share the continent with a coast of corsairs who obey none of them.', Kandestor: 'The elder races. Older than human memory, and most of its peoples have not forgiven the world for the Sundering.', Sharisen: 'Mountain clans, island kingdoms and a warlock cabal in the marshes. Its oldest feud, Dragon against Serpent, is fought in every generation.' };
// Nudges for map labels that would overlap
const shift = { crypts: [-26, -62], 'deep-thornwood': [2, -84], stonehorn: [14, -66], 'red-maw': [10, -62], cinderplains: [-4, -46], 'thar-dumar': [-6, 14], shalecliff: [24, 4], withered: [-14, 2], thornwood: [-18, 0] };
let fc = 'All', fr = 'All', ff = 'All';

const pages = {
  legends() {
    view.innerHTML = `<h2>Legends</h2><p class="lead" style="margin-top:12px">The ${L.legends.length} champions of Legends of Orun.</p>
      <div class="filters"><label>Continent<select id="fc"><option>All</option>${opts(conts)}</select></label><label>Role<select id="fr"><option>All</option>${opts(['Carry', 'Mid', 'Offlane', 'Soft support', 'Hard support'])}</select></label><label>Faction<select id="ff"><option value="All">All</option>${L.realms.map(r => `<option value="${r.id}">${r.name}</option>`).join('')}</select></label></div><p class="hint" id="n" aria-live="polite" style="margin-bottom:18px"></p><ul class="grid" id="list"></ul>`;
    const a = document.getElementById('fc'), b = document.getElementById('fr'), c = document.getElementById('ff'); a.value = fc; b.value = fr; c.value = ff;
    const draw = () => { fc = a.value; fr = b.value; ff = c.value; const r = L.legends.filter(l => (fc === 'All' || realm(l.realm).cont === fc) && (fr === 'All' || l.pos.includes(fr)) && (ff === 'All' || l.realm === ff)); document.getElementById('n').textContent = r.length === 1 ? '1 legend' : r.length + ' legends'; document.getElementById('list').innerHTML = r.map(card).join('') || '<li style="grid-column:1/-1">No legend matches these filters. Set one of them back to All.</li>'; };
    a.onchange = b.onchange = c.onchange = draw; draw();
  },
  legend(id) {
    const l = legend(id); if (!l) return pages.legends(); const r = realm(l.realm), kin = L.legends.filter(x => x.realm === l.realm && x !== l).map(x => x.id), riv = L.rivals[id];
    const rts = Object.values(L.homes).some(h => h.includes(id));
    view.innerHTML = `<a class="back" href="#legends">All legends</a><div class="entry" style="--tone:${r.color}">${face(id, 'Portrait of ' + l.name)}<div><h2>${l.full}</h2><p>${l.title}</p>
      <dl class="facts2"><div><dt>Faction</dt><dd><a href="#faction-${r.id}">${r.name}</a>${l.note ? ` (${l.note})` : ''}</dd></div><div><dt>Continent</dt><dd>${r.cont}</dd></div><div><dt>Role</dt><dd>${l.pos.join(' or ')}</dd></div><div><dt>Appears in</dt><dd><a href="legends-of-orun.html">Legends of Orun</a>${rts ? ', <a href="the-broken-concord.html">The Broken Concord</a>' : ''}</dd></div></dl>
      <blockquote>“${l.quote}”</blockquote><p class="prose">${l.story}</p>
      <div class="block"><h3>Skills</h3><dl class="skills"><div><dt>${l.passive[0]} <span>Passive</span></dt><dd>${l.passive[1]}</dd></div>${l.skills.map((s, i) => `<div><dt>${s[0]} <span>${i === 3 ? 'Ultimate, R' : 'QWE'[i]}</span></dt>${s[1] ? `<dd>${s[1]}</dd>` : ''}</div>`).join('')}</dl></div>
      ${riv ? `<div class="block"><h3>Rivals</h3>${mini(riv)}</div>` : ''}${kin.length ? `<div class="block"><h3>From the same faction</h3>${mini(kin)}</div>` : ''}</div></div>`;
    return l.name;
  },
  factions() {
    view.innerHTML = `<h2>Factions</h2><p class="lead" style="margin:12px 0 44px">${L.realms.length} realms and peoples on three continents.</p>` + conts.map(c => `<section><h2 style="font-size:40px">${c}</h2><p class="prose" style="margin-top:8px">${about[c]}</p><div class="realms">${L.realms.filter(r => r.cont === c).map(realmCard).join('')}</div></section>`).join('');
  },
  faction(id) {
    const r = realm(id); if (!r) return pages.factions(); const f = [['Continent', r.cont], ['People', r.kind || 'Humans'], [r.id === 'withered' ? 'Location' : 'Seat of power', r.seat], ['Ruler', r.ruler], ['Belief', r.creed], ['Stance', r.stance]].filter(x => x[1]);
    view.innerHTML = `<a class="back" href="#factions">All factions</a><img class="vista" src="${land(id)}" alt="Landscape of ${r.name}" width="1200" height="560"><h2>${r.name}</h2><p class="lead" style="margin-top:10px">${r.line}</p>
      <dl class="facts2">${f.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><div class="prose">${r.text.map(t => `<p>${t}</p>`).join('')}</div>
      ${r.rts ? `<div class="block"><h3>In The Broken Concord</h3><p class="prose">${r.rts.style}</p><dl class="defs" style="margin-top:22px"><div><dt>Led by</dt><dd>${r.rts.led.length > 1 ? r.rts.led.slice(0, -1).join(', ') + ' and ' + r.rts.led.at(-1) : r.rts.led[0]}</dd></div><div><dt>Strength</dt><dd>${r.rts.passive}</dd></div><div><dt>Superweapon: ${r.rts.weapon}</dt><dd>${r.rts.effect}</dd></div><div><dt>War Rites</dt><dd>${r.rts.rite}</dd></div><div><dt>${r.rts.special[0]}</dt><dd>${r.rts.special[1]}</dd></div><div><dt>Riders and siege</dt><dd>Rides ${r.rts.mount}. ${r.rts.siege[0]}: ${r.rts.siege[1].toLowerCase()}.</dd></div></dl></div>` : ''}
      <div class="block"><h3>Legends</h3>${mini(L.legends.filter(l => l.realm === id).map(l => l.id))}</div>`;
    return r.name;
  },
  history() {
    view.innerHTML = `<h2>World history</h2><p class="lead" style="margin-top:12px">Years are counted from the Concord of Orun (C.O.), the treaty that ended the War of Three Shores.</p><ol class="time">${L.history.map(h => `<li><time>${h[0]}</time><div><h3>${h[1]}</h3><p>${h[2]}</p>${h[3] ? `<p style="margin-top:8px"><a href="${h[3]}">${h[4]}</a></p>` : ''}</div></li>`).join('')}</ol>`;
  },
  lore() { view.innerHTML = `<h2>Lore</h2><p class="lead" style="margin-top:12px">The relics, treaties, grudges and creatures behind the games.</p><div class="arts">${L.lore.map(a => `<article id="${a[0]}"><h3>${a[1]}</h3><p>${a[2]}</p></article>`).join('')}</div>`; },
  map() {
    view.innerHTML = `<h2>Map of Yearis</h2><p class="lead" style="margin-top:12px">Marra in the west, Kandestor in the north, Sharisen in the east, and Orun where the three seas meet.</p><div class="mapbox"><div class="mapscroll" tabindex="0" aria-label="Map, scrolls sideways on small screens"><div class="map"><img src="assets/img/top.webp" alt="Map of the three continents of Yearis with the island of Orun at the centre" width="2400" height="1400">${L.places.map(p => `<button type="button" class="pin" data-p="${p[0]}" style="translate:${(shift[p[0]] || [0, 0]).map(v => v + 'px').join(' ')};left:${L.pins[p[0]][0]}%;top:${L.pins[p[0]][1]}%">${p[1]}</button>`).join('')}</div></div><div class="side" aria-live="polite"></div></div>`;
    const side = view.querySelector('.side'), pins = [...view.querySelectorAll('.pin')];
    const show = id => { const p = L.places.find(x => x[0] === id), r = realm(p[2]); pins.forEach(b => b.setAttribute('aria-pressed', b.dataset.p === id));
      side.innerHTML = `<img src="${land(p[2])}" alt="" width="1200" height="560"><div><h3>${p[1]}</h3>` + (r ? `<p class="hint" style="margin:4px 0">${r.name}, ${r.cont}</p><p>${r.line}</p><a href="#faction-${r.id}">Read about ${r.name === 'Lywuit' || r.name === 'Azmunada' || r.name === 'Tralemus' || r.id === 'kokuren' ? '' : 'the '}${r.name}</a>` : `<p>The neutral isle that holds the two Heartstones. Realms settle their wars here with champions instead of armies.</p><a href="legends-of-orun.html">See Legends of Orun</a>`) + '</div>'; };
    pins.forEach(b => b.onclick = () => show(b.dataset.p)); show('orun');
    const s = view.querySelector('.mapscroll'); s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
  }
};
const find = t => {
  t = t.toLowerCase(); const has = (...x) => x.flat().join(' ').toLowerCase().includes(t);
  const a = L.legends.filter(l => has(l.full, l.title, l.pos, l.skills.flat(), l.passive, realm(l.realm).name, l.story)), b = L.realms.filter(r => has(r.name, r.kind || '', r.cont, r.seat, r.ruler || '', r.creed, r.text)), c = L.history.filter(h => has(h.slice(0, 3))), d = L.lore.filter(x => has(x[1], x[2]));
  view.innerHTML = `<h2>Search results</h2>` + (a.length + b.length + c.length + d.length ? '' : `<p class="lead" style="margin-top:14px">Nothing in the wiki matches that. Try a legend, a realm or a skill name.</p>`)
    + (a.length ? `<div class="block"><h3>Legends</h3><ul class="grid">${a.map(card).join('')}</ul></div>` : '') + (b.length ? `<div class="block"><h3>Factions</h3><div class="realms">${b.map(realmCard).join('')}</div></div>` : '')
    + (c.length ? `<div class="block prose"><h3>World history</h3>${c.map(h => `<p><a href="#history"><strong>${h[1]}</strong></a> (${h[0]}). ${h[2]}</p>`).join('')}</div>` : '') + (d.length ? `<div class="block prose"><h3>Lore</h3>${d.map(x => `<p><a href="#lore"><strong>${x[1]}</strong></a>. ${x[2]}</p>`).join('')}</div>` : '');
};
let first = true;
const route = () => {
  const h = location.hash.slice(1), i = h.indexOf('-'), k = i > 0 ? h.slice(0, i) : h, page = Object.hasOwn(pages, k) ? k : 'legends';
  q.value = ''; const name = pages[page](h.slice(i + 1)), tab = { legend: 'legends', faction: 'factions' }[page] || page;
  document.querySelectorAll('.sub a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = (name || { legends: 'Legends', factions: 'Factions', history: 'World history', lore: 'Lore', map: 'Map' }[tab]) + ' | Yearis Wiki';
  if (!first) { window.scrollTo({ top: Math.min(scrollY, document.querySelector('.wikitop').offsetTop), behavior: 'instant' }); view.focus({ preventScroll: true }); } first = false;
};
q.addEventListener('input', () => { const t = q.value.trim(); if (t.length > 1) find(t); else { const v = q.value; first = true; route(); q.value = v; } });
addEventListener('hashchange', route); 
view.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });
route();
}
