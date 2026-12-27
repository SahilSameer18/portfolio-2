'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useHydrated } from '@/hooks/useHydrated';
const stages = [
    { title: 'Reserve capacity', text: 'The application server reserves storage capacity before a transfer begins. Reservation and file transfer are separate steps.', boundary: 'Application checks before transfer.' },
    { title: 'Direct upload', text: 'The browser transfers file bytes to the storage provider. This separates the upload payload from application-server request handling.', boundary: 'File bytes travel to the storage provider.' },
    { title: 'Confirm upload', text: 'The server checks the stored asset before confirming the file record. This is a separate trust boundary from the browser reporting that a transfer completed.', boundary: 'Server-side confirmation after transfer.' }
];
export function FileJourney() {
    const [selected, setSelected] = useState(0);
    const hydrated = useHydrated();
    return <div className="file-journey">
    <h3>A file’s journey</h3>
    <p className="diagram-intro">A source-qualified VaultDrive lifecycle, from application checks to stored file.</p>
    <ol className="journey-nodes">{stages.map((stage, index) => <li key={stage.title}>
        <button type="button" disabled={!hydrated} aria-pressed={selected === index} aria-controls="journey-explanation" onClick={() => setSelected(index)}>{stage.title}<span aria-hidden="true">{selected === index ? '−' : '+'}</span>
        </button>
        </li>)}</ol>
    <div id="journey-explanation" className="journey-explanation" role="region" aria-label="Selected upload stage" aria-live="polite">
    <h4>{stages[selected].title}</h4>
    <p>{stages[selected].text}</p>
    <p className="media-caption">{stages[selected].boundary}</p>
    </div>
    <details className="diagram-text">
    <summary>Read the complete flow</summary>
    <ol>{stages.map(stage => <li key={stage.title}>
        <strong>{stage.title}.</strong> {stage.text}</li>)}</ol>
    </details>
    <p className="media-caption">Conceptual summary of reviewed source, not a complete service topology. <Link href="/work/vaultdrive#evidence">Read the evidence and limits ↗</Link>
    </p>
    </div>;
}
