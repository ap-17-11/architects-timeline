// Field-agnostic: names, regions and links all come from the data file.
import * as THREE from './vendor/three.module.js';
import { branches } from './vendor/hairline.js';
import { contours, getGlassEngine } from './vendor/extras.js';
import { background } from './background.js';
import { liquidMark } from './mark.js';
import { cover, fold } from './grid.js';
const { gsap, spectral } = window;

const WORDS = {worked_for:['Worked for','Employed'], studied_at:['Studied at','Students'], studied_under:['Studied under','Taught'],
  taught_at:['Taught at','Teachers'], founded:['Founded','Founded by'], member_of:['Member of','Members'], influenced_by:['Influenced by','Influenced']};
const ORDER = ['Europe','Middle East','Africa','South Asia','East Asia','Oceania','North America','Latin America','Institutions'];
const PIGMENT = {'Europe':'#3d63dd','Middle East':'#d99a00','Africa':'#c4551c','South Asia':'#c9367a','East Asia':'#cf3a32',
  'Oceania':'#10899e','North America':'#2f8f4e','Latin America':'#7a4fc4','Institutions':'#8a827a'};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const time = s => calm ? 0 : s;

const map = $('map'), ctx = map.getContext('2d');
const field = background($('field'));
const dark = () => document.documentElement.dataset.theme === 'dark';
let poster = null; // colours of the poster being drawn, else null
let renderer = null;
try { renderer = new THREE.WebGLRenderer({canvas:$('gl'), antialias:true, alpha:true}); } catch { /* 2D dots are drawn instead */ }
const scene = new THREE.Scene(), world = new THREE.Group(), camera = new THREE.OrthographicCamera(0,1,0,1,-1e5,1e5);
world.matrixAutoUpdate = false; scene.add(world);

let nodes = [], byId = new Map(), edges = [], adj = new Map(), bands = [], size = {}, maxYear = 2000, minYear = 1350;
let selected = null, path = null, pathStart = null, pathMode = false, region = null, model = false, W = 0, H = 0, data;
const view = {px:0, py:0, k:1, a:0, p:0};
const show = {year:2100};

const hash = s => [...s].reduce((h,c) => (h*31 + c.charCodeAt(0)) >>> 0, 7);
// Time axis: the centuries before 1850 are compressed.
const tx = y => y < 1850 ? (y-1350)*1.2 : 600 + (y-1850)*9;
const born = n => Math.max(0, Math.min(1, (show.year - n.year)/12));
const top = n => n.h * born(n) * Math.sin(view.p) / Math.sin(.95);

// World (x = time, y = region, z = height) to screen. The WebGL group uses the same matrix.
function matrix() {
  const {px,py,k,a,p} = view, c = Math.cos(a), s = Math.sin(a), cp = Math.cos(p), sp = Math.sin(p);
  return [k*c, -k*s, 0, W/2 - k*(c*px - s*py),
          k*cp*s, k*cp*c, -k*sp, H/2 - k*cp*(s*px + c*py),
          sp*s, sp*c, cp, -sp*(s*px + c*py)];
}
function project(x,y,z) { const m = matrix(); return [m[0]*x+m[1]*y+m[3], m[4]*x+m[5]*y+m[6]*z+m[7]]; }
const at = n => project(n.x, n.y, top(n));
function pan(dx,dy) {
  const c = Math.cos(view.a), s = Math.sin(view.a), u = dx/view.k, v = dy/(view.k*Math.cos(view.p));
  view.px -= c*u + s*v; view.py -= -s*u + c*v;
}

const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const ink = () => poster
  ? {bg:poster.bg, fg:poster.text, muted:poster.road_secondary, line:poster.road_residential, accent:poster.road_motorway}
  : {bg:css('--background'), fg:css('--foreground'), muted:css('--muted-foreground'), line:css('--rule'), accent:css('--primary')};
const pigment = region => poster ? poster.road_primary : PIGMENT[region];
const mixed = (a,b) => a === b ? a : String(spectral.mix([new spectral.Color(a),.5],[new spectral.Color(b),.5]));

