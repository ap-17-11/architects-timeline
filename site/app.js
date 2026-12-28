// Architects at their birth year, their works at the years they were finished.
import { branches } from './vendor/hairline.js';
import { contours, getGlassEngine } from './vendor/extras.js';
import { background } from './background.js';
import { liquidMark } from './mark.js';
import { cover, fold } from './grid.js';
import { layout, x as yearX } from './timeline.js';
const { gsap, spectral } = window;

const ORDER = ['Europe','Middle East','Africa','South Asia','East Asia','Oceania','North America','Latin America'];
const PIGMENT = {'Europe':'#3d63dd','Middle East':'#d99a00','Africa':'#c4551c','South Asia':'#c9367a','East Asia':'#cf3a32',
  'Oceania':'#10899e','North America':'#2f8f4e','Latin America':'#7a4fc4'};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const field = background($('field'));
const dark = () => document.documentElement.dataset.theme === 'dark';
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const mix = (a,b,t) => String(spectral.mix([new spectral.Color(a),1-t],[new spectral.Color(b),t]));

const scroller = $('timeline');
let people = [], byId = new Map(), works = {}, data, plan, selected = null, region = null, zoom = 1;

const measure = (() => {
  const c = document.createElement('canvas').getContext('2d');
  return (text, bold) => { c.font = `${bold ? 700 : 500} ${bold ? 15 : 13}px Archivo, system-ui`; return c.measureText(text).width; };
})();
const view = () => document.body.dataset.view;
// One trunk down from the name, one branch across to each work.
const tree = b => b.works.length ? `M${b.x} ${b.y+8}V${b.works.at(-1).y}` + b.works.map(w => `M${b.x} ${w.y}H${w.x}`).join('') : '';
const years = () => [1400,1500,1600,1700,1800, ...Array.from({length:19}, (_,i) => 1850+i*10)];

function render() {
  plan = layout(people, works, ORDER, measure, zoom);
  const {width, height, bands, blocks} = plan, bg = css('--background');
  const svg = $('chart');
  svg.setAttribute('width', width); svg.setAttribute('height', height);
  svg.innerHTML =
    years().map(y => `<line class="rule" x1="${yearX(y,zoom)}" x2="${yearX(y,zoom)}" y1="0" y2="${height}"/>`).join('') +
    bands.map(b => `<line class="rule strong" x1="0" x2="${width}" y1="${b.y}" y2="${b.y}"/><text class="band" y="${b.y+19}">${esc(b.name)}</text>`).join('') +
    blocks.map(b => `<g class="block" data-id="${esc(b.p.id)}" style="--c:${PIGMENT[b.p.region]}">` +
      `<path style="stroke:${mix(PIGMENT[b.p.region], bg, .35)}" d="${tree(b)}"/>` +
      `<g class="name" tabindex="0" role="button" aria-label="${esc(b.p.name)}, born ${b.p.year}"><circle cx="${b.x}" cy="${b.y+8}" r="6"/>` +
      `<text x="${b.x+12}" y="${b.y+13}">${esc(b.p.name)} <tspan>${b.p.year}</tspan></text></g>` +
      b.works.map(w => `<g class="work"><rect x="${w.x-3}" y="${w.y-3}" width="7" height="7"/><text x="${w.x+10}" y="${w.y+4}">${esc(w.name)} <tspan>${w.year}</tspan></text></g>`).join('') +
      '</g>').join('') +
    `<g id="axis"><rect width="${width}" height="${32}"/>` + years().map(y => `<text x="${yearX(y,zoom)}" y="20">${y}</text>`).join('') + '</g>';
  pin(); mark();
}
// The year axis stays at the top and the region names at the left while the chart scrolls.
function pin() {
  $('axis')?.setAttribute('transform', `translate(0 ${scroller.scrollTop})`);
  for (const t of document.querySelectorAll('.band')) t.setAttribute('x', scroller.scrollLeft + 12);
}
function mark() {
  $('chart').classList.toggle('focus', !!selected);
  for (const g of document.querySelectorAll('.block')) g.classList.toggle('on', g.dataset.id === selected);
}
function goTo(left, top, smooth) { scroller.scrollTo({left, top, behavior:smooth && !calm ? 'smooth' : 'auto'}); }
function reveal(id) {
  const b = plan.blocks.find(b => b.p.id === id); if (!b) return;
  const room = innerWidth >= 860 && !$('panel').hidden ? 360 : 0;
  goTo(b.x - Math.max(24, (scroller.clientWidth - room - (b.x1 - b.x0))/2), b.y - (innerWidth >= 860 ? 80 : 40), true);
  const path = document.querySelector('.block.on path');
  if (path && !calm) gsap.fromTo(path, {strokeDasharray:path.getTotalLength(), strokeDashoffset:path.getTotalLength()}, {strokeDashoffset:0, duration:.9, ease:'power2.out', clearProps:'strokeDasharray,strokeDashoffset'});
}

