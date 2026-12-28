import gsap from 'gsap';

/** Move a decorative inner arrow; keep the link's hit rectangle stationary. */
export function initMagnetic(): () => void {
  const cleanups: Array<() => void> = [];
  document.querySelectorAll<HTMLElement>('[data-magnetic],.signature-button').forEach(target => {
    const inner = target.querySelector<HTMLElement>('[aria-hidden="true"]');
    if (!inner) return;
    let bounds: DOMRect | undefined;
    const xTo = gsap.quickTo(inner, 'x', { duration: 0.38, ease: 'power3.out' });
    const yTo = gsap.quickTo(inner, 'y', { duration: 0.38, ease: 'power3.out' });
    const measure = () => { bounds = target.getBoundingClientRect(); };
    const reset = () => { bounds = undefined; xTo(0); yTo(0); };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || target.matches(':focus-visible')) return;
      if (!bounds) measure();
      xTo(gsap.utils.clamp(-5, 5, (event.clientX - bounds!.left - bounds!.width / 2) * 0.12));
      yTo(gsap.utils.clamp(-5, 5, (event.clientY - bounds!.top - bounds!.height / 2) * 0.12));
    };
    target.addEventListener('pointerenter', measure);
    target.addEventListener('pointermove', move, { passive: true });
    const events = ['pointerleave', 'pointercancel', 'focus', 'click'] as const;
    events.forEach(event => target.addEventListener(event, reset));
    addEventListener('resize', reset); addEventListener('scroll', reset, { passive: true }); addEventListener('blur', reset);
    cleanups.push(() => {
      target.removeEventListener('pointerenter', measure); target.removeEventListener('pointermove', move);
      events.forEach(event => target.removeEventListener(event, reset));
      removeEventListener('resize', reset); removeEventListener('scroll', reset); removeEventListener('blur', reset);
      xTo.tween.kill(); yTo.tween.kill();
    });
  });
  return () => cleanups.forEach(stop => stop());
}
