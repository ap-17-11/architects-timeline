// The front page: every entry as a cover, in the manner of a library's shelf.
// Colour and shape come from the name, so an entry always looks the same.
const COLOURS = [['#ffff00','#111'],['#0a00e6','#fff'],['#ff4f9a','#111'],['#ff5b23','#111'],['#00a86b','#111'],['#e9e4d8','#111'],['#111','#fff'],['#8fd3ff','#111']];
const SHAPES = ['arch','dome','stair','columns','oculus','slab'];
export const hash = s => [...s].reduce((h, c) => (h*31 + c.codePointAt(0)) >>> 0, 7);
export const cover = (n, esc) => {
  const h = hash(n.id), [bg, ink] = COLOURS[h % COLOURS.length];
  return `<li><button class="cover" data-id="${esc(n.id)}" style="--bg:${bg};--ink:${ink}">` +
    `<b>${esc(n.name)}</b><i class="${SHAPES[(h >>> 5) % SHAPES.length]}" aria-hidden="true"></i><small>${n.year}<br>${esc(n.region)}</small></button></li>`;
};
export const fold = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