function panel(html) {
  $('panel').hidden = !html; document.body.classList.toggle('reading', !!html);
  $('panel').innerHTML = html ? `<button class="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>${html}` : '';
}
// A tile pattern unique to each architect: the same name always draws the same one.
const pattern = n => `<css-doodle seed="${esc(n.id)}" aria-hidden="true">@grid: 12x1 / 100% 24px; background: @p(currentColor, currentColor, transparent, var(--highlight)); border-radius: @p(0, 100% 0 0 0, 0 100% 0 0, 50%, 100% 100% 0 0);</css-doodle>`;
const search = q => `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(q)}`;
function select(id) {
  const n = byId.get(id), list = works[id] || [];
  selected = id;
  panel(`<h2>${esc(n.name)}</h2><p>Born ${n.year} · ${esc(n.region)}</p>` + pattern(n) +
    (list.length ? `<h3>Works</h3><ul>${list.map(([y,w]) => `<li><time>${y}</time><a href="${search(w)}" target="_blank" rel="noopener">${esc(w)}</a></li>`).join('')}</ul>`
                 : '<p>No works listed yet.</p>') +
    '<p class="links">' + (view() === 'home' ? '<button class="onmap">Show on timeline</button>' : '') +
    `<a href="${search(n.name)}" target="_blank" rel="noopener">Look up on Wikipedia</a></p>`);
  $('panel').scrollTop = 0;
  history.replaceState(null, '', '#' + encodeURIComponent(id));
  mark();
  if (view() === 'timeline') reveal(id);
}
function clear() { selected = null; panel(''); history.replaceState(null, '', location.pathname); mark(); }

let stopAscii;
function list() {
  const typed = fold($('search').value);
  const rows = people.filter(n => (!region || n.region === region) && fold(n.name + ' ' + (works[n.id] || []).map(w => w[1]).join(' ')).includes(typed))
    .sort((a,b) => a.year - b.year);
  $('list').innerHTML = rows.map(n => cover(n, esc)).join('');
  $('empty').hidden = rows.length > 0;
  stopAscii?.(); stopAscii = rows.length ? null : contours($('empty').querySelector('pre'));
}
function show(name) {
  document.body.dataset.view = name;
  $('viewBtn').textContent = name === 'home' ? 'Timeline' : 'Covers';
  if (name === 'timeline') { stopAscii?.(); stopAscii = null; pin(); } else list();
}
// A name or a building; a building leads to its architect.
function find(text) {
  const q = fold(text); if (!q) return;
  return people.find(p => fold(p.name) === q) || people.find(p => (works[p.id] || []).some(w => fold(w[1]) === q));
}

function rescale(f) {
  const next = Math.max(.5, Math.min(2, zoom*f)); if (next === zoom) return;
  const centre = (scroller.scrollLeft + scroller.clientWidth/2) / zoom, top = scroller.scrollTop / plan.height;
  zoom = next; render(); goTo(centre*zoom - scroller.clientWidth/2, top*plan.height);
}

