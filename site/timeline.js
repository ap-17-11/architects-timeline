// Places each name at its birth (or founding) year, as high in its region as it fits.
// Ancient centuries are squeezed hard so that every year stays on the chart.
export const x = (year, zoom = 1) => (year < 1100 ? 200 + (year-1100)*.04 : year < 1850 ? 200 + (year-1100)*.8 : 800 + (year-1850)*8) * zoom;
export const ROW = 26;
const TOP = 40, BAND = 30, GAP = 14;

// measure(text, bold) gives a label's width in px.
export function layout(people, regions, measure, zoom = 1) {
  const bands = [], blocks = [];
  const groups = Map.groupBy ? Map.groupBy(people, p => p.region) : people.reduce((m,p) => m.set(p.region, [...(m.get(p.region) || []), p]), new Map());
  let top = TOP, width = 0;
  for (const region of regions) {
    const list = groups.get(region); if (!list) continue;
    bands.push({name:region, y:top});
    // Names arrive left to right, so each row only needs to know where its last name ends.
    const end = [];
    let row = 0, year = null, rows = 0;
    for (const p of list.sort((a,b) => a.year - b.year)) {
      if (p.year !== year) { year = p.year; row = 0; }
      const left = x(year, zoom), b = {p, x:left, x0:left-8, x1:left + measure(`${p.name} ${year}`, true) + 28, h:ROW};
      while (end[row] > b.x0) row++;
      end[row] = b.x1; b.y = top + BAND + row*ROW;
      rows = Math.max(rows, ++row);
      width = Math.max(width, b.x1);
      blocks.push(b);
    }
    top += BAND + rows*ROW + GAP;
  }
  return {bands, blocks, width:width + 40, height:top + 20};
}