let columns, faint, strong, grid;
function column() {
  const g = new THREE.BoxGeometry(1,1,1).toNonIndexed().translate(0,0,.5);
  const nor = g.attributes.normal, shade = [];
  for (let i=0;i<nor.count;i++) { const v = nor.getZ(i) > .5 ? 1 : Math.abs(nor.getX(i)) > .5 ? .5 : .7; shade.push(v,v,v); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(shade,3));
  return g;
}
function lines(pairs, opacity, segments) {
  const pos = [], col = [];
  for (const [a,b] of pairs) {
    const A = byId.get(a), B = byId.get(b), ca = pigment(A.region), cb = pigment(B.region);
    const stops = [new THREE.Color(ca), new THREE.Color(mixed(ca,cb)), new THREE.Color(cb)];
    const rise = Math.min(220, Math.hypot(B.x-A.x, B.y-A.y)*.18) * Math.sin(view.p);
    const point = i => { const t = i/segments, z = top(A)*(1-t) + top(B)*t + Math.sin(Math.PI*t)*rise;
      return [A.x+(B.x-A.x)*t, A.y+(B.y-A.y)*t, z]; };
    const colour = t => t < .5 ? stops[0].clone().lerp(stops[1], t*2) : stops[1].clone().lerp(stops[2], t*2-1);
    for (let i=0;i<segments;i++) for (const j of [i,i+1]) { pos.push(...point(j)); col.push(...colour(j/segments).toArray()); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col,3));
  const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({vertexColors:true, transparent:true, opacity, depthTest:false}));
  l.frustumCulled = false;
  return l;
}

const chain = () => path ? path.slice(1).map((id,i) => [path[i], id]) : selected ? adj.get(selected).map(a => [selected, a.id]) : [];
function focus() {
  if (path) return new Set(path);
  if (selected) return new Set([selected, ...adj.get(selected).map(a => a.id)]);
  return region ? new Set(nodes.filter(n => n.region === region).map(n => n.id)) : null;
}

const reveal = {t:1};
let built = '';
function sync() {
  if (!renderer) return;
  const f = focus(), bg = new THREE.Color(ink().bg), dummy = new THREE.Object3D(), c = new THREE.Color();
  nodes.forEach((n,i) => {
    const w = born(n) ? (n.kind === 'person' ? 7 : 12) / Math.min(1.4, Math.max(.6, view.k)) : 0;
    dummy.position.set(n.x, n.y, 0); dummy.scale.set(w, w, Math.max(.1, top(n))); dummy.updateMatrix();
    columns.setMatrixAt(i, dummy.matrix);
    c.set(pigment(n.region)); if (f && !f.has(n.id)) c.lerp(bg, .82);
    columns.setColorAt(i, c);
  });
  columns.instanceMatrix.needsUpdate = columns.instanceColor.needsUpdate = true;
  // Rebuild lines only when heights, years or the selection change, not on pan or zoom.
  const key = [view.p.toFixed(3), Math.floor(show.year), selected, path, dark(), poster?.name].join('|');
  if (key !== built) {
    built = key;
    for (const l of [faint,strong]) if (l) { world.remove(l); l.geometry.dispose(); l.material.dispose(); }
    const alive = ([a,b]) => born(byId.get(a)) && born(byId.get(b));
    faint = lines(edges.map(e => [e.from,e.to]).filter(alive), f && (selected||path) ? .07 : .3, 16);
    strong = lines(chain().filter(alive), 1, 32);
    world.add(faint, strong);
  }
  const count = strong.geometry.attributes.position.count;
  strong.geometry.setDrawRange(0, Math.floor(count*reveal.t/2)*2);
}

let queued = false;
function draw() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
function frame() {
  queued = false;
  if (!W) return;
  sync();
  if (renderer) {
    const m = matrix();
    world.matrix.set(m[0],m[1],m[2],m[3], m[4],m[5],m[6],m[7], m[8],m[9],m[10],m[11], 0,0,0,1);
    world.matrixWorldNeedsUpdate = true;
    renderer.render(scene, camera);
  }
  overlay();
}

