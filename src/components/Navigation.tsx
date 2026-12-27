'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { initActiveSection } from '@/hooks/motion/activeSection';
import { portfolioData } from '@/data/portfolioData';
const chapters = [['home', 'Home'], ['work', 'Work'], ['experience', 'Experience'], ['skills', 'Expertise'], ['about', 'About'], ['education', 'Education'], ['contact', 'Contact']] as const;
export function Navigation() {
    const pathname = usePathname();
    const menu = useRef<HTMLDetailsElement>(null);
    useEffect(() => {
        const cleanupActive = initActiveSection(pathname === '/');
        const details = menu.current;
        if (!details)
            return cleanupActive;
        const summary = details.querySelector('summary');
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && details.open) {
                details.open = false;
                summary?.focus();
            }
        };
        const onOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && !details.contains(event.target)) {
                if (details.contains(document.activeElement))
                    summary?.focus();
                details.open = false;
            }
        };
        const onSelect = (event: MouseEvent) => {
            const link = event.target instanceof Element ? event.target.closest('a') : null;
            if (!link)
                return;
            details.open = false;
            const destination = new URL(link.href);
            const section = destination.pathname === pathname ? document.getElementById(destination.hash.slice(1)) : null;
            if (section)
                section.focus({ preventScroll: true });
            else
                summary?.focus();
        };
        const onFocus = (event: FocusEvent) => {
            const target = event.target;
            const dock = document.querySelector<HTMLElement>('.compact-dock');
            if (!(target instanceof HTMLElement) || !dock?.getClientRects().length || dock.contains(target))
                return;
            // Native hash navigation focuses whole sections. Centering a tall section
            // would move its heading away from the anchor; only clear focused controls.
            if (!target.matches('a, button, summary, input, select, textarea'))
                return;
            if (target.getBoundingClientRect().bottom > dock.getBoundingClientRect().top - 12)
                target.scrollIntoView({ block: 'center', behavior: 'instant' });
        };
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('pointerdown', onOutside);
        document.addEventListener('focusin', onFocus);
        details.addEventListener('click', onSelect);
        return () => { cleanupActive(); document.removeEventListener('keydown', onKeyDown); document.removeEventListener('pointerdown', onOutside); document.removeEventListener('focusin', onFocus); details.removeEventListener('click', onSelect); };
    }, [pathname]);
    const chapterLink = ([id, label]: typeof chapters[number]) => <a key={id} href={`/#${id}`} data-section={id} className={id === 'home' ? 'monogram-link' : undefined} aria-label={id === 'home' ? 'Sahil Sameer — Home' : undefined}>{id === 'home' ? 'SS' : label}</a>;
    return <>
    <a className="signature-skip" href="#main">Skip to content</a>
    <nav className="signature-dock" aria-label="Main navigation" data-motion="dock">{chapters.map(chapterLink)}</nav>
    <nav className="compact-dock" aria-label="Compact navigation">{chapters.filter(([id]) => ['home', 'work', 'experience', 'contact'].includes(id)).map(chapterLink)}<details ref={menu}>
    <summary>More<span className="menu-current" aria-hidden="true"> ·</span>
    </summary>
    <div className="more-links">{chapters.filter(([id]) => ['skills', 'about', 'education'].includes(id)).map(chapterLink)}<a href={portfolioData.personal.resumePdf} target="_blank" rel="noopener noreferrer">Résumé ↗<span className="sr-only"> (opens in new tab)</span>
    </a>
    </div>
    </details>
    </nav>
    </>;
}