// Poster: the whole timeline, drawn again in the chosen colours.
async function savePoster(theme) {
  let poster;
  try { poster = theme ? await (await fetch(`assets/${theme}.json`)).json() : null; }
  catch { $('note').textContent = 'Could not load that poster style. Try again.'; return; }
  const c = document.createElement('canvas'), g = c.getContext('2d'), {width, height, bands, blocks} = plan, scale = Math.min(2, Math.sqrt(16e6/(width*(height+120))));   // phones refuse canvases past about 16 million pixels
  const ink = poster ? {bg:poster.bg, fg:poster.text, muted:poster.road_secondary, line:poster.road_residential}
    : {bg:css('--background'), fg:css('--foreground'), muted:css('--muted-foreground'), line:css('--rule')};
  c.width = width*scale; c.height = (height+120)*scale; g.scale(scale, scale);
  g.fillStyle = ink.bg; g.fillRect(0,0,width,height+120);
  const text = (t, x, y, colour, size = 13, weight = 500) => { g.fillStyle = colour; g.font = `${weight} ${size}px Archivo, system-ui`; g.fillText(t, x, y); };
  g.strokeStyle = ink.line;
  for (const y of years()) { g.beginPath(); g.moveTo(yearX(y,zoom),0); g.lineTo(yearX(y,zoom),height); g.stroke(); text(y, yearX(y,zoom)+4, 20, ink.muted); }
  for (const b of bands) { g.fillStyle = ink.line; g.fillRect(0,b.y,width,1); text(b.name, 12, b.y+19, ink.muted, 14, 700); }
  for (const b of blocks) {
    const colour = poster ? poster.road_primary : PIGMENT[b.p.region];
    g.strokeStyle = colour; g.stroke(new Path2D(tree(b)));
    g.fillStyle = colour; g.beginPath(); g.arc(b.x, b.y+8, 6, 0, 7); g.fill();
    text(`${b.p.name} ${b.p.year}`, b.x+12, b.y+13, ink.fg, 15, 700);
    for (const w of b.works) { g.fillStyle = colour; g.fillRect(w.x-3, w.y-3, 7, 7); text(`${w.name} ${w.year}`, w.x+10, w.y+4, ink.fg); }
  }
  text('Architects and what they built', 24, height+66, ink.fg, 40, 700);
  text(`Architecture Atlas · ${data.status === 'starter' ? 'unchecked starter data' : 'data from Wikidata'} · ${new Date().toISOString().slice(0,10)}`, 24, height+98, ink.muted);
  c.toBlob(blob => {
    if (!blob) { $('note').textContent = 'The poster is too large for this device. Zoom out and try again.'; return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'architecture-atlas.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}

// Theme button, with a Liquid Glass lens over it where WebGL2 is available.
function paintTheme() {
  $('theme').setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode');
  $('note-art').src = `assets/note-${dark() ? 'dark' : 'light'}.svg`;
  field?.theme(); if (plan) render();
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
  data = d; works = d.works || {};
  people = d.nodes.filter(n => n.kind === 'person' && ORDER.includes(n.region));
  byId = new Map(people.map(p => [p.id, p]));
  $('names').innerHTML = [...people.map(p => p.name), ...new Set(Object.values(works).flat().map(w => w[1]))].map(n => `<option value="${esc(n)}">`).join('');
  $('regions').innerHTML = ORDER.filter(r => people.some(p => p.region === r))
    .map(r => `<button data-region="${r}" aria-pressed="false" style="--c:${PIGMENT[r]}"><i></i>${r}</button>`).join('');
  $('note').textContent = d.status === 'starter' ? `${people.length} architects, not yet checked against sources` : `${people.length} architects from Wikidata`;
  paintTheme(); field?.resize(innerWidth, innerHeight); render();
  goTo(yearX(1860, zoom) - 24, 0);
  const linked = decodeURIComponent(location.hash.slice(1));
  if (byId.has(linked)) select(linked);
}

$('panel').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.classList.contains('onmap')) { show('timeline'); select(selected); } else clear();
});
$('chart').addEventListener('click', e => { const g = e.target.closest('.block'); if (g) select(g.dataset.id); else clear(); });
$('chart').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.name')) { e.preventDefault(); select(e.target.closest('.block').dataset.id); } });
scroller.addEventListener('scroll', pin, {passive:true});
// Drag with a mouse; touch and trackpads scroll natively.
let drag = null;
scroller.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) drag = {x:e.clientX + scroller.scrollLeft, y:e.clientY + scroller.scrollTop, moved:false}; });
addEventListener('pointermove', e => {
  if (!drag) return;
  const left = drag.x - e.clientX, top = drag.y - e.clientY;
  drag.moved ||= Math.abs(left - scroller.scrollLeft) + Math.abs(top - scroller.scrollTop) > 4;
  if (drag.moved) goTo(left, top);
});
addEventListener('pointerup', () => { if (drag?.moved) addEventListener('click', e => e.stopPropagation(), {capture:true, once:true}); drag = null; });
$('zoomIn').addEventListener('click', () => rescale(1.25));
$('zoomOut').addEventListener('click', () => rescale(.8));
$('search').addEventListener('change', e => { const p = find(e.target.value); if (p) { select(p.id); e.target.value = ''; e.target.blur(); if (view() === 'home') list(); } });
$('search').addEventListener('input', () => { if (view() === 'home') list(); });
$('regions').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  region = region === b.dataset.region ? null : b.dataset.region;
  for (const x of $('regions').children) x.setAttribute('aria-pressed', x.dataset.region === region);
  list();
});
$('list').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.id); });
$('viewBtn').addEventListener('click', () => { show(view() === 'home' ? 'timeline' : 'home'); if (selected) select(selected); });
$('posterMenu').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('posterMenu').hidePopover(); savePoster(b.dataset.poster); } });
let figure;
$('aboutBtn').addEventListener('click', () => { $('about').showModal(); figure ||= branches($('figure'), {play:!calm, label:'A branching history that rises under the pointer'}); });
liquidMark($('mark')).catch(err => console.warn('Logo effect unavailable', err));
addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) clear(); });
addEventListener('resize', () => field?.resize(innerWidth, innerHeight));
document.fonts.addEventListener('loadingdone', () => plan && render());

fetch('data/architecture.json').then(r => r.json()).then(load)
  .catch(err => { console.error(err); $('note').textContent = 'Could not load the data. Reload the page.'; });