function overlay() {
  const {fg, muted, line, bg, accent} = ink();
  const font = s => `500 ${s}px Archivo, system-ui`;
  ctx.fontStretch = 'semi-condensed';
  ctx.clearRect(0,0,W,H);
  ctx.lineWidth = 1;
  const end = tx(maxYear)+120, start = tx(minYear)-60;
  const rule = (a,b,colour) => { ctx.strokeStyle = colour; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); };
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = font(12);
  for (const b of bands) {
    rule(project(start,b.y,0), project(end,b.y,0), line);
    const [x,y] = project(start,b.y,0);
    ctx.fillStyle = muted; ctx.fillText(b.name, model ? x : Math.max(12,x), y+16);
  }
  for (const year of [1400,1500,1600,1700,1800,1850,1900,1925,1950,1975,2000]) {
    if (year < minYear || year > maxYear) continue;
    const a = project(tx(year), bands[0].y-30, 0), b = project(tx(year), size.h, 0);
    ctx.setLineDash([2,6]); rule(a,b,line); ctx.setLineDash([]);
    ctx.fillStyle = muted; ctx.fillText(year, b[0]-12, b[1]+16);
  }
  if (!renderer) for (const [a,b] of chain()) rule(at(byId.get(a)), at(byId.get(b)), accent);
  const f = focus(), taken = [];
  const shown = nodes.filter(born).map(n => [n, at(n)]).filter(([,[x,y]]) => x > -160 && x < W+20 && y > -20 && y < H+20);
  for (const [,[x,y]] of shown) taken.push([x-5,y-5,x+5,y+5]);
  if (f) shown.sort((a,b) => f.has(b[0].id) - f.has(a[0].id));
  ctx.font = font(13); ctx.lineJoin = 'round';
  let labels = 0;
  for (const [n,[x,y]] of shown) {
    if (!renderer) { ctx.fillStyle = pigment(n.region); ctx.fillRect(x-4,y-4,8,8); }
    if ((f && !f.has(n.id)) || labels > 140) continue;
    const w = ctx.measureText(n.name).width;
    for (const [lx,ly] of [[x+9,y+4], [x-9-w,y+4], [x-w/2,y-11], [x-w/2,y+19]]) {
      const box = [lx-2, ly-12, lx+w+2, ly+4];
      if (taken.some(t => box[0]<t[2] && box[2]>t[0] && box[1]<t[3] && box[3]>t[1])) continue;
      taken.push(box); labels++;
      ctx.strokeStyle = bg; ctx.lineWidth = 3; ctx.strokeText(n.name, lx, ly);
      ctx.fillStyle = n.id === selected || path?.includes(n.id) ? accent : fg; ctx.fillText(n.name, lx, ly);
      ctx.lineWidth = 1; break;
    }
  }
}

function resize() {
  const d = Math.min(2, devicePixelRatio || 1);
  W = map.clientWidth; H = map.clientHeight; map.width = W*d; map.height = H*d; ctx.setTransform(d,0,0,d,0,0);
  renderer?.setPixelRatio(d); renderer?.setSize(W,H,false); field?.resize(W,H);
  camera.right = W; camera.bottom = H; camera.updateProjectionMatrix(); draw();
}

// Frame a set of nodes in the free area left by the header, footer and panel, at the current view angle.
function frameOn(ids, seconds = .9) {
  const wide = W >= 860, panel = !$('panel').hidden;
  const free = {l:0, r: wide && panel ? W-360 : W, t: wide ? 120 : document.querySelector('header').offsetHeight,
                b: !wide && panel ? $('panel').offsetTop : H-140};
  const a = model ? -.42 : 0, p = model ? .95 : 0, c = Math.cos(a), s = Math.sin(a), cp = Math.cos(p), sp = Math.sin(p);
  const pts = ids.map(i => byId.get(i)).map(n => [c*n.x - s*n.y, cp*(s*n.x + c*n.y) - sp*n.h*sp/Math.sin(.95)]);
  const us = pts.map(q => q[0]), vs = pts.map(q => q[1]);
  let k = Math.min(1.3, (free.r-free.l-(wide ? 280 : 150))/(Math.max(...us)-Math.min(...us)||1), (free.b-free.t-50)/(Math.max(...vs)-Math.min(...vs)||1));
  let u = (Math.min(...us)+Math.max(...us))/2, v = (Math.min(...vs)+Math.max(...vs))/2;
  // Too spread out to read: stay on the first name instead of shrinking everything.
  if (k < (path ? .25 : .5)) { k = .6; [u,v] = pts[0]; }
  u += (W/2 - (free.l+free.r)/2)/k; v += (H/2 - (free.t+free.b)/2)/k;
  gsap.to(view, {px: c*u + s*v/cp, py: -s*u + c*v/cp, k, duration:time(seconds), ease:'expo.out', overwrite:'auto', onUpdate:draw});
  draw();
}
function home(seconds) {
  // Phones open on the modern period at a readable scale rather than the whole timeline.
  const k = Math.max(.45, Math.min(1, (H-280)/size.h));
  const px = W >= 860 ? tx(maxYear) - (W/2-120)/k : tx(1915);
  gsap.to(view, {px, py: size.h/2 - 25/k, k, duration:time(seconds), ease:'expo.out', overwrite:'auto', onUpdate:draw});
}
function setModel(on) {
  model = on;
  $('flatBtn').setAttribute('aria-pressed', !on); $('modelBtn').setAttribute('aria-pressed', on);
  gsap.to(view, {a: on ? -.42 : 0, p: on ? .95 : 0, duration:time(1.4), ease:'expo.inOut', onUpdate:draw});
  draw();
}

