import assert from 'node:assert/strict';
import fs from 'node:fs';
import { layout, x } from '../site/timeline.js';

const data = JSON.parse(fs.readFileSync(new URL('../site/data/architecture.json', import.meta.url)));
// Every architect is checked for position; overlaps are checked on a slice, which keeps the test quick.
const people = data.nodes.filter(n => n.kind === 'person');
const { blocks } = layout(people, data.works, [...new Set(people.map(p => p.region))], t => t.length*7);
assert.equal(blocks.length, people.length);
for (const b of blocks) {
  assert.equal(b.x, x(b.p.year), 'architect sits at birth year');
  for (const w of b.works) { assert.equal(w.x, x(w.year), 'work sits at its year'); assert(w.year >= b.p.year + 15, `${w.name} predates ${b.p.name}`); }
  }
for (const b of blocks.slice(0, 3000)) {
  for (const o of blocks) if (o !== b) assert(!(b.x0 < o.x1 && b.x1 > o.x0 && b.y < o.y + o.h && b.y + b.h > o.y), `${b.p.name} overlaps ${o.p.name}`);
}
assert(blocks.every(b => b.x > 0), 'nobody falls off the left edge');
console.log('ok', blocks.length, 'architects');
