import { portfolioData } from '@/data/portfolioData';
const contributions = [
    { title: 'Leave approval rules', description: 'Worked on checks for overlapping leave requests and paid-leave balances during submission and approval.', steps: ['Request', 'Check overlap & balance', 'Approval'], label: 'How the checks fit together', detail: 'A leave request needs both date and balance checks. My contribution covered these checks at submission and approval in employee and admin workflows.', limit: 'Public résumé scope; no private employee records or concurrency guarantee.' },
    { title: 'Shared file handling', description: 'Worked on shared upload validation and access checks for documents and equipment photos across HR modules.', steps: ['Upload', 'Validate & check access', 'HR module'], label: 'How shared validation helps', detail: 'Documents and equipment photos appear across HR modules. I worked on shared file handling, including validation and access checks, rather than treating each upload as an unrelated operation.', limit: 'Conceptual résumé-based workflow; internal source and company architecture are not disclosed.' }
];
export function Experience() {
    return <section id="experience" className="signature chapter experience-chapter" data-theme="light" aria-labelledby="experience-title" tabIndex={-1}>
    <div className="chapter-heading">
    <span className="eyebrow">Professional experience</span>
    <h2 id="experience-title" data-motion="heading">The rules behind<br />
    <em>everyday work.</em>
    </h2>
    </div>
    <div className="experience-spread">
    <div className="role-dossier" data-motion="role">
    <p className="eyebrow">October 2026–Present</p>
    <h3>Full Stack Intern</h3>
    <p className="employer">Wazirz SM Pvt. Ltd.</p>
    <p>I contribute to HR web modules using Node.js, Express.js and MongoDB, working on employee and admin workflows.</p>
    <a className="editorial-link" href={portfolioData.personal.resumePdf} target="_blank" rel="noopener noreferrer">Read my résumé ↗<span className="sr-only"> (opens in new tab)</span>
    </a>
    </div>
    <div className="contribution-list" data-motion="timeline">{contributions.map(item => <article key={item.title}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <ol className="workflow-strip" aria-label={`${item.title}, conceptual workflow`}>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <p className="media-caption">Conceptual workflow · résumé-supported scope</p>
        <details className="contribution-disclosure">
        <summary>{item.label}<span className="disclosure-indicator" aria-hidden="true"/>
        </summary>
        <div>
        <p>{item.detail}</p>
        <p className="scope-note">{item.limit}</p>
        </div>
        </details>
        </article>)}</div>
    </div>
    </section>;
}
