// Places each architect at their birth year and hangs their works below, each at its own year.
export const x = (year, zoom = 1) => (year < 1850 ? (year-1350)*.8 : 400 + (year-1850)*8) * zoom;
const ROW = 20, HEAD = 26, GAP = 14, TOP = 40, BAND = 30, COL = 40;

function fill(list, start, end) {
  let i = 0;
  while (i < list.length && list[i][1] < start) i++;
  let j = i;
  while (j < list.length && list[j][0] <= end) { start = Math.min(start, list[j][0]); end = Math.max(end, list[j][1]); j++; }
  list.splice(i, j - i, [start, end]);
}

// measure(text, bold) gives a label's width in px.
export function layout(people, works, regions, measure, zoom = 1) {
  const bands = [], blocks = [];
  const groups = Map.groupBy ? Map.groupBy(people, p => p.region) : people.reduce((m,p) => m.set(p.region, [...(m.get(p.region) || []), p]), new Map());
  let top = TOP, width = 0;
  for (const region of regions) {
    const list = groups.get(region); if (!list) continue;
    bands.push({name:region, y:top});
    // The filled stretches of each 40px column, merged where they touch, so the lists stay short
    // and thousands of names still pack quickly into the highest free place.
    const columns = [];
    let bottom = top + BAND;
    for (const p of list.sort((a,b) => a.year - b.year)) {
      const left = x(p.year, zoom), own = (works[p.id] || []).map(([year,name]) => ({year, name, x:x(year, zoom), w:measure(`${name} ${year}`)}));
      const b = {p, x:left, x0:left-8, x1:Math.max(left + measure(`${p.name} ${p.year}`, true), ...own.map(w => w.x + 10 + w.w)) + 16,
        h:HEAD + own.length*ROW + GAP, y:top + BAND, works:own};
      const from = Math.floor(b.x0/COL), to = Math.floor(b.x1/COL);
      for (let c = from, clear = 0; clear <= to - from; c = c === to ? from : c + 1) {
        const hit = columns[c]?.find(([s,e]) => s < b.y + b.h && e > b.y);
        if (hit) { b.y = hit[1]; clear = 0; } else clear++;
      }
      for (let c = from; c <= to; c++) fill(columns[c] ||= [], b.y, b.y + b.h);
      own.forEach((w,i) => w.y = b.y + HEAD + i*ROW);
      width = Math.max(width, b.x1); bottom = Math.max(bottom, b.y + b.h);
      blocks.push(b);
    }
    top = bottom + GAP;
  }
  return {bands, blocks, width:width + 40, height:top + 20};
}
