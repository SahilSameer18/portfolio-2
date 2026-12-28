'use client';

import type { ProjectId } from '@/types/portfolio';

const key = '__portfolioCaseReturn';
type ReturnPoint = { project: ProjectId; href: string; x: number; y: number };
const readingPoints = new Map<ProjectId, ReturnPoint>();
export function caseReadingPoint(project: ProjectId) { return readingPoints.get(project); }
export function caseElementRendered(element: Element | null | undefined) {
  return Boolean(element && (typeof element.checkVisibility === 'function' ? element.checkVisibility() : element.getClientRects().length > 0));
}

export function rememberCaseReturn(project: ProjectId, href: string) {
  if (location.pathname !== '/' || href !== `/work/${project}`) return;
  const point = { project, href: location.href, x: scrollX, y: scrollY };
  readingPoints.set(project, point);
  try {
    // Scroll policy belongs to the history entry being LEFT. Mark the home
    // entry before pushing the case; popstate is too late to prevent its
    // coordinates being applied to the outgoing case before a snapshot.
    history.scrollRestoration = 'manual';
    // Preserve Next's private state fields and the existing history entry/URL.
    history.replaceState({ ...history.state, [key]: point }, '');
  } catch { /* An unavailable history enhancement must never prevent navigation. */ }
}

export function caseReturnPoint(state: unknown): ReturnPoint | undefined {
  if (!state || typeof state !== 'object' || !(key in state) || location.pathname !== '/') return;
  const point = (state as Record<string, unknown>)[key] as Partial<ReturnPoint> | null;
  if (!point || !['prepstack', 'inforge', 'vaultdrive'].includes(point.project ?? '') || point.href !== location.href
    || typeof point.x !== 'number' || typeof point.y !== 'number' || !Number.isFinite(point.x) || !Number.isFinite(point.y)
    || point.x < 0 || point.y < 0 || point.x > 10_000_000 || point.y > 10_000_000) return;
  return point as ReturnPoint;
}

export function restoreCaseReturn(state: unknown): () => void {
  const point = caseReturnPoint(state);
  if (!point) return () => {};
  const { project, href, x, y } = point;
  let frame = 0;
  const cleanup = () => { observer.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer); };
  const attempt = () => {
    if (frame || location.href !== href) return;
    const link = document.querySelector<HTMLAnchorElement>(`#work a[data-case-link="${project}"]`);
    if (!caseElementRendered(link) || !link) return;
    // Let Next mount/restore its segment and process its hash before restoring the reading point.
    frame = requestAnimationFrame(() => {
      if (location.href === href) { scrollTo(x, y); link.focus({ preventScroll: true }); }
      cleanup();
    });
  };
  const observer = new MutationObserver(attempt);
  const timer = window.setTimeout(cleanup, 1500);
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'style'] });
  attempt();
  return cleanup;
}
