/** Native document progress, independent of animation mode or Lenis. */
export function initProgress(): () => void {
  const bar = document.querySelector<HTMLElement>('[data-motion="progress"]');
  if (!bar) return () => {};
  let frame: number | undefined;
  const update = () => {
    frame = undefined;
    const range = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0})`;
  };
  const schedule = () => { frame ??= requestAnimationFrame(update); };
  const observer = new ResizeObserver(schedule);
  observer.observe(document.body);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();
  return () => {
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    observer.disconnect();
    if (frame !== undefined) cancelAnimationFrame(frame);
    bar.style.removeProperty('transform');
  };
}
