/** Scroll-derived location and palette; native anchors/history remain browser-owned. */
export function initActiveSection(onHomepage = true): () => void {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('nav [data-section]')];
    const ids = [...new Set(links.map(link => link.dataset.section))];
    const sections = ids.flatMap(id => { const section = document.getElementById(id ?? ''); return section ? [section] : []; });
    let frame: number | undefined;
    const update = () => {
        frame = undefined;
        const atBottom = window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        const section = atBottom ? sections.at(-1) : sections.findLast(item => item.getBoundingClientRect().top <= innerHeight * .35) ?? sections[0];
        const current = onHomepage ? section?.id ?? 'home' : 'work';
        document.body.dataset.navTheme = onHomepage ? section?.closest<HTMLElement>('[data-theme]')?.dataset.theme ?? 'light' : 'dark';
        links.forEach(link => { if (link.dataset.section === current)
            link.setAttribute('aria-current', 'location');
        else
            link.removeAttribute('aria-current'); });
    };
    const schedule = () => { frame ??= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); if (frame !== undefined)
        cancelAnimationFrame(frame); links.forEach(link => link.removeAttribute('aria-current')); };
}
