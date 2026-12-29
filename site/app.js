// Architects at their birth year, their works at the years they were finished.
import { contours, getGlassEngine } from './vendor/extras.js';
import { background } from './background.js';
import { cover, fold } from './grid.js';
import { layout, x as yearX } from './timeline.js';
import { cadCursor } from './cursor.js';
const { gsap, spectral } = window;

const ORDER = ['Europe','Middle East','Africa','South Asia','East Asia','Rest of Asia','Oceania','North America','Latin America','Elsewhere'];
const PIGMENT = {'Europe':'#3d63dd','Middle East':'#d99a00','Africa':'#c4551c','South Asia':'#c9367a','East Asia':'#cf3a32','Rest of Asia':'#b0683a',
  'Oceania':'#10899e','North America':'#2f8f4e','Latin America':'#7a4fc4','Elsewhere':'#8a827a'};
const STYLES = ['Romanesque','Gothic','Renaissance','Baroque','Ottoman','Islamic','Neoclassical','Revival','Arts and Crafts','Art Nouveau','Art Deco',
  'Modernist','Brutalist','Metabolist','Vernacular','Postmodern','Deconstructivist','High-tech','Contemporary'];
const PAGE = 60;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const field = background($('field'));
const dark = () => document.documentElement.dataset.theme === 'dark';
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const mix = (a,b,t) => String(spectral.mix([new spectral.Color(a),1-t],[new spectral.Color(b),t]));

const scroller = $('timeline');
let people = [], byId = new Map(), works = {}, data, plan, selected = null, region = null, style = null, zoom = 1, shown = PAGE, matches = [], lines = {};

const measure = (() => {
  const c = document.createElement('canvas').getContext('2d'), cache = new Map();
  return (text, bold) => {
    const key = (bold ? 'b' : '') + text;
    if (!cache.has(key)) { c.font = `${bold ? 700 : 500} ${bold ? 15 : 13}px Archivo, system-ui`; cache.set(key, c.measureText(text).width); }
    return cache.get(key);
  };
})();
const view = () => document.body.dataset.view;
// One trunk down from the name, one branch across to each work.
const tree = b => b.works.length ? `M${b.x} ${b.y+8}V${b.works.at(-1).y}` + b.works.map(w => `M${b.x} ${w.y}H${w.x}`).join('') : '';
const years = () => [-3000,-1000,500,1100,1200,1300,1400,1500,1600,1700,1800, ...Array.from({length:19}, (_,i) => 1850+i*10)];
const yearLabel = y => y < 0 ? `${-y} BC` : y;

