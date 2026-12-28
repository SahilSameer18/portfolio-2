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
      } else if (!record.isIntersecting && entry.running && (record.boundingClientRect.bottom <= 0 || record.boundingClientRect.top >= innerHeight)) entry.finish();
    }
  }, { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });

  document.querySelectorAll<HTMLElement>('main [data-motion="heading"],main [data-motion="closing"],main [data-motion="media"],main [data-motion="group"],main [data-motion="timeline"]').forEach(element => {
    let animation: gsap.core.Timeline | undefined;
    let split: SplitText | undefined;
    let animated: Element[] = [element];
    const kind = element.dataset.motion;
    const image = kind === 'media' ? element.querySelector<HTMLImageElement>('img') : null;
    const portrait = element.dataset.reveal === 'portrait-wipe';
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      animation?.kill();
      // SplitText.revert empties its live line array; clear styles before reverting.
      // Include the root so an interrupted closing scale also reaches its final state.
      gsap.set([element, ...animated], { clearProps: 'transform,opacity,clipPath,filter' });
      split?.revert();
      split = undefined;
      if (kind === 'timeline') element.style.removeProperty('--line-progress');
      element.dataset.motionSettled = 'true';
      if (kind === 'media') element.dataset.mediaReveal = 'settled';
      delete element.dataset.motionRunning;
      observer.unobserve(element);
      entries.delete(element);
    };
    const play = () => {
      if (disposed) return;
      element.dataset.motionRunning = 'true';
      const light = mode === 'touch';
      if (kind === 'media' && image) {
        const reveal = () => {
          if (disposed || finished) return;
          context.add(() => {
            element.dataset.mediaReveal = 'running';
            animation = gsap.timeline({ onComplete: finish });
            animation.to(image, { clipPath: 'inset(0 0 0% 0)', ...(portrait ? { filter: 'blur(0px)' } : {}), duration: portrait ? 0.95 : motion.image, ease: 'power3.inOut' });
          });
        };
        // Match main's viewport-triggered wipe; next/image owns its loading placeholder.
        reveal();
        return;
      }
      animation = gsap.timeline({ onComplete: finish });
      if ((kind === 'heading' || kind === 'closing') && !element.querySelector('a,button')) {
          try {
            split = new SplitText(element, { type: 'lines', mask: 'lines', aria: 'none', linesClass: 'motion-line' });
            split.masks.forEach(mask => {
              const style = (mask as HTMLElement).style;
              style.padding = '.15em .12em .23em';
              style.margin = '-.15em -.12em -.23em';
            });
            animated = split.lines;
            if (!animated.length) { finish(); return; }
            animation.from(split.lines, { yPercent: 110, duration: light ? 0.55 : motion.heading, stagger: motion.stagger, ease: 'power3.out' }, 0);
            if (kind === 'closing') {
              animation.from(element, { scale: 1.015, duration: motion.closing, ease: 'power2.out', clearProps: 'transform' }, 0);
            }
          } catch { finish(); }
      } else if (kind === 'timeline') {
        animation.fromTo(element, { '--line-progress': 0 }, { '--line-progress': 1, duration: light ? 0.3 : 0.55, ease: 'power2.out' });
      } else {
        // Position-only group travel never hides text or creates invisible focus targets.
        animated = [...element.children].filter(child => !child.matches('details'));
        if (!animated.length) { finish(); return; }
        animation.from(animated, { y: light ? 16 : 20, duration: light ? 0.5 : motion.content, stagger: { each: motion.stagger, amount: 0.18 }, ease: 'power3.out', clearProps: 'transform' });
      }
    };
    // A direct hash is a reading destination, not an invitation to delay its heading.
    const hash = location.hash.slice(1);
    const destination = hash ? document.getElementById(hash) : null;
    if (destination?.contains(element) || element.dataset.motionSettled === 'true') return;
    if (kind === 'media') {
      if (!image) return;
      if (element.classList.contains('flagship-gallery')) {
        // One stage curtain owns this entry; the authentic base image is never hidden.
        element.dataset.motionSettled = 'true';
        element.dataset.mediaReveal = 'settled';
        return;
      }
      const rect = image.getBoundingClientRect();
      // Never rewind an image that may already have painted visibly during hydration.
      if (rect.top < innerHeight && rect.bottom > 0) {
        element.dataset.motionSettled = 'true';
        element.dataset.mediaReveal = 'settled';
        return;
      }
      animated = [image];
      element.dataset.mediaReveal = 'prepared';
      // About preserves main's full wipe; product captures keep readable initial pixels.
      context.add(() => gsap.set(image, { clipPath: portrait ? 'inset(0 0 100% 0)' : 'inset(0 0 12% 0)', ...(portrait ? { filter: 'blur(6px)' } : {}) }));
    }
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
      for (const element of entries.keys()) delete element.dataset.mediaReveal;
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
