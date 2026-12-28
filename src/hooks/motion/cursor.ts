import gsap from 'gsap';

/** Decorative ring; native pointer, focus and selection remain intact. */
export function initCursor(): () => void {
  const ring = document.createElement('div');
  ring.className = 'cursor-ring cursor-hidden';
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ring);
  const xTo = gsap.quickTo(ring, 'x', { duration: 0.18, ease: 'power3.out' });
  const yTo = gsap.quickTo(ring, 'y', { duration: 0.18, ease: 'power3.out' });
  const interactive = (target: EventTarget | null) => target instanceof Element ? target.closest('a,button,summary,[data-interactive]') : null;
  let first = true;
  const hide = () => { ring.classList.add('cursor-hidden'); ring.classList.remove('cursor-hover'); first = true; };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || (event.target instanceof Element && event.target.closest('input,textarea,[contenteditable="true"]')) || String(getSelection())) return hide();
    ring.classList.remove('cursor-hidden');
    if (first) { gsap.set(ring, { x: event.clientX, y: event.clientY }); first = false; }
    else { xTo(event.clientX); yTo(event.clientY); }
  };
  const onOver = (event: PointerEvent) => {
    if (interactive(event.target) !== interactive(event.relatedTarget)) ring.classList.toggle('cursor-hover', !!interactive(event.target));
  };
  const onOut = (event: PointerEvent) => {
    if (interactive(event.target) !== interactive(event.relatedTarget)) ring.classList.toggle('cursor-hover', !!interactive(event.relatedTarget));
  };
  const visibility = () => { if (document.hidden) hide(); };
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('blur', hide);
  document.addEventListener('pointerover', onOver);
  document.addEventListener('pointerout', onOut);
  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('visibilitychange', visibility);
  return () => {
    removeEventListener('pointermove', onMove); removeEventListener('blur', hide);
    document.removeEventListener('pointerover', onOver); document.removeEventListener('pointerout', onOut);
    document.documentElement.removeEventListener('pointerleave', hide); document.removeEventListener('visibilitychange', visibility);
    xTo.tween.kill(); yTo.tween.kill(); ring.remove();
  };
}
