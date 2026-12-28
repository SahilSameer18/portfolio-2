import { portfolioData } from '@/data/portfolioData';
export function Education() {
    return <div id="education" className="education-dossier" tabIndex={-1} aria-labelledby="education-title">
    <h3 id="education-title">Education</h3>{portfolioData.education.map(item => <article key={item.title} data-motion="group">
        <p className="eyebrow">{item.meta}</p>
        <div>
        <h4>{item.title}</h4>
        <p>{item.organization}</p>
        </div>
        </article>)}</div>;
}
