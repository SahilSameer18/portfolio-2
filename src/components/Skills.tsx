import { portfolioData } from '@/data/portfolioData';
import { FileJourney } from './FileJourney';

export function Skills() {
  return (
    <section id="skills" className="signature chapter expertise-chapter" data-theme="dark" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="chapter-heading">
        <span className="eyebrow">Expertise</span>
        <h2 id="skills-title" data-motion="heading">The system behind<br /><em>the screen.</em></h2>
        <p>The languages, tools and technologies I work with.</p>
      </div>
      <div className="skills-list">
        {portfolioData.skills.map(category => (
          <article key={category.title} data-motion="group">
            <h3>{category.title}</h3>
            <ul className="skill-items" role="list">
              {category.items.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <details className="journey-example">
        <summary>
          <span>A file’s journey <small> — a VaultDrive engineering example</small></span>
          <span className="disclosure-indicator" aria-hidden="true" />
        </summary>
        <FileJourney />
      </details>
    </section>
  );
}
