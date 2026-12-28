'use client';
import { useEffect, useRef, useState } from 'react';
import { useHydrated } from '@/hooks/useHydrated';
export function CopyEmailButton({ email }: {
    email: string;
}) {
    const [status, setStatus] = useState<'idle' | 'copying' | 'copied' | 'failed'>('idle');
    const hydrated = useHydrated();
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const pending = useRef(false);
    const mounted = useRef(true);
    useEffect(() => { mounted.current = true; return () => { mounted.current = false; clearTimeout(timer.current); }; }, []);
    const copy = async () => {
        if (pending.current)
            return;
        pending.current = true;
        clearTimeout(timer.current);
        setStatus('copying');
        try {
            await navigator.clipboard.writeText(email);
            if (mounted.current)
                setStatus('copied');
        }
        catch {
            if (mounted.current)
                setStatus('failed');
        }
        finally {
            pending.current = false;
            if (mounted.current)
                timer.current = setTimeout(() => setStatus('idle'), 2000);
        }
    };
    return <div className="copy-email-control">
    <button type="button" className="signature-button secondary" disabled={!hydrated} aria-busy={status === 'copying'} onClick={copy}>{status === 'copying' ? 'Copying…' : 'Copy email'} <span aria-hidden="true">↗</span>
    </button>
    <span className="copy-email-status" role="status" aria-live="polite">{status === 'copied' ? 'Email address copied.' : status === 'failed' ? 'Could not copy. Please copy it manually.' : ''}</span>
    <noscript>Copy the visible email address or use its email link.</noscript>
    </div>;
}
