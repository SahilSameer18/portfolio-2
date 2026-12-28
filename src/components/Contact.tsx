import { portfolioData } from '@/data/portfolioData';
import { site } from '@/config/site';
import { CopyEmailButton } from './CopyEmailButton';
export function Contact() {
    const { personal } = portfolioData;
    return <section id="contact" className="signature chapter contact-chapter" data-theme="dark" aria-labelledby="contact-title" tabIndex={-1}>
    <span className="eyebrow">Contact</span>
    <h2 id="contact-title" data-motion="closing">Let’s build<br />
    <em>something useful.</em>
    </h2>
    <p>Open to backend and full-stack opportunities.</p>
    <a className="contact-email" href={`mailto:${personal.email}`}>{personal.email}</a>
    <div className="contact-actions">
    <CopyEmailButton email={personal.email}/>
    <div className="social-links">{site.socials.map(social => <a className="editorial-link" key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">{social.label} ↗<span className="sr-only"> (opens in new tab)</span>
        </a>)}<a className="editorial-link" href={personal.resumePdf} target="_blank" rel="noopener noreferrer">Résumé ↗<span className="sr-only"> (opens in new tab)</span>
    </a>
    </div>
    </div>
    <footer className="signature-footer">
    <span>© {site.year} {site.fullName}</span>
    <a className="editorial-link" href="#home">Back to top ↑</a>
    </footer>
    </section>;
}
