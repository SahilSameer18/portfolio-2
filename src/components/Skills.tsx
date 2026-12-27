import Link from 'next/link';
import { FileJourney } from './FileJourney';
const capabilities = [
    { title: 'APIs & application rules', text: 'Node.js and Express.js connect validation, permissions and application behavior to employee and admin workflows.', href: '/#experience', label: 'Professional contributions' },
    { title: 'Data & file lifecycles', text: 'PostgreSQL, MongoDB and explicit application boundaries: from reserving capacity to confirming an upload.', href: '/work/vaultdrive', label: 'VaultDrive case study' },
    { title: 'AI-assisted products', text: 'Separate application logic from model assistance, and explain what the resulting analysis can and cannot establish.', href: '/work/prepstack', label: 'PrepStack case study' },
    { title: 'Complete interfaces', text: 'React interfaces bring backend behavior into a product people can use, with understandable actions and states.', href: '/#work', label: 'Selected products' }
];
export function Skills() {
    return <section id="skills" className="signature chapter expertise-chapter" data-theme="dark" aria-labelledby="skills-title" tabIndex={-1}>
    <div className="chapter-heading">
    <span className="eyebrow">Expertise</span>
    <h2 id="skills-title">The system behind<br />
    <em>the screen.</em>
    </h2>
    <p>Backend-focused engineering, connected to the product around it.</p>
    </div>
    <FileJourney />
    <div className="capability-grid">{capabilities.map(item => <article key={item.title}>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <Link className="editorial-link" href={item.href}>{item.label} ↗</Link>
        </article>)}</div>
    </section>;
}
