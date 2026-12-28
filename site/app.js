'use strict';
// Field-agnostic: everything here comes from the data file.
const WORDS = {worked_for:['Worked for','Employed'], studied_at:['Studied at','Students'], studied_under:['Studied under','Taught'],
  taught_at:['Taught at','Teachers'], founded:['Founded','Founded by'], member_of:['Member of','Members'], influenced_by:['Influenced by','Influenced']};
const $ = id => document.getElementById(id);
const canvas = $('map'), ctx = canvas.getContext('2d');
let nodes = [], edges = [], byId = new Map(), adj = new Map(), bands = [];
let view = {x:0, y:0, k:1}, selected = null, path = null, pathMode = false, pathStart = null, W = 0, H = 0;

const hash = s => [...s].reduce((h,c) => (h*31 + c.charCodeAt(0)) >>> 0, 7);
// Time axis: centuries before 1850 are compressed.
const tx = y => y < 1850 ? (y-1350)*1.2 : 600 + (y-1850)*9;
const BAND = 150;

function load(data) {
  nodes = data.nodes; edges = data.edges;
  const order = ['Europe','Middle East','Africa','South Asia','East Asia','Oceania','North America','Latin America','Institutions'];
  bands = [...new Set(nodes.map(n => n.region))].sort((a,b) => order.indexOf(a) - order.indexOf(b));
  for (const n of nodes) { byId.set(n.id,n); adj.set(n.id,[]); n.x = tx(n.year); n.y = bands.indexOf(n.region)*BAND + 28 + hash(n.id) % (BAND-40); }
  for (const e of edges) { adj.get(e.from).push({id:e.to, e, out:true}); adj.get(e.to).push({id:e.from, e, out:false}); }
  for (const n of nodes) n.deg = adj.get(n.id).length;
  nodes.sort((a,b) => b.deg - a.deg);
  $('note').textContent = data.status === 'starter' ? `Starter set of ${nodes.length} entries, not yet checked against sources.` : '';
  $('names').innerHTML = nodes.map(n => `<option value="${esc(n.name)}">`).join('');
  resize(); fit();
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function resize() {
  const r = canvas.getBoundingClientRect(), d = devicePixelRatio || 1;
  W = r.width; H = r.height; canvas.width = W*d; canvas.height = H*d; ctx.setTransform(d,0,0,d,0,0); draw();
}
function fit() {  // open on the modern period, readable, not the whole timeline
  view.k = Math.max(.45, Math.min(1, H/(bands.length*BAND)));
  view.x = W/2 - tx(1915)*view.k; view.y = 24; draw();
}
const sx = x => x*view.k + view.x, sy = y => y*view.k + view.y;
function focus() {
  if (path) return new Set(path);
  if (selected) return new Set([selected, ...adj.get(selected).map(a => a.id)]);
  return null;
}
function draw() {
  if (!W) return;
  const css = getComputedStyle(document.documentElement), c = v => css.getPropertyValue(v).trim();
  ctx.clearRect(0,0,W,H);
  ctx.font = "11px 'Space Grotesk', system-ui"; ctx.lineWidth = 1;
  bands.forEach((b,i) => { const y = sy(i*BAND); ctx.fillStyle = c('--line'); ctx.fillRect(0,y,W,1);
    ctx.fillStyle = c('--muted'); ctx.fillText(b.toUpperCase(), 8, y+14); });
  for (const year of [1400,1500,1600,1700,1800,1850,1900,1925,1950,1975]) {
    const x = sx(tx(year)); ctx.fillStyle = c('--muted'); ctx.fillText(year, x-12, 12); }
  const f = focus();
  const line = (a,b,color,width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(sx(a.x),sy(a.y)); ctx.lineTo(sx(b.x),sy(b.y)); ctx.stroke(); };
  if (path) for (let i=1;i<path.length;i++) line(byId.get(path[i-1]), byId.get(path[i]), c('--accent'), 2.5);
  else if (selected) for (const a of adj.get(selected)) line(byId.get(selected), byId.get(a.id), c('--accent'), 1.5);
  // Labels: most connected first, skipped when they would overlap.
  // Dots count as occupied space, so a label never sits on one.
  const taken = nodes.map(n => [sx(n.x)-4, sy(n.y)-4, sx(n.x)+4, sy(n.y)+4]);
  bands.forEach((b,i) => taken.push([0, sy(i*BAND), 110, sy(i*BAND)+18]));
  const order = f ? [...nodes].sort((a,b) => f.has(b.id) - f.has(a.id)) : nodes;
  ctx.font = "13px 'Space Grotesk', system-ui";
  for (const n of order) {
    const x = sx(n.x), y = sy(n.y), on = !f || f.has(n.id);
    if (x < -150 || x > W+20 || y < -20 || y > H+20) continue;
    ctx.globalAlpha = on ? 1 : .18; ctx.fillStyle = f && on ? c('--accent') : c('--fg');
    ctx.beginPath();
    if (n.kind === 'person') ctx.arc(x,y,3.5,0,7); else ctx.rect(x-4,y-4,8,8);
    ctx.fill();
    if (!on) continue;
    // Try right, left, above, below; skip the label if all four collide.
    const w = ctx.measureText(n.name).width;
    for (const [lx,ly] of [[x+7,y+4], [x-7-w,y+4], [x-w/2,y-9], [x-w/2,y+17]]) {
      const box = [lx-1, ly-12, lx+w+1, ly+4];
      if (taken.some(t => box[0]<t[2] && box[2]>t[0] && box[1]<t[3] && box[3]>t[1])) continue;
      taken.push(box); ctx.fillStyle = c('--fg'); ctx.fillText(n.name, lx, ly); break;
    }
  }
  ctx.globalAlpha = 1;
}

function shortest(a,b) {
  const prev = new Map([[a,null]]), q = [a];
  while (q.length) { const id = q.shift(); if (id === b) break;
    for (const {id:next} of adj.get(id)) if (!prev.has(next)) { prev.set(next,id); q.push(next); } }
  if (!prev.has(b)) return null;
  const out = []; for (let i=b; i!==null; i=prev.get(i)) out.unshift(i); return out;
}
// Everyone upstream: teachers and employers, then theirs.
function lineage(id) {
  const up = new Set(['worked_for','studied_under','influenced_by']), seen = new Set([id]), gens = [];
  let layer = [id];
  while (layer.length && gens.length < 4) {
    layer = layer.flatMap(i => adj.get(i).filter(a => a.out && up.has(a.e.type)).map(a => a.id)).filter(i => !seen.has(i) && seen.add(i));
    if (layer.length) gens.push(layer);
  }
  return gens;
}
const item = (id, src) => `<li><button data-id="${esc(id)}">${esc(byId.get(id).name)}</button>${src && /^https:\/\//.test(src) ? `<a href="${esc(src)}" target="_blank" rel="noopener">source</a>` : ''}</li>`;
function panel(html) { $('panel').hidden = !html; $('panel').innerHTML = html || ''; resize(); }
function describe(a, b) {
  const l = adj.get(a).find(x => x.id === b);
  return WORDS[l.e.type][l.out ? 0 : 1];
}
function select(id) {
  if (pathMode) {
    if (!pathStart) { pathStart = selected = id; path = null; panel(`<h2>From ${esc(byId.get(id).name)}</h2><p>Now search or tap a second name.</p>`); }
    else {
      path = shortest(pathStart, id); selected = null;
      panel(path ? `<h2>${path.length-1} step${path.length === 2 ? '' : 's'} apart</h2><ul>${path.map((p,i) => (i ? `<li><h3>${esc(describe(path[i-1],p))}</h3></li>` : '') + item(p)).join('')}</ul>`
                 : '<h2>No connection found</h2><p>Nothing in this data links them yet.</p>');
      pathStart = null; if (path) centre(path);
    }
  } else {
    selected = id; path = null;
    const n = byId.get(id), groups = {};
    for (const a of adj.get(id)) (groups[WORDS[a.e.type][a.out?0:1]] ||= []).push(a);
    const gens = lineage(id);
    panel(`<h2>${esc(n.name)}</h2><div>${n.year} · ${esc(n.region)}</div>` +
      Object.entries(groups).map(([k,v]) => `<h3>${k}</h3><ul>${v.map(a => item(a.id, a.e.source)).join('')}</ul>`).join('') +
      (gens.length > 1 ? '<h3>Lineage, going back</h3>' + gens.map((g,i) => `<p>${i+1}. ${g.map(x => esc(byId.get(x).name)).join(', ')}</p>`).join('') : ''));
    centre([id]);
  }
  draw();
}
function centre(ids) {
  const xs = ids.map(i => byId.get(i).x), ys = ids.map(i => byId.get(i).y);
  const w = Math.max(...xs)-Math.min(...xs), h = Math.max(...ys)-Math.min(...ys);
  view.k = Math.min(1, (W-140)/(w||1), (H-60)/(h||1));
  view.x = W/2 - (Math.min(...xs)+w/2)*view.k - 40; view.y = H/2 - (Math.min(...ys)+h/2)*view.k; draw();
}
function clear() { selected = path = pathStart = null; panel(''); }

$('panel').addEventListener('click', e => { const id = e.target.dataset.id; if (id) select(id); });
$('search').addEventListener('change', e => { const n = nodes.find(n => n.name.toLowerCase() === e.target.value.trim().toLowerCase()); if (n) { select(n.id); e.target.value=''; e.target.blur(); } });
$('pathBtn').addEventListener('click', e => { pathMode = !pathMode; e.target.setAttribute('aria-pressed', pathMode); clear(); });
addEventListener('keydown', e => { if (e.key === 'Escape') clear(); });
addEventListener('resize', resize);
document.fonts.addEventListener('loadingdone', draw);

const pts = new Map(); let moved = 0;
function zoom(mx,my,f) { const k = Math.max(.15, Math.min(4, view.k*f)); view.x = mx - (mx-view.x)*k/view.k; view.y = my - (my-view.y)*k/view.k; view.k = k; }
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId,[e.offsetX,e.offsetY]); if (pts.size === 1) moved = 0; });
canvas.addEventListener('pointermove', e => {
  const p = pts.get(e.pointerId); if (!p) return;
  const now = [e.offsetX,e.offsetY];
  if (pts.size === 2) {
    const o = [...pts.entries()].find(([i]) => i !== e.pointerId)[1];
    zoom((now[0]+o[0])/2, (now[1]+o[1])/2, Math.hypot(now[0]-o[0],now[1]-o[1]) / (Math.hypot(p[0]-o[0],p[1]-o[1]) || 1)); moved = 99;
  } else { view.x += now[0]-p[0]; view.y += now[1]-p[1]; moved += Math.abs(now[0]-p[0])+Math.abs(now[1]-p[1]); }
  pts.set(e.pointerId, now); draw();
});
canvas.addEventListener('pointerup', e => {
  pts.delete(e.pointerId); if (moved > 8) return;
  let best = null, d = 24;
  for (const n of nodes) { const q = Math.hypot(sx(n.x)-e.offsetX, sy(n.y)-e.offsetY); if (q < d) { d = q; best = n; } }
  if (best) select(best.id); else if (!pathMode) clear();
});
canvas.addEventListener('pointercancel', e => pts.delete(e.pointerId));
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(e.offsetX,e.offsetY,Math.exp(-e.deltaY*.001)); draw(); }, {passive:false});

if (window.DATA) load(window.DATA);
else fetch('data/architecture.json').then(r => r.json()).then(load).catch(() => $('note').textContent = 'Could not load the data file.');
