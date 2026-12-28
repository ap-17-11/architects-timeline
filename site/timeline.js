// Places each architect at their birth year and hangs their works below, each at its own year.
export const x = (year, zoom = 1) => (year < 1850 ? (year-1350)*.8 : 400 + (year-1850)*8) * zoom;
const ROW = 20, HEAD = 26, GAP = 14, TOP = 40, BAND = 30;

// measure(text, bold) gives a label's width in px.
export function layout(people, works, regions, measure, zoom = 1) {
  const bands = [], blocks = [];
  let top = TOP, width = 0;
  for (const region of regions) {
    const placed = [];
    for (const p of people.filter(p => p.region === region).sort((a,b) => a.year - b.year)) {
      const left = x(p.year, zoom), list = (works[p.id] || []).map(([year,name]) => ({year, name, x:x(year, zoom), w:measure(`${name} ${year}`)}));
      const b = {p, x:left, x0:left-8, x1:Math.max(left + measure(`${p.name} ${p.year}`, true), ...list.map(w => w.x + 10 + w.w)) + 16,
        h:HEAD + list.length*ROW + GAP, y:0, works:list};
      // The highest free place: the top, or just under a block already placed.
      for (const y of [0, ...placed.map(o => o.y + o.h).sort((a,c) => a - c)]) {
        b.y = y;
        if (!placed.some(o => b.x0 < o.x1 && b.x1 > o.x0 && y < o.y + o.h && y + b.h > o.y)) break;
      }
      placed.push(b); width = Math.max(width, b.x1);
    }
    if (!placed.length) continue;
    bands.push({name:region, y:top});
    for (const b of placed) b.y += top + BAND;
    top = Math.max(...placed.map(b => b.y + b.h)) + GAP;
    blocks.push(...placed);
  }
  blocks.forEach(b => b.works.forEach((w,i) => w.y = b.y + HEAD + i*ROW));
  return {bands, blocks, width:width + 40, height:top + 20};
}
