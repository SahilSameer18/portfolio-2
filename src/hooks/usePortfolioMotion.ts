'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll } from './motion/smoothScroll';
import { initCursor } from './motion/cursor';
import { initMagnetic } from './motion/magnetic';
import { initIntro } from './motion/intro';
import { createReveals } from './motion/reveals';
import { initDepthMotion } from './motion/depth';
import { initProgress } from './motion/progress';
import { motion, type MotionMode } from './motion/tokens';

export function usePortfolioMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const reduced = matchMedia(motion.reduced);
    const desktop = matchMedia(motion.desktop);
    let first = true;
    let disposed = false;
    let cleanup = () => {};
    const fitRole = () => {
      const role = document.querySelector<HTMLElement>('[data-motion="role"]');
      if (role) role.dataset.sticky = String(root.dataset.motionMode === 'full' && innerHeight >= 720 && role.getBoundingClientRect().height < innerHeight - 96);
    };
    const mount = () => {
      cleanup();
      const mode: MotionMode = reduced.matches ? 'reduced' : desktop.matches ? 'full' : 'touch';
      root.dataset.motionMode = mode;
      const cleanups: Array<() => void> = [];
      const context = gsap.context(() => {
        if (mode === 'full') cleanups.push(initSmoothScroll().cleanup, initCursor(), initMagnetic());
        cleanups.push(initIntro(root, mode !== 'reduced', first), initProgress());
        if (mode !== 'reduced') cleanups.push(createReveals(mode).disconnect, initDepthMotion(mode));
      });
      first = false;
      fitRole();
      cleanup = () => {
        cleanups.reverse().forEach(stop => stop());
        context.revert();
        root.classList.remove('intro', 'intro-go', 'intro-lift');
      };
    };
    mount();
    // One coordinator after fonts, media or disclosure layout changes.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (disposed) return;
        ScrollTrigger.refresh();
        fitRole();
        dispatchEvent(new Event('scroll'));
      }, 80);
    };
    const onResource = (event: Event) => { if (event.target instanceof HTMLImageElement) refresh(); };
    const onTransition = (event: TransitionEvent) => {
      if (event.propertyName === 'height' && event.target instanceof Element && event.target.matches('.contribution-disclosure')) refresh();
    };
    reduced.addEventListener('change', mount);
    desktop.addEventListener('change', mount);
    window.addEventListener('resize', refresh);
    document.addEventListener('load', onResource, true);
    document.addEventListener('toggle', refresh, true);
    document.addEventListener('transitionend', onTransition);
    document.fonts.addEventListener('loadingdone', refresh);
    void document.fonts.ready.then(() => { if (!disposed) refresh(); });
    return () => {
      disposed = true;
      clearTimeout(timer);
      reduced.removeEventListener('change', mount);
      desktop.removeEventListener('change', mount);
      window.removeEventListener('resize', refresh);
      document.removeEventListener('load', onResource, true);
      document.removeEventListener('toggle', refresh, true);
      document.removeEventListener('transitionend', onTransition);
      document.fonts.removeEventListener('loadingdone', refresh);
      cleanup();
      delete root.dataset.motionMode;
    };
  }, []);
}
