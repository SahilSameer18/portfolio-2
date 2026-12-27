import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'Page Not Found', robots: { index: false, follow: false } };
export default function NotFound() {
    return <main id="main" className="signature chapter error-page" data-theme="light">
    <p className="eyebrow">404 · Page not found</p>
    <h1>A different<br />
    <em>direction.</em>
    </h1>
    <p>The page you’re looking for does not exist. You can return home or explore the work.</p>
    <div className="editorial-actions">
    <Link className="signature-button" href="/">Return home</Link>
    <Link className="editorial-link" href="/#work">Selected work ↗</Link>
    </div>
    </main>;
}