function setYear(y) { show.year = y; $('year').value = y; $('yearOut').textContent = Math.min(maxYear, Math.floor(y)); draw(); }
let playing = null;
function stop() { playing?.kill(); playing = null; $('play').textContent = 'Play'; }
function play() {
  if (playing) return stop();
  clear(); $('play').textContent = 'Pause';
  const from = show.year >= maxYear+12 ? 1840 : show.year;
  playing = gsap.fromTo(show, {year:from}, {year:maxYear+12, duration:(maxYear+12-from)/16, ease:'none', onUpdate:() => setYear(show.year), onComplete:stop});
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
function panel(html) {
  $('panel').hidden = !html; document.body.classList.toggle('reading', !!html);
  $('panel').innerHTML = html ? `<button class="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>${html}` : '';
}
// Birth-year gaps only mean something between two people.
function gap(a,b) {
  const A = byId.get(a), B = byId.get(b), d = B.year - A.year;
  return A.kind !== 'person' || B.kind !== 'person' ? '' : d ? `<br>born ${Math.abs(d)} years ${d > 0 ? 'later' : 'earlier'}` : '<br>born the same year';
}
function step(a,b) { const l = adj.get(a).find(x => x.id === b); return `<li class="dim">${WORDS[l.e.type][l.out?0:1]}${gap(a,b)}</li>`; }
function drawIn() { gsap.fromTo(reveal, {t:0}, {t:1, duration:time(1), ease:'power2.inOut', onUpdate:draw}); }

function select(id) {
  stop(); setYear(maxYear+12);
  if (pathMode) {
    if (!pathStart) { pathStart = selected = id; path = null; panel(`<h2>From ${esc(byId.get(id).name)}</h2><p>Search or tap a second name</p>`); frameOn([id]); }
    else {
      path = shortest(pathStart, id); selected = null;
      panel(path ? `<h2>${path.length-1} step${path.length === 2 ? '' : 's'} apart</h2><ul>${path.map((p,i) => (i ? step(path[i-1],p) : '') + item(p)).join('')}</ul>`
                 : '<h2>No connection found</h2><p>Nothing in this data links them yet. Try another name.</p><pre class="ascii" aria-hidden="true"></pre>');
      if (!path) play_ascii($('panel').querySelector('.ascii'));
      pathStart = null; frameOn(path || [id]);
    }
  } else {
    selected = id; path = null;
    const n = byId.get(id), groups = {};
    for (const a of adj.get(id)) (groups[WORDS[a.e.type][a.out?0:1]] ||= []).push(a);
    const gens = lineage(id);
    panel(`<h2>${esc(n.name)}</h2><p>${n.year} · ${esc(n.region)}</p>` + pattern(n) +
      Object.entries(groups).map(([k,v]) => `<h3>${k}</h3><ul>${v.map(a => item(a.id, a.e.source)).join('')}</ul>`).join('') +
      (gens.length > 1 ? '<h3>Lineage, going back</h3>' + gens.map((g,i) => `<p>${i+1}. ${g.map(x => esc(byId.get(x).name)).join(', ')}</p>`).join('') : '') +
      `<p class="links">` + (view_() === 'home' ? '<button class="onmap">Show on map</button>' : '') + `<a href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(n.name)}" target="_blank" rel="noopener">Look up on Wikipedia</a>` +
      (/^Q\d+$/.test(n.id) ? `<a href="https://www.wikidata.org/wiki/${n.id}" target="_blank" rel="noopener">Wikidata record</a>` : '') + '</p>');
    history.replaceState(null, '', '#' + encodeURIComponent(id));
    frameOn([id, ...adj.get(id).map(a => a.id)]);
  }
  $('panel').scrollTop = 0; drawIn();
}
function clear() { selected = path = pathStart = null; panel(''); history.replaceState(null, '', location.pathname); draw(); }
// A tile pattern unique to each entry: the same name always draws the same one.
const pattern = n => `<css-doodle seed="${esc(n.id)}" aria-hidden="true">@grid: 12x1 / 100% 24px; background: @p(currentColor, currentColor, transparent, var(--highlight)); border-radius: @p(0, 100% 0 0 0, 0 100% 0 0, 50%, 100% 100% 0 0);</css-doodle>`;
let stopAscii;
function play_ascii(el) { stopAscii?.(); stopAscii = contours(el); }

async function savePoster(theme) {
  try { poster = theme ? await (await fetch(`assets/${theme}.json`)).json() : null; }
  catch { $('note').textContent = 'Could not load that poster style. Try again.'; return; }
  const s = 2000/Math.max(W,H), cut = 100*s, c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = W*s; c.height = H*s - cut + 260;
  const {bg, fg, muted} = ink();
  x.fillStyle = bg; x.fillRect(0,0,c.width,c.height);
  queued = false; frame();               // WebGL must be copied in the same task it is rendered
  if (!poster && field) x.drawImage($('field'), 0,-cut, W*s, H*s);
  if (renderer) x.drawImage($('gl'), 0,-cut, W*s, H*s);
  x.drawImage(map, 0,-cut, W*s, H*s);
  const title = path ? `${byId.get(path[0]).name} to ${byId.get(path.at(-1)).name}` : selected ? byId.get(selected).name : 'Who learned from whom';
  x.fillStyle = bg; x.fillRect(0, H*s-cut, c.width, 260);
  x.fillStyle = fg; x.fillRect(60, H*s-cut+40, c.width-120, 3);
  x.font = "700 80px Archivo, system-ui"; x.fillText(title, 60, H*s-cut+140, c.width-120);
  x.fillStyle = muted; x.font = "500 30px Archivo, system-ui";
  x.fillText(`Architecture Atlas · ${data.status === 'starter' ? 'unchecked starter data' : 'data from Wikidata'} · ${new Date().toISOString().slice(0,10)}`, 60, H*s-cut+205, c.width-120);
  poster = null; draw();
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'architecture-atlas.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); });
}

// Front page: covers, most connected first, filtered by the search box and region chips.
const view_ = () => document.body.dataset.view;
function show_view(name) {
  document.body.dataset.view = name;
  $('viewBtn').textContent = name === 'home' ? 'Map' : 'Covers';
  if (name === 'map') { stopAscii?.(); stopAscii = null; resize(); } else { stop(); setYear(maxYear+12); }
}
function list() {
  const typed = fold($('search').value);
  const rows = nodes.filter(n => (!region || n.region === region) && fold(n.name).includes(typed))
    .sort((a,b) => adj.get(b.id).length - adj.get(a.id).length || a.name.localeCompare(b.name));
  $('list').innerHTML = rows.map(n => cover(n, esc)).join('');
  $('empty').hidden = rows.length > 0;
  if (rows.length) { stopAscii?.(); stopAscii = null; } else play_ascii($('empty').querySelector('pre'));
}

// Theme button, with a Liquid Glass lens over it where WebGL2 is available.
function paintTheme() {
  $('theme').setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode');
  $('note-art').src = `assets/note-${dark() ? 'dark' : 'light'}.svg`;
  field?.theme(); built = ''; draw();
}
$('theme').addEventListener('click', () => {
  const next = dark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch { /* private window: the choice lasts this visit */ }
  paintTheme(); glassView && (glassView.dirty = true, glass.wake());
});
let glass = null, glassView = null;
try {
  glass = getGlassEngine();
  if (glass) {
    const button = $('theme'), canvas = button.querySelector('canvas'), pad = 10;
    glassView = {canvas, ctx:canvas.getContext('2d'), dirty:true, visible:true, step:() => false, lost:() => canvas.remove(),
      drawn() {}, lens() {
        const box = button.getBoundingClientRect(), w = box.width, h = box.height;
        Object.assign(canvas.style, {left:`${-pad-2}px`, top:`${-pad-2}px`, width:`${w+2*pad}px`, height:`${h+2*pad}px`});
        return {left:-pad-2, top:-pad-2, width:w+2*pad, height:h+2*pad, unit:.6, cx:pad+w/2, cy:pad+h/2, hx:w/2, hy:h/2, radius:h/2, bodyX:0,
          bevel:12, shadow:.18, shadowSoftness:8, shadowOffset:3, strength:1, color: dark() ? [.06,.08,.15] : [1,1,1], surface: dark() ? [.06,.08,.15] : [1,1,1],
          edgeClear:.6, border:[1,1,1], borderAlpha: dark() ? .2 : .5, borderWidth:1, cursorLight:true, screenX:box.left, screenY:box.top};
      }};
    glass.add(glassView); glass.wake();
  }
} catch (err) { console.warn('Glass effect unavailable', err); }

function load(d) {
  data = d;
  nodes = d.nodes; byId = new Map(nodes.map(n => [n.id,n]));
  edges = d.edges.filter(e => byId.has(e.from) && byId.has(e.to) && WORDS[e.type]);
  adj = new Map(nodes.map(n => [n.id,[]]));
  for (const e of edges) { adj.get(e.from).push({id:e.to, e, out:true}); adj.get(e.to).push({id:e.from, e, out:false}); }
  // A band grows with the number of names in it.
  let y = 0;
  bands = ORDER.filter(r => nodes.some(n => n.region === r)).map(name => {
    const count = nodes.filter(n => n.region === name).length, h = Math.max(120, Math.min(520, count*7)), band = {name, y, h};
    y += h; return band;
  });
  size = {h:y};
  for (const n of nodes) {
    const b = bands.find(b => b.name === n.region);
    n.x = tx(n.year); n.y = b.y + 26 + hash(n.id) % (b.h-40); n.h = 8 + Math.sqrt(adj.get(n.id).length)*34;
  }
  nodes.sort((a,b) => adj.get(b.id).length - adj.get(a.id).length);
  maxYear = Math.max(...nodes.map(n => n.year)); minYear = Math.min(...nodes.map(n => n.year));
  $('year').min = minYear; $('year').max = maxYear+12;
  $('note').textContent = d.status === 'starter' ? `${nodes.length} entries, not yet checked against sources` : `${nodes.length} entries from Wikidata`;
  $('names').innerHTML = nodes.map(n => `<option value="${esc(n.name)}">`).join('');
  $('regions').innerHTML = bands.map(b => `<button aria-pressed="false" data-region="${esc(b.name)}" style="--c:${PIGMENT[b.name]}"><i></i>${esc(b.name)}</button>`).join('');
  if (renderer) {
    columns = new THREE.InstancedMesh(column(), new THREE.MeshBasicMaterial({vertexColors:true, side:THREE.DoubleSide}), nodes.length);
    columns.frustumCulled = false; columns.renderOrder = 1; world.add(columns);
  }
  paintTheme(); resize(); home(0); setYear(maxYear+12);
  // One opening moment: the modern period assembles itself.
  list();
  const linked = decodeURIComponent(location.hash.slice(1));
  if (byId.has(linked)) select(linked);
  else if (!calm) { show.year = 1860; playing = gsap.to(show, {year:maxYear+12, duration:3.2, ease:'power2.out', onUpdate:() => setYear(show.year), onComplete:stop}); }
}

$('panel').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('onmap')) { show_view('map'); select(selected); } else b.dataset.id ? select(b.dataset.id) : clear(); });
$('search').addEventListener('change', e => { const n = nodes.find(n => n.name.toLowerCase() === e.target.value.trim().toLowerCase()); if (n) { select(n.id); e.target.value=''; e.target.blur(); if (view_() === 'home') list(); } });
$('pathBtn').addEventListener('click', () => { pathMode = !pathMode; $('pathBtn').setAttribute('aria-pressed', pathMode); clear(); });
$('regions').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  region = region === b.dataset.region ? null : b.dataset.region;
  for (const x of $('regions').children) x.setAttribute('aria-pressed', x.dataset.region === region);
  list();
});
$('list').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.id); });
$('viewBtn').addEventListener('click', () => {
  const next = view_() === 'home' ? 'map' : 'home';
  show_view(next); if (selected) select(selected); else if (next === 'map') home(0);
});
$('search').addEventListener('input', () => { if (view_() === 'home') list(); });
liquidMark($('mark')).catch(err => console.warn('Logo effect unavailable', err));
$('flatBtn').addEventListener('click', () => setModel(false));
$('modelBtn').addEventListener('click', () => setModel(true));
$('play').addEventListener('click', play);
$('year').addEventListener('input', e => { stop(); setYear(+e.target.value); });
$('posterMenu').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('posterMenu').hidePopover(); savePoster(b.dataset.poster); } });
let figure;
$('aboutBtn').addEventListener('click', () => { $('about').showModal(); figure ||= branches($('figure'), {play:!calm, label:'A branching history that rises under the pointer'}); });