// Only the part of the chart near the window is drawn, so it can hold tens of thousands of names.
let drawn = null;
const near = () => {
  const {scrollLeft:l, scrollTop:t, clientWidth:w, clientHeight:h} = scroller;
  return {l:l - 600, r:l + w + 600, t:t - 600, b:t + h + 600};
};
const visible = box => plan.blocks.filter(b => b.x1 > box.l && b.x0 < box.r && b.y + b.h > box.t && b.y < box.b);
function paint() {
  drawn = near();
  const {width, height, bands} = plan;
  $('chart').innerHTML =
    years().map(y => `<line class="rule" x1="${yearX(y,zoom)}" x2="${yearX(y,zoom)}" y1="0" y2="${height}"/>`).join('') +
    bands.map(b => `<line class="rule strong" x1="0" x2="${width}" y1="${b.y}" y2="${b.y}"/><text class="band" y="${b.y+19}">${esc(b.name)}</text>`).join('') +
    visible(drawn).map(b => `<g class="block" data-id="${esc(b.p.id)}" style="--c:${PIGMENT[b.p.region]}">` +
      `<path style="stroke:${lines[b.p.region]}" d="${tree(b)}"/>` +
      `<g class="name" tabindex="0" role="button" aria-label="${esc(b.p.name)}, born ${b.p.year}"><circle cx="${b.x}" cy="${b.y+8}" r="6"/>` +
      `<text x="${b.x+12}" y="${b.y+13}">${esc(b.p.name)} <tspan>${b.p.year}${b.more}</tspan></text></g>` +
      b.works.map(w => `<g class="work"><rect x="${w.x-3}" y="${w.y-3}" width="7" height="7"/><text x="${w.x+10}" y="${w.y+4}">${esc(w.name)} <tspan>${w.year}</tspan></text></g>`).join('') +
      '</g>').join('') +
    `<g id="axis"><rect width="${width}" height="32"/>` + years().map(y => `<text x="${yearX(y,zoom)}" y="20">${yearLabel(y)}</text>`).join('') + '</g>';
  pin(); mark();
}
function render() {
  plan = layout(matches, works, ORDER, measure, zoom);
  $('chart').setAttribute('width', plan.width); $('chart').setAttribute('height', plan.height);
  const bg = css('--background');
  for (const r of ORDER) lines[r] = mix(PIGMENT[r], bg, .35);
  paint();
}
// The year axis stays at the top and the region names at the left while the chart scrolls.
function pin() {
  $('axis')?.setAttribute('transform', `translate(0 ${scroller.scrollTop})`);
  for (const t of document.querySelectorAll('.band')) t.setAttribute('x', scroller.scrollLeft + 12);
}
function onScroll() {
  const now = near();
  if (drawn && Math.abs(now.l - drawn.l) < 400 && Math.abs(now.t - drawn.t) < 400) pin(); else paint();
}
function mark() {
  $('chart').classList.toggle('focus', !!selected && !!document.querySelector(`.block[data-id="${CSS.escape(selected)}"]`));
  for (const g of document.querySelectorAll('.block')) g.classList.toggle('on', g.dataset.id === selected);
}
function goTo(left, top, smooth) { scroller.scrollTo({left, top, behavior:smooth && !calm ? 'smooth' : 'auto'}); }
function reveal(id) {
  const b = plan.blocks.find(b => b.p.id === id); if (!b) return;
  const room = innerWidth >= 860 && !$('panel').hidden ? 360 : 0;
  goTo(b.x - Math.max(24, (scroller.clientWidth - room - (b.x1 - b.x0))/2), b.y - (innerWidth >= 860 ? 80 : 40), false);
  paint();
  const path = document.querySelector('.block.on path');
  if (path && !calm) gsap.fromTo(path, {strokeDasharray:path.getTotalLength(), strokeDashoffset:path.getTotalLength()}, {strokeDashoffset:0, duration:.9, ease:'power2.out', clearProps:'strokeDasharray,strokeDashoffset'});
}

