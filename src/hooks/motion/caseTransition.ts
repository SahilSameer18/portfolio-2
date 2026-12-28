'use client';

import { motion } from './tokens';
import type { ProjectId } from '@/types/portfolio';
import { caseElementRendered, caseReadingPoint } from './caseReturn';

type Journey = {
  project: ProjectId;
  pathname: string;
  source?: HTMLElement;
  sourceName: string;
  target?: HTMLElement;
  targetName?: string;
  transition?: ViewTransition;
  observer: MutationObserver;
  timer: number;
  release: () => void;
  navigate: () => void;
  onLoad: () => void;
  onFinish: () => void;
};

let active: Journey | undefined;
const sharedName = 'case-product';

function visible(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return caseElementRendered(element) && rect.width > 80 && Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0) > 64;
}

function sourceImage(project: ProjectId) {
  return [...document.querySelectorAll<HTMLElement>(`[data-case-image="${project}"]`)].find(visible);
}

export function canTransitionCase(project: ProjectId, href: string) {
  if (typeof document.startViewTransition !== 'function' || matchMedia(motion.reduced).matches || document.hidden) return false;
  const url = new URL(href, location.href);
  if (url.origin !== location.origin || !['prepstack', 'inforge', 'vaultdrive'].includes(project)) return false;
  if (url.pathname !== `/work/${project}` && url.pathname !== '/') return false;
  const source = sourceImage(project);
  const image = source?.querySelector('img');
  return Boolean(source && image?.complete && image.naturalWidth > 0) || Boolean(url.pathname === '/' && document.querySelector('.case-page')?.getClientRects().length);
}

function finish(journey: Journey, skip = false) {
  if (active !== journey) return;
  active = undefined;
  clearTimeout(journey.timer);
  journey.observer.disconnect();
  document.removeEventListener('load', journey.onLoad, true);
  if (skip) {
    journey.transition?.skipTransition();
    // Cancel the decoration, never the requested navigation.
    journey.navigate();
  }
  journey.release();
  if (journey.source) journey.source.style.viewTransitionName = journey.sourceName;
  if (journey.target) journey.target.style.viewTransitionName = journey.targetName ?? '';
  delete document.documentElement.dataset.caseTransition;
  delete document.documentElement.dataset.caseTransitionState;
  journey.onFinish();
}

export function cancelCaseTransition() { if (active) finish(active, true); }

/** Called after Next commits the destination; never waits before router.push. */
export function settleCaseDestination() {
  const journey = active;
  if (!journey || journey.target || location.pathname !== journey.pathname) return;
  const scope = journey.pathname === '/' ? '#work' : '.case-page';
  const target = [...document.querySelectorAll<HTMLElement>(`${scope} [data-case-image="${journey.project}"]`)].find(element => element !== journey.source && caseElementRendered(element));
  if (!target || target === journey.source) return;
  if (journey.pathname === '/') {
    const point = caseReadingPoint(journey.project);
    if (point) scrollTo(point.x, point.y);
    else target.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
  const image = target.querySelector('img');
  if (!visible(target) || (journey.source && (!image?.complete || !image.naturalWidth))) return;
  journey.target = target;
  journey.targetName = target.style.viewTransitionName;
  if (journey.source) target.style.viewTransitionName = sharedName;
  const heading = document.querySelector<HTMLElement>(journey.pathname === '/' ? `#work [data-case-link="${journey.project}"]` : '#case-title');
  heading?.focus({ preventScroll: true });
  clearTimeout(journey.timer);
  journey.observer.disconnect();
  document.removeEventListener('load', journey.onLoad, true);
  journey.release();
}

export function transitionToCase(project: ProjectId, href: string, push: () => void, onFinish = () => {}) {
  cancelCaseTransition();
  const source = sourceImage(project);
  if (!canTransitionCase(project, href)) { push(); onFinish(); return; }
  let navigated = false;
  const navigate = () => { if (!navigated) { navigated = true; push(); } };
  let release = () => {};
  const committed = new Promise<void>(resolve => { release = resolve; });
  const journey: Journey = {
    project, pathname: new URL(href, location.href).pathname, source,
    sourceName: source?.style.viewTransitionName ?? '',
    observer: new MutationObserver(settleCaseDestination), timer: 0,
    release, navigate, onLoad: settleCaseDestination, onFinish,
  };
  active = journey;
  if (source) source.style.viewTransitionName = sharedName;
  document.documentElement.dataset.caseTransition = project;
  document.documentElement.dataset.caseTransitionState = 'capturing';
  // Slow/failed destinations get normal navigation, never an indefinitely frozen snapshot.
  journey.timer = window.setTimeout(() => finish(journey, true), process.env.NODE_ENV === 'development' ? 1600 : 700);
  try {
    journey.transition = document.startViewTransition(() => {
      journey.observer.observe(document.body, { childList: true, subtree: true });
      document.addEventListener('load', journey.onLoad, true);
      navigate();
      settleCaseDestination();
      return committed;
    });
    void journey.transition.ready.then(() => {
      if (active === journey) document.documentElement.dataset.caseTransitionState = 'running';
    }, () => finish(journey, true));
    void journey.transition.finished.then(() => finish(journey), () => finish(journey, true));
  } catch { finish(journey, true); }
}
