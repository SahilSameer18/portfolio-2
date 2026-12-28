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
    return <div className="file-journey" data-selected={selected}>
    <p className="diagram-intro">A source-qualified VaultDrive lifecycle, from application checks to stored file.</p>
    <div className="journey-diagram">
    <svg className="journey-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="journey-path-track" d="M 0 50 H 100" vectorEffect="non-scaling-stroke" />
      <path className="journey-path-active" d="M 0 50 H 100" pathLength="100" vectorEffect="non-scaling-stroke" />
    </svg>
    <ol className="journey-nodes">{stages.map((stage, index) => <li key={stage.title}>
        <button type="button" disabled={!hydrated} aria-label={stage.title} aria-pressed={selected === index} aria-controls="journey-explanation" onClick={() => setSelected(index)}><span className="journey-step-label"><span className="journey-step-long">{stage.title}</span><span className="journey-step-short" aria-hidden="true">{['Reserve', 'Upload', 'Confirm'][index]}</span></span><span className="journey-step-state" aria-hidden="true">{selected === index ? '✓' : `0${index + 1}`}</span>
        </button>
        </li>)}</ol>
    </div>
    <div id="journey-explanation" className="journey-explanation" role="region" aria-label="Selected upload stage" aria-live="polite">
    <div key={selected} className="journey-stage-copy">
    <h4>{stages[selected].title}</h4>
    <p>{stages[selected].text}</p>
    <p className="media-caption">{stages[selected].boundary}</p>
    </div>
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
