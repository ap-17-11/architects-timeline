// A drafting cursor in the manner of AutoCAD: a crosshair with a pick box, and a snap marker
// (square for a building, circle for an architect, square for a control) over anything you can choose.
export function cadCursor() {
  if (!matchMedia('(pointer: fine)').matches) return;      // touch screens keep their own behaviour
  const root = document.createElement('div');
  root.id = 'cad'; root.setAttribute('aria-hidden', 'true'); root.hidden = true;
  root.innerHTML = '<i class="h"></i><i class="v"></i><i class="pick"></i><i class="snap"></i>';
  document.body.append(root);
  document.documentElement.classList.add('cad');
  const [h, v, pick, snap] = root.children;
  const put = (el, x, y) => el.style.transform = `translate(${x}px, ${y}px)`;
  const move = e => {
    const t = e.target instanceof Element ? e.target : null;
    // Text boxes, menus and dialogs use the system's cursor.
    root.hidden = !t || !!t.closest('dialog, [popover], input');
    if (root.hidden) return;
    put(h, 0, e.clientY); put(v, e.clientX, 0); put(pick, e.clientX, e.clientY);
    const hit = t.closest('.name, .work, button, a');
    const point = hit?.classList.contains('name') ? hit.querySelector('circle') : hit?.classList.contains('work') ? hit.querySelector('rect') : null;
    root.dataset.snap = hit ? (hit.classList.contains('name') ? 'centre' : 'end') : '';
    if (!hit) return;
    const r = point?.getBoundingClientRect();
    put(snap, r ? r.x + r.width/2 : e.clientX, r ? r.y + r.height/2 : e.clientY);
  };
  addEventListener('pointermove', move, {passive:true});
  addEventListener('pointerdown', move, {passive:true});
  document.addEventListener('pointerleave', () => root.hidden = true);
}