function panel(html) {
  $('panel').hidden = !html;
  $('panel').innerHTML = html ? `<button class="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>${html}` : '';
}
const wiki = q => `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(q)}`;
function select(id) {
  const n = byId.get(id), list = works[id] || [];
  selected = id;
  panel(`<h2>${esc(n.name)}</h2><p>Born ${n.year}${n.country ? ' · ' + esc(n.country) : ''}</p>` +
    (n.styles?.length ? `<p class="tags">${n.styles.map(esc).join(', ')}</p>` : '') +
    (list.length ? `<h3>Works</h3><ul>${list.map(([y,w,u]) => `<li><time>${y ?? '—'}</time>${/^https?:\/\//.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(w)}</a>` : `<span>${esc(w)}</span>`}</li>`).join('')}</ul>`
                 : '<p>No works listed yet.</p>') +
    '<p class="links">' + (view() === 'home' ? '<button class="onmap">Show on timeline</button>' : '') +
    (/^https?:\/\//.test(n.site) ? `<a href="${esc(n.site)}" target="_blank" rel="noopener">Official website</a>` : '') +
    `<a href="${wiki(n.name)}" target="_blank" rel="noopener">Look up on Wikipedia</a></p>`);
  $('panel').scrollTop = 0;
  history.replaceState(null, '', '#' + encodeURIComponent(id));
  mark();
  if (view() === 'timeline') reveal(id);
}
function clear() { selected = null; panel(''); history.replaceState(null, '', location.pathname); mark(); }

// Search (name, country or building), style and region decide who is on screen.
let stopAscii;
function covers() {
  $('list').innerHTML = matches.slice().sort((a,b) => a.year - b.year).slice(0, shown).map(n => cover(n, esc)).join('');
  $('more').hidden = matches.length <= shown;
}
function apply(rewind) {
  const typed = fold($('search').value);
  matches = people.filter(p => (!region || p.region === region) && (!style || p.styles?.includes(style)) && p.hay.includes(typed));
  $('count').textContent = `${matches.length.toLocaleString('en')} architect${matches.length === 1 ? '' : 's'}`;
  $('empty').hidden = matches.length > 0;
  stopAscii?.(); stopAscii = matches.length ? null : contours($('empty').querySelector('pre'));
  document.body.classList.toggle('none', !matches.length);
  shown = PAGE; covers(); render();
  if (rewind) goTo(matches.length && matches.length < people.length ? plan.blocks.reduce((m,b) => Math.min(m,b.x0), Infinity) - 16 : yearX(1860, zoom) - 24, 0);
}
function show(name) {
  document.body.dataset.view = name;
  $('viewBtn').textContent = name === 'home' ? 'Timeline' : 'Covers';
  if (name === 'timeline') paint();
}
// Countries, then up to twenty names or buildings that start the way you type.
function suggest() {
  const q = fold($('search').value), out = new Set();
  if (q) {
    for (const c of countries) if (fold(c).startsWith(q)) out.add(c);
    for (const p of matches) { if (out.size > 20) break; if (fold(p.name).includes(q)) out.add(p.name); for (const [,w] of works[p.id] || []) if (out.size <= 20 && fold(w).includes(q)) out.add(w); }
  }
  $('names').innerHTML = [...out].map(n => `<option value="${esc(n)}">`).join('');
}
// A name or a building; a building leads to its architect.
function find(text) {
  const q = fold(text); if (!q) return;
  return people.find(p => fold(p.name) === q) || people.find(p => (works[p.id] || []).some(w => fold(w[1]) === q));
}

function rescale(f) {
  const next = Math.max(.5, Math.min(2, zoom*f)); if (next === zoom) return;
  const centre = (scroller.scrollLeft + scroller.clientWidth/2) / zoom, top = scroller.scrollTop / plan.height;
  zoom = next; render(); goTo(centre*zoom - scroller.clientWidth/2, top*plan.height); paint();
}

// Poster: the part of the timeline on screen, drawn again at print size in the chosen colours.
async function savePoster(theme) {
  let poster;
  try { poster = theme ? await (await fetch(`assets/${theme}.json`)).json() : null; }
  catch { $('count').textContent = 'Could not load that poster style. Try again.'; return; }
  const {scrollLeft:l, scrollTop:t, clientWidth:width, clientHeight:height} = scroller;
  const c = document.createElement('canvas'), g = c.getContext('2d'), scale = Math.min(3, Math.sqrt(16e6/(width*(height+120))));
  const ink = poster ? {bg:poster.bg, fg:poster.text, muted:poster.road_secondary, line:poster.road_residential}
    : {bg:css('--background'), fg:css('--foreground'), muted:css('--muted-foreground'), line:css('--rule')};
  c.width = width*scale; c.height = (height+120)*scale; g.scale(scale, scale);
  g.fillStyle = ink.bg; g.fillRect(0,0,width,height+120);
  const text = (s, x, y, colour, size = 13, weight = 500) => { g.fillStyle = colour; g.font = `${weight} ${size}px Archivo, system-ui`; g.fillText(s, x, y); };
  g.save(); g.beginPath(); g.rect(0,0,width,height); g.clip(); g.translate(-l,-t);
  g.strokeStyle = ink.line;
  for (const y of years()) { g.beginPath(); g.moveTo(yearX(y,zoom),t); g.lineTo(yearX(y,zoom),t+height); g.stroke(); text(yearLabel(y), yearX(y,zoom)+4, t+20, ink.muted); }
  for (const b of plan.bands) { g.fillStyle = ink.line; g.fillRect(l,b.y,width,1); text(b.name, l+12, b.y+19, ink.muted, 14, 700); }
  for (const b of visible({l, r:l+width, t, b:t+height})) {
    const colour = poster ? poster.road_primary : PIGMENT[b.p.region];
    g.strokeStyle = colour; g.stroke(new Path2D(tree(b)));
    g.fillStyle = colour; g.beginPath(); g.arc(b.x, b.y+8, 6, 0, 7); g.fill();
    text(`${b.p.name} ${b.p.year}${b.more}`, b.x+12, b.y+13, ink.fg, 15, 700);
    for (const w of b.works) { g.fillStyle = colour; g.fillRect(w.x-3, w.y-3, 7, 7); text(`${w.name} ${w.year}`, w.x+10, w.y+4, ink.fg); }
  }
  g.restore();
  text(`Architects Mapped${style ? ', ' + style : ''}`, 24, height+62, ink.fg, 40, 700);
  text(`By Anantha Padmanabhan · ${data.status === 'starter' ? 'unchecked starter data' : 'data from Wikidata and OpenStreetMap'}`, 24, height+96, ink.muted);
  c.toBlob(blob => {
    if (!blob) { $('count').textContent = 'The poster is too large for this device.'; return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'architects-mapped.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}

// Theme button, with a Liquid Glass lens over it where WebGL2 is available.
function paintTheme() {
  $('theme').setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode');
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

let countries = [];
function load(d) {
  data = d; works = d.works || {};
  people = d.nodes.filter(n => n.kind === 'person' && ORDER.includes(n.region));
  for (const p of people) p.hay = fold([p.name, p.country, ...(works[p.id] || []).map(w => w[1])].join(' | '));
  byId = new Map(people.map(p => [p.id, p]));
  countries = [...new Set(people.map(p => p.country).filter(Boolean))].sort();
  $('regions').innerHTML = ORDER.filter(r => people.some(p => p.region === r))
    .map(r => `<button data-region="${r}" aria-pressed="false" style="--c:${PIGMENT[r]}"><i></i>${r}</button>`).join('');
  $('styles').innerHTML = STYLES.filter(s => people.some(p => p.styles?.includes(s)))
    .map(s => `<button data-style="${s}" aria-pressed="false">${s}</button>`).join('');
  $('status-line').textContent = d.status === 'starter' ? `${people.length} architects so far, typed by hand and not yet checked against sources.`
    : `${people.length.toLocaleString('en')} architects from Wikidata; buildings from Wikidata and © OpenStreetMap contributors (ODbL). Styles show only where Wikidata records one.`;
  new ResizeObserver(() => document.documentElement.style.setProperty('--head', document.querySelector('header').offsetHeight + 'px')).observe(document.querySelector('header'));
  field?.resize(innerWidth, innerHeight); matches = people; paintTheme(); apply(true);
  const linked = decodeURIComponent(location.hash.slice(1));
  if (byId.has(linked)) select(linked);
}

// One button of a row at a time; a second click lets go.
function choose(row, key, current, e) {
  const b = e.target.closest('button'); if (!b) return current;
  const next = current === b.dataset[key] ? null : b.dataset[key];
  for (const x of row.children) x.setAttribute('aria-pressed', x.dataset[key] === next);
  return next;
}
$('regions').addEventListener('click', e => { region = choose($('regions'), 'region', region, e); clear(); apply(true); });
$('styles').addEventListener('click', e => { style = choose($('styles'), 'style', style, e); clear(); apply(true); });
$('more').addEventListener('click', () => { shown += PAGE; covers(); });
$('list').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.id); });
$('panel').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.classList.contains('onmap')) { show('timeline'); select(selected); } else clear();
});
$('chart').addEventListener('click', e => { const g = e.target.closest('.block'); if (g) select(g.dataset.id); else clear(); });
$('chart').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.name')) { e.preventDefault(); select(e.target.closest('.block').dataset.id); } });
let typing;
$('search').addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(() => { apply(true); suggest(); }, 300); });
// Enter or a picked suggestion: a name or building opens its architect in the whole timeline; a country stays as a filter.
$('search').addEventListener('change', e => {
  clearTimeout(typing);
  const p = find(e.target.value);
  if (!p) return apply(true);
  e.target.value = ''; e.target.blur();
  if (style && !p.styles?.includes(style)) { style = null; for (const x of $('styles').children) x.setAttribute('aria-pressed', false); }
  if (region && p.region !== region) { region = null; for (const x of $('regions').children) x.setAttribute('aria-pressed', false); }
  apply(true); select(p.id);
});
let framed = false;
scroller.addEventListener('scroll', () => { if (framed) return; framed = true; requestAnimationFrame(() => { framed = false; onScroll(); }); }, {passive:true});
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
$('viewBtn').addEventListener('click', () => { show(view() === 'home' ? 'timeline' : 'home'); if (selected) select(selected); });
$('posterMenu').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('posterMenu').hidePopover(); savePoster(b.dataset.poster); } });
$('aboutBtn').addEventListener('click', () => $('about').showModal());
addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) clear(); });
addEventListener('resize', () => { field?.resize(innerWidth, innerHeight); if (plan) paint(); });
document.fonts.addEventListener('loadingdone', () => plan && render());
cadCursor();

fetch('data/architecture.json').then(r => r.json()).then(load)
  .catch(err => { console.error(err); $('count').textContent = 'Could not load the data. Reload the page.'; });
