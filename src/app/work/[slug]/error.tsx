'use client';

import Link from 'next/link';

export default function CaseError({ reset }: { reset: () => void }) {
  return <main id="main" className="signature chapter error-page" data-theme="light"><p className="eyebrow">Project unavailable</p><h1>This case couldn’t<br /><em>be loaded.</em></h1><p>Please try again, or return to the selected work.</p><div className="editorial-actions"><button className="signature-button" type="button" onClick={reset}>Try again</button><Link className="editorial-link" href="/#work">Back to selected work</Link></div></main>;
}