const pts = new Map(); let moved = 0;
function zoom(mx,my,f) {
  const k = Math.max(.2, Math.min(4, view.k*f)), r = k/view.k;
  pan((mx-W/2)*(1-r), (my-H/2)*(1-r)); view.k = k;
}
map.addEventListener('pointerdown', e => { gsap.killTweensOf(view, 'px,py,k'); map.setPointerCapture(e.pointerId); pts.set(e.pointerId,[e.offsetX,e.offsetY]); if (pts.size === 1) moved = 0; });
map.addEventListener('pointermove', e => {
  const p = pts.get(e.pointerId); if (!p) return;
  const now = [e.offsetX,e.offsetY], dx = now[0]-p[0], dy = now[1]-p[1];
  if (pts.size === 2) {
    const o = [...pts.entries()].find(([i]) => i !== e.pointerId)[1];
    pan(dx/2, dy/2);
    zoom((now[0]+o[0])/2, (now[1]+o[1])/2, Math.hypot(now[0]-o[0],now[1]-o[1]) / (Math.hypot(p[0]-o[0],p[1]-o[1]) || 1)); moved = 99;
  } else {
    moved += Math.abs(dx)+Math.abs(dy);
    if (model && !e.shiftKey) { view.a += dx*.005; view.p = Math.max(.2, Math.min(1.3, view.p - dy*.004)); }
    else pan(dx,dy);
  }
  pts.set(e.pointerId, now); draw();
});
map.addEventListener('pointerup', e => {
  pts.delete(e.pointerId); if (moved > 8) return;
  let best = null, d = 24;
  for (const n of nodes) { if (!born(n)) continue; const [x,y] = at(n), q = Math.hypot(x-e.offsetX, y-e.offsetY); if (q < d) { d = q; best = n; } }
  if (best) select(best.id); else if (!pathMode) clear();
});
map.addEventListener('pointercancel', e => pts.delete(e.pointerId));
map.addEventListener('wheel', e => { e.preventDefault(); gsap.killTweensOf(view, 'px,py,k'); zoom(e.offsetX,e.offsetY,Math.exp(-e.deltaY*.0015)); draw(); }, {passive:false});
map.addEventListener('keydown', e => {
  const move = {ArrowLeft:[60,0], ArrowRight:[-60,0], ArrowUp:[0,60], ArrowDown:[0,-60]}[e.key];
  if (move) pan(...move); else if (e.key === '+' || e.key === '=') zoom(W/2,H/2,1.25); else if (e.key === '-') zoom(W/2,H/2,.8); else return;
  e.preventDefault(); draw();
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) clear(); });
addEventListener('resize', resize);
document.fonts.addEventListener('loadingdone', draw);

fetch('data/architecture.json').then(r => r.json()).then(load)
  .catch(err => { console.error(err); $('note').textContent = 'Could not load the data. Reload the page.'; });
