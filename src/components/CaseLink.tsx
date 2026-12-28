'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, type ReactNode } from 'react';
import { canTransitionCase, transitionToCase } from '@/hooks/motion/caseTransition';
import { rememberCaseReturn } from '@/hooks/motion/caseReturn';
import type { ProjectId } from '@/types/portfolio';

export function CaseLink({ project, href, className, children }: {
  project: ProjectId; href: string; className?: string; children: ReactNode;
}) {
  const router = useRouter();
  const pointer = useRef(false);
  return <Link href={href} className={className} data-case-link={project}
    onPointerEnter={() => router.prefetch(href)} onFocus={() => router.prefetch(href)}
    onClick={event => { pointer.current = event.detail > 0; }}
    onNavigate={event => {
      rememberCaseReturn(project, href);
      // Next retains modified clicks/new tabs; keyboard navigation needs no spectacle.
      if (!pointer.current || !canTransitionCase(project, href)) return;
      event.preventDefault();
      transitionToCase(project, href, () => router.push(href));
    }}>{children}</Link>;
}
