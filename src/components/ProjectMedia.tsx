'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Project } from '@/types/portfolio';
export function ProjectMedia({ project, stage = false }: {
    project: Project;
    stage?: boolean;
}) {
    const [failed, setFailed] = useState(false);
    return <figure data-motion="media" className={stage ? 'product-media flagship-gallery' : 'product-media'}>
    {failed ? <div className="product-image-fallback" role="img" aria-label={`${project.title} preview unavailable`}>
      <p>Product image unavailable.</p>
      <p>Read the case study or open the public demo using the links above.</p>
    </div> :
    <a className="product-image-link" data-case-image={project.id} href={project.link ?? `/work/${project.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} ${project.link ? 'website' : 'case study'} (opens in new tab)`}>
    <span className="media-depth" data-media-depth={stage ? undefined : project.id}>
    <span className="media-tilt" data-media-tilt>
    <Image src={project.image} alt={project.imageAlt} sizes={stage ? '(max-width: 899px) 89vw, (max-width: 1599px) 76vw, 1120px' : '(max-width: 899px) 94vw, 52vw'} placeholder="blur" className="product-capture" onError={() => setFailed(true)}/>
    </span>
    </span>
    {stage && <svg className="work-curtain" data-work-curtain viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M400 0H1000V1000H560Q400 500 400 0Z" /></svg>}
    </a>}
    <figcaption>{project.title} · Public landing{project.id === 'vaultdrive' ? ' with illustrative workspace' : ''}{!failed && <a href={project.image.src} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${project.title} public product image (opens in new tab)`}>Enlarge image ↗</a>}
    </figcaption>
    </figure>;
}
