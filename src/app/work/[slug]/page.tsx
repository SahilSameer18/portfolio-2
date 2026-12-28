import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navigation } from '@/components/Navigation';
import { ProjectMedia } from '@/components/ProjectMedia';
import { CaseLink } from '@/components/CaseLink';
import { portfolioData } from '@/data/portfolioData';
import { caseStudies } from '@/data/caseStudies';

type PageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioData.projects.map(project => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find(item => item.id === slug);
  if (!project) return {};
  return { title: `${project.title} — Case Study`, description: project.subtitle, alternates: { canonical: `/work/${slug}` } };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = portfolioData.projects.find(item => item.id === slug);
  if (!project) notFound();
  const content = caseStudies[project.id];
  const nextProject = portfolioData.projects.find(item => item.id === content.next)!;

  return <>
    <Navigation />
    <main id="main" className={`case-page case-${slug}`} tabIndex={-1}>
      <section className="signature chapter case-opener" data-theme="dark" aria-labelledby="case-title">
        <CaseLink project={project.id} className="editorial-link" href="/#work">← Selected work</CaseLink>
        <div className="case-title-spread"><div><p className="eyebrow">{project.kicker}</p><h1 id="case-title" tabIndex={-1}>{project.title}</h1></div><div><p className="case-promise">{content.promise}</p><div className="editorial-actions"><a className="signature-button" href={project.link} target="_blank" rel="noopener noreferrer">Public demo ↗<span className="sr-only"> (opens in new tab)</span></a><a className="editorial-link" href={project.github} target="_blank" rel="noopener noreferrer">View source ↗<span className="sr-only"> (opens in new tab)</span></a></div></div></div>
        <ProjectMedia project={project} stage={slug === 'prepstack'} />
      </section>
      <section className="signature chapter case-reading" data-theme="light" aria-labelledby="problem-title">
        <div className="case-reading-grid"><h2 id="problem-title">The problem.</h2><div><p className="case-lead">{content.context}</p><h3>Work presented</h3><p>{content.focus}</p><p>This is a personal portfolio project. The case explains the product and reviewed mechanisms without assuming sole ownership of every repository contribution.</p><h3>Technology context</h3><p>{project.tags.join(' · ')}</p></div></div>
        <div className="case-reading-grid"><h2>The journey.</h2><ol className="case-journey">{content.journey.map(step => <li key={step}>{step}</li>)}</ol></div>
      </section>
      <section className="signature chapter case-system" data-theme="dark" aria-labelledby="flow-title">
        <p className="eyebrow">{slug === 'inforge' ? 'Conceptual user flow' : 'Source-qualified workflow'}</p><h2 id="flow-title">From intention<br /><em>to action.</em></h2>
        <ol className="case-flow">{content.workflow.map(step => <li key={step}>{step}</li>)}</ol><p className="media-caption">Reading order: {content.workflow.join(' → ')}. A workflow summary, not a complete service topology or runtime test.</p>
      </section>
      <section className="signature chapter case-reading" data-theme="light" aria-labelledby="decisions-title">
        <h2 id="decisions-title">Decisions &amp;<br /><em>trade-offs.</em></h2>
        <div className="case-decisions">{content.decisions.map(decision => <article key={decision.title}><h3>{decision.title}</h3><div><p>{decision.choice}</p><h4>The trade-off</h4><p>{decision.tradeoff}</p><p className="media-caption">{decision.evidence}</p></div></article>)}</div>
      </section>
      <section id="evidence" className="signature chapter case-evidence" data-theme="light" aria-labelledby="evidence-title" tabIndex={-1}>
        <div className="case-reading-grid"><h2 id="evidence-title">Evidence &amp;<br /><em>boundaries.</em></h2><div><p>{content.limits}</p><p className="media-caption">Portfolio evidence review: 27 December 2026. Source inspection, public imagery and runtime reproduction are distinct.</p><a className="editorial-link" href={content.source} target="_blank" rel="noopener noreferrer">Inspect the source ↗<span className="sr-only"> (opens in new tab)</span></a></div></div>
      </section>
      <section className="signature chapter case-next" data-theme="dark" aria-labelledby="next-title"><span className="eyebrow">Continue exploring</span><h2 id="next-title"><Link href={`/work/${content.next}`}>{nextProject.title} <span aria-hidden="true">↗</span></Link></h2><div className="editorial-actions"><Link className="editorial-link" href="/#work">All selected work</Link><Link className="editorial-link" href="/#contact">Start a conversation</Link></div></section>
    </main>
  </>;
}
