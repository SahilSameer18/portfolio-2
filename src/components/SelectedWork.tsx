import Link from 'next/link';
import { portfolioData } from '@/data/portfolioData';
import { ProjectMedia } from './ProjectMedia';
export function SelectedWork() {
    const [flagship, ...supporting] = portfolioData.projects;
    return <section id="work" className="signature chapter work-chapter" data-theme="dark" aria-labelledby="work-title" tabIndex={-1}>
 <svg className="work-curtain" data-work-curtain viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 0H1000V64Q500 8 0 64Z" /></svg>
 <div className="chapter-heading">
    <span className="eyebrow">Selected work</span>
    <h2 id="work-title" data-motion="heading">Useful products.<br />
    <em>Considered engineering.</em>
    </h2>
    <p>A collection of products built around real user problems, with the engineering decisions behind them.</p>
    </div>
 <article className="flagship-exhibit" aria-labelledby="prepstack-title">
    <div className="project-title-spread">
    <div>
    <p className="eyebrow">Interview preparation</p>
    <h3 id="prepstack-title" className="flagship-name">{flagship.title}</h3>
    <p className="project-promise">{flagship.subtitle}</p>
    </div>
    <div className="project-introduction">
    <p>Bring study material and a plan together, so you can organize the time you have.</p>
    <div className="editorial-actions">
    <Link className="signature-button" href="/work/prepstack">Read case study <span aria-hidden="true">↗</span>
    </Link>
    <a className="editorial-link" href={flagship.link} target="_blank" rel="noopener noreferrer">Public demo ↗<span className="sr-only"> (opens in new tab)</span>
    </a>
    </div>
    </div>
    </div>
    <ProjectMedia project={flagship} stage/>
    <div className="proof-strip" data-motion="group">
    <div>
    <h4>Plan logic</h4>
    <p>Application rules separate from AI assistance.</p>
    </div>
    <div>
    <h4>Preview</h4>
    <p>Review proposed changes before saving.</p>
    </div>
    <div>
    <h4>Role analysis</h4>
    <p>Connect AI-assisted insights to study material.</p>
    </div>
    </div>
    </article>
 <div className="supporting-exhibits">{supporting.map(project => <article className={`supporting-exhibit ${project.id}`} key={project.id} aria-labelledby={`${project.id}-title`}>
        <div className="supporting-story" data-motion="group">
        <p className="eyebrow">{project.id === 'inforge' ? 'Gmail workflows' : 'Files & recovery'}</p>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p className="project-promise">{project.subtitle}</p>
        <p>{project.id === 'inforge' ? 'A focused look at AI-assisted email workflows, with the evidence behind the product story.' : 'A direct-upload flow separates transferring file bytes from confirming the stored asset.'}</p>
        <div className="editorial-actions">
        <Link className="editorial-link" href={`/work/${project.id}`}>Explore the case ↗</Link>
        <a className="editorial-link" href={project.link} target="_blank" rel="noopener noreferrer">Public demo ↗<span className="sr-only"> (opens in new tab)</span>
        </a>
        </div>
        </div>
        <ProjectMedia project={project}/>
        </article>)}</div>
    </section>;
}
