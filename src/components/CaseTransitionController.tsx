'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { canTransitionCase, cancelCaseTransition, settleCaseDestination, transitionToCase } from '@/hooks/motion/caseTransition';
import { motion } from '@/hooks/motion/tokens';
import { caseElementRendered, caseReturnPoint, restoreCaseReturn } from '@/hooks/motion/caseReturn';

/** Persistent client island; the Next router remains the navigation owner. */
export function CaseTransitionController() {
  const pathname = usePathname();
  useEffect(() => { settleCaseDestination(); }, [pathname]);
  useEffect(() => {
    if (!pathname.startsWith('/work/')) return;
    // Set this before traversal: changing it in popstate is too late for the
    // browser's outgoing-entry scroll restoration and corrupts its snapshot.
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = previous; };
  }, [pathname]);
  useEffect(() => {
    const reduced = matchMedia(motion.reduced);
    const desktop = matchMedia(motion.desktop);
    let clearReturn = () => {};
    let replaying = false;
    let keyboard = false;
    let caseScroll = { x: 0, y: 0 };
    const onScroll = () => {
      if (location.pathname.startsWith('/work/') && caseElementRendered(document.querySelector('.case-page'))) caseScroll = { x: scrollX, y: scrollY };
    };
    const onKeyboard = () => { keyboard = true; };
    const onPointer = () => { keyboard = false; };
    const onHistory = (event: PopStateEvent) => {
      clearReturn();
      if (replaying) { clearReturn = restoreCaseReturn(event.state); return; }
      cancelCaseTransition();
      const point = caseReturnPoint(event.state);
      if (!keyboard && point && canTransitionCase(point.project, location.href)) {
        // Capture before Next consumes this owned traversal; replay the same event/state
        // inside the snapshot callback. The browser already owns the history index/URL.
        event.stopImmediatePropagation();
        // Prevent the browser restoring homepage coordinates against the outgoing case
        // before its snapshot is captured. Next still owns the actual route/entry.
        scrollTo(caseScroll.x, caseScroll.y);
        transitionToCase(point.project, location.href, () => {
          replaying = true;
          dispatchEvent(new PopStateEvent('popstate', { state: event.state }));
          replaying = false;
        });
      } else clearReturn = restoreCaseReturn(event.state);
    };
    const onVisibility = () => { if (document.hidden) cancelCaseTransition(); };
    const events = ['keydown', 'pointerdown', 'wheel', 'touchstart', 'blur', 'resize'] as const;
    events.forEach(event => addEventListener(event, cancelCaseTransition, { passive: true }));
    reduced.addEventListener('change', cancelCaseTransition);
    desktop.addEventListener('change', cancelCaseTransition);
    addEventListener('popstate', onHistory, true);
    addEventListener('keydown', onKeyboard);
    addEventListener('pointerdown', onPointer);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      events.forEach(event => removeEventListener(event, cancelCaseTransition));
      reduced.removeEventListener('change', cancelCaseTransition);
      desktop.removeEventListener('change', cancelCaseTransition);
      removeEventListener('popstate', onHistory, true);
      removeEventListener('keydown', onKeyboard);
      removeEventListener('pointerdown', onPointer);
      removeEventListener('scroll', onScroll);
      clearReturn();
      document.removeEventListener('visibilitychange', onVisibility);
      cancelCaseTransition();
    };
  }, []);
  return null;
}
