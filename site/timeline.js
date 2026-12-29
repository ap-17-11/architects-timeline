// Places each architect at their birth year and hangs their works below, each at its own year.
// Ancient centuries are squeezed hard so that every year stays on the chart.
export const x = (year, zoom = 1) => (year < 1100 ? 200 + (year-1100)*.04 : year < 1850 ? 200 + (year-1100)*.8 : 800 + (year-1850)*8) * zoom;
const ROW = 20, HEAD = 26, GAP = 14, TOP = 40, BAND = 30;

// measure(text, bold) gives a label's width in px.
export function layout(people, works, regions, measure, zoom = 1) {
  const bands = [], blocks = [];
  const groups = Map.groupBy ? Map.groupBy(people, p => p.region) : people.reduce((m,p) => m.set(p.region, [...(m.get(p.region) || []), p]), new Map());
  let top = TOP, width = 0;
  for (const region of regions) {
    const list = groups.get(region); if (!list) continue;
    bands.push({name:region, y:top});
    // Names arrive left to right, so each 20px row only needs to know where its last block ends.
    // Every block is a whole number of rows. The search resumes where it left off within one year.
    const end = [];
    let cursor = 0, year = null;
    let bottom = top + BAND;
    for (const p of list.sort((a,b) => a.year - b.year)) {
      const left = x(p.year, zoom), own = (works[p.id] || []).filter(w => w[0] != null).map(([year,name]) => ({year, name, x:x(year, zoom), w:measure(`${name} ${year}`)}));
      // Projects with no known year cannot sit on the time axis, so the name says how many there are.
      const undated = (works[p.id] || []).length - own.length, more = undated ? ` +${undated}` : '';
      const b = {p, more, x:left, x0:left-8, x1:Math.max(left + measure(`${p.name} ${p.year}${more}`, true), ...own.map(w => w.x + 10 + w.w)) + 16,
        h:HEAD + own.length*ROW + GAP, y:top + BAND, works:own};
      if (p.year !== year) { year = p.year; cursor = 0; }
      const rows = b.h/ROW;
      let row = cursor;
      for (let r = row; r < row + rows; r++) if (end[r] > b.x0) row = r + 1;
      for (let r = row; r < row + rows; r++) end[r] = b.x1;
      cursor = row + rows;
      b.y = top + BAND + row*ROW;
      own.forEach((w,i) => w.y = b.y + HEAD + i*ROW);
      width = Math.max(width, b.x1); bottom = Math.max(bottom, b.y + b.h);
      blocks.push(b);
    }
    top = bottom + GAP;
  }
  return {bands, blocks, width:width + 40, height:top + 20};
}
