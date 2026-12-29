import assert from 'node:assert/strict';
import fs from 'node:fs';
import { layout, x } from '../site/timeline.js';

const data = JSON.parse(fs.readFileSync(new URL('../site/data/architecture.json', import.meta.url)));
const { blocks } = layout(data.nodes, [...new Set(data.nodes.map(p => p.region))], t => t.length*7);
assert.equal(blocks.length, data.nodes.length);
const rows = new Map();
for (const b of blocks) {
  assert.equal(b.x, x(b.p.year), 'name sits at its year');
  assert(b.x > 0, 'nobody falls off the left edge');
  rows.set(b.y, [...(rows.get(b.y) || []), b]);
}
for (const row of rows.values()) row.sort((a,b) => a.x0 - b.x0).forEach((b,i) => i && assert(b.x0 >= row[i-1].x1, `${b.p.name} overlaps ${row[i-1].p.name}`));
console.log('ok', blocks.length, 'names');
