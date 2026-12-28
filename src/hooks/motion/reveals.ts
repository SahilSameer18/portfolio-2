import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { motion, type MotionMode } from './tokens';

type Entry = { finish: () => void; play: () => void; running: boolean };

/** Default-visible semantic content. Only initialized, visible visual layers animate. */
export function createReveals(mode: MotionMode) {
  gsap.registerPlugin(SplitText);
  const context = gsap.context(() => {});
  const entries = new Map<HTMLElement, Entry>();
  let disposed = false;
  const observer = new IntersectionObserver(records => {
    for (const record of records) {
      const element = record.target as HTMLElement;
      const entry = entries.get(element);
      if (!entry) continue;
      if (record.isIntersecting && !entry.running) {
        entry.running = true;
        context.add(entry.play);
      } else if (!record.isIntersecting && entry.running) entry.finish();
    }
  }, { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });

  document.querySelectorAll<HTMLElement>('main [data-motion="heading"],main [data-motion="closing"],main [data-motion="media"],main [data-motion="group"],main [data-motion="timeline"]').forEach(element => {
    let animation: gsap.core.Timeline | undefined;
    let split: SplitText | undefined;
    let animated: Element[] = [element];
    const kind = element.dataset.motion;
    const finish = () => {
      animation?.kill();
      // SplitText.revert empties its live line array; clear styles before reverting.
      // Include the root so an interrupted closing scale also reaches its final state.
      gsap.set([element, ...animated], { clearProps: 'transform,opacity,clipPath' });
      split?.revert();
      split = undefined;
      if (kind === 'timeline') element.style.removeProperty('--line-progress');
      element.dataset.motionSettled = 'true';
      delete element.dataset.motionRunning;
      observer.unobserve(element);
      entries.delete(element);
    };
    const play = () => {
      if (disposed) return;
      element.dataset.motionRunning = 'true';
      animation = gsap.timeline({ onComplete: finish });
      const light = mode === 'touch';
      if ((kind === 'heading' || kind === 'closing') && !element.querySelector('a,button')) {
        if (light) {
          animation.from(element, { y: 8, duration: 0.3, ease: 'power3.out' });
        } else {
          try {
            split = new SplitText(element, { type: 'lines', mask: 'lines', aria: 'none', linesClass: 'motion-line' });
            split.masks.forEach(mask => {
              const style = (mask as HTMLElement).style;
              style.padding = '.15em .12em .23em';
              style.margin = '-.15em -.12em -.23em';
            });
            animated = split.lines;
            if (!animated.length) { finish(); return; }
            animation.from(split.lines, { yPercent: 110, duration: motion.heading, stagger: motion.stagger, ease: 'power3.out' }, 0);
            if (kind === 'closing') {
              animation.from(element, { scale: 1.015, duration: motion.closing, ease: 'power2.out', clearProps: 'transform' }, 0);
            }
          } catch { finish(); }
        }
      } else if (kind === 'media') {
        animation.from(element, { clipPath: 'inset(0 0 100% 0)', duration: light ? 0.3 : motion.image, ease: 'power3.inOut' });
      } else if (kind === 'timeline') {
        animation.fromTo(element, { '--line-progress': 0 }, { '--line-progress': 1, duration: light ? 0.3 : 0.55, ease: 'power2.out' });
      } else {
        // Position-only group travel never hides text or creates invisible focus targets.
        animated = [...element.children].filter(child => !child.matches('details'));
        if (!animated.length) { finish(); return; }
        animation.from(animated, { y: light ? 8 : 12, duration: light ? 0.3 : motion.content, stagger: { each: motion.stagger, amount: 0.18 }, ease: 'power3.out', clearProps: 'transform' });
      }
    };
    // A direct hash is a reading destination, not an invitation to delay its heading.
    const hash = location.hash.slice(1);
    const destination = hash ? document.getElementById(hash) : null;
    if (destination?.contains(element) || element.dataset.motionSettled === 'true') return;
    entries.set(element, { play, finish, running: false });
    observer.observe(element);
  });

  const settleRunning = () => { for (const entry of [...entries.values()]) if (entry.running) entry.finish(); };
  const settleDestination = (hash = location.hash) => {
    const destination = document.getElementById(hash.slice(1));
    if (!destination) return;
    for (const [element, entry] of [...entries]) if (destination.contains(element) || element.contains(destination)) entry.finish();
  };
  const onHistory = () => settleDestination();
  const onFocus = (event: FocusEvent) => {
    if (!(event.target instanceof Element)) return;
    const section = event.target.closest('section');
    for (const [element, entry] of [...entries]) if (section?.contains(element)) entry.finish();
  };
  const onAnchor = (event: MouseEvent) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link) return;
    const url = new URL(link.href);
    if (url.origin === location.origin && url.pathname === location.pathname && url.hash) settleDestination(url.hash);
  };
  const onVisibility = () => { if (document.hidden) settleRunning(); };
  addEventListener('resize', settleRunning);
  addEventListener('hashchange', onHistory);
  addEventListener('popstate', onHistory);
  document.addEventListener('focusin', onFocus);
  document.addEventListener('click', onAnchor);
  document.addEventListener('visibilitychange', onVisibility);
  document.fonts.addEventListener('loadingdone', settleRunning);
  return {
    disconnect: () => {
      disposed = true;
      // StrictMode cleanup must not consume effects that have never entered view.
      settleRunning();
      entries.clear();
      observer.disconnect();
      context.revert();
      removeEventListener('resize', settleRunning);
      removeEventListener('hashchange', onHistory);
      removeEventListener('popstate', onHistory);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('click', onAnchor);
      document.removeEventListener('visibilitychange', onVisibility);
      document.fonts.removeEventListener('loadingdone', settleRunning);
    },
  };
}
