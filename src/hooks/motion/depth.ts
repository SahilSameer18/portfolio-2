import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, type MotionMode } from './tokens';

/** Separate owners: depth wrapper → tilt wrapper → existing image reveal. */
export function initDepthMotion(mode: MotionMode): () => void {
  const context = gsap.context(() => {});
  const cleanups: Array<() => void> = [];
  const root = document.documentElement;

  context.add(() => {
    if (mode === 'full') {
      document.querySelectorAll<HTMLElement>('[data-media-depth]').forEach(layer => {
        const frame = layer.closest<HTMLElement>('.product-image-link,.portrait-depth-frame');
        if (!frame) return;
        const direction = layer.dataset.mediaDepth === 'vaultdrive' ? -1 : 1;
        const distance = () => Math.min(layer.dataset.mediaDepth === 'about' ? 12 : 18, layer.offsetHeight * 0.025);
        // Overscan covers the entire travel; the link/frame and image aspect ratio stay fixed.
        const travel = gsap.fromTo(layer, { scale: 1.06, y: () => -direction * distance() }, {
          scale: 1.06, y: () => direction * distance(), ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: motion.depthScrub, invalidateOnRefresh: true },
        });
        const onError = () => { travel.scrollTrigger?.kill(); travel.kill(); gsap.set(layer, { clearProps: 'transform' }); };
        const image = layer.querySelector('img');
        image?.addEventListener('error', onError);
        cleanups.push(() => image?.removeEventListener('error', onError));
      });

      document.querySelectorAll<HTMLElement>('[data-media-tilt]').forEach(layer => {
        const frame = layer.closest<HTMLAnchorElement>('.product-image-link');
        if (!frame) return;
        let bounds: DOMRect | undefined;
        gsap.set(layer, { transformPerspective: 900 });
        const xTo = gsap.quickTo(layer, 'rotationX', { duration: motion.tilt, ease: 'power3.out' });
        const yTo = gsap.quickTo(layer, 'rotationY', { duration: motion.tilt, ease: 'power3.out' });
        const reset = () => { bounds = undefined; xTo(0); yTo(0); };
        const move = (event: PointerEvent) => {
          if (event.pointerType === 'touch' || frame.matches(':focus-visible') || document.getSelection()?.toString()) return reset();
          bounds ??= frame.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          const strength = frame.closest('.flagship-gallery') ? 1.5 : 2.5;
          xTo(gsap.utils.clamp(-1, 1, (event.clientY - bounds.top) / bounds.height * 2 - 1) * -strength);
          yTo(gsap.utils.clamp(-1, 1, (event.clientX - bounds.left) / bounds.width * 2 - 1) * strength);
        };
        frame.addEventListener('pointermove', move, { passive: true });
        const events = ['pointerleave', 'pointercancel', 'focus', 'click'] as const;
        events.forEach(event => frame.addEventListener(event, reset));
        addEventListener('scroll', reset, { passive: true });
        addEventListener('resize', reset);
        addEventListener('blur', reset);
        cleanups.push(() => {
          frame.removeEventListener('pointermove', move);
          events.forEach(event => frame.removeEventListener(event, reset));
          removeEventListener('scroll', reset); removeEventListener('resize', reset); removeEventListener('blur', reset);
        });
      });

      const hero = document.getElementById('home');
      const layer = hero?.querySelector<HTMLElement>('[data-hero-depth]');
      if (hero && layer) {
        let started = false;
        const begin = () => {
          if (started || ['pending', 'prepared', 'running'].includes(root.dataset.heroIntro ?? '')) return;
          started = true;
          observer.disconnect();
          context.add(() => gsap.to(layer, {
            y: -18, scale: 1.015, ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: () => `+=${Math.min(innerHeight, hero.offsetHeight) * 0.35}`, scrub: motion.depthScrub, invalidateOnRefresh: true },
          }));
        };
        const observer = new MutationObserver(begin);
        observer.observe(root, { attributes: true, attributeFilter: ['data-hero-intro'] });
        cleanups.push(() => observer.disconnect());
        begin();
      }
    }

    const work = document.getElementById('work');
    const curtain = work?.querySelector<SVGSVGElement>('[data-work-curtain]');
    // Never add an overlay after the reader has already reached this chapter.
    if (work && curtain && work.getBoundingClientRect().top >= innerHeight && location.hash !== '#work') {
      let entry: gsap.core.Tween | undefined;
      const settle = () => {
        entry?.kill(); trigger?.kill();
        curtain.dataset.curtainState = 'settled';
        gsap.set(curtain, { display: 'none' });
      };
      gsap.set(curtain, { display: 'block', scaleY: 1, transformOrigin: 'top' });
      curtain.dataset.curtainState = 'prepared';
      const trigger = ScrollTrigger.create({ trigger: work, start: 'top 90%', once: true, onEnter: () => {
        curtain.dataset.curtainState = 'running';
        context.add(() => { entry = gsap.to(curtain, { scaleY: 0, duration: mode === 'touch' ? motion.heading : motion.image, ease: 'power3.inOut', onComplete: settle }); });
      } });
      const onFocus = (event: FocusEvent) => { if (event.target instanceof Node && work.contains(event.target)) settle(); };
      const onVisibility = () => { if (document.hidden) settle(); };
      document.addEventListener('focusin', onFocus);
      document.addEventListener('visibilitychange', onVisibility);
      cleanups.push(() => {
        document.removeEventListener('focusin', onFocus);
        document.removeEventListener('visibilitychange', onVisibility);
        delete curtain.dataset.curtainState;
      });
    }
  });

  return () => { cleanups.reverse().forEach(cleanup => cleanup()); context.revert(); };
}
