import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { m } from './selector';

const HOLD = 0.2;
const DUR = 0.95;

/**
 * Hero opening sequence (photo reveal, then staged fade-ins). Skippable by any input.
 * Returns a cleanup that settles and cancels only this run.
 */
export function initIntro(root: HTMLElement, isMotionOk: boolean, allowIntro = true): () => void {
  gsap.registerPlugin(SplitText);
  const fig =document.querySelector('[data-motion="hero-photo"]') as HTMLElement | null;
  const heroImg = fig?.querySelector('img') as HTMLImageElement | null;
  const runIntro = isMotionOk && allowIntro && !location.hash && fig && heroImg && window.scrollY === 0;

  const introDone = () => {
    root.classList.remove('intro', 'intro-go', 'intro-lift');
  };

  if (!runIntro) {
    introDone();
    return () => {};
  }

  // Only initialized client code may stage the opening; no pre-JS hidden SSR state.
  root.classList.add('intro');

  let over = false;
  let tl: gsap.core.Timeline | null = null;
  // Letter splits of the two name words; reverted afterwards so the page ends with its original text nodes.
  const splits: SplitText[] = [];
  const revertSplits = () => {
    splits.forEach((s) => s.revert());
    splits.length = 0;
  };
  let skipBtn: HTMLButtonElement | null = null;
  let fallback: ReturnType<typeof setTimeout> | undefined;
  let readyTimeout: ReturnType<typeof setTimeout> | undefined;
  let frame: number | undefined;
  const skipEvents = ['wheel', 'touchmove', 'keydown', 'pointerdown', 'focusin'];

  const finishIntro = () => {
    if (over) return;
    over = true;
    clearTimeout(fallback);
    clearTimeout(readyTimeout);
    if (frame !== undefined) cancelAnimationFrame(frame);
    skipEvents.forEach((t) => window.removeEventListener(t, finishIntro));
    if (tl) {
      tl.progress(1);
      tl.kill();
      tl = null;
    }
    revertSplits();
    gsap.set([fig, heroImg], { clearProps: 'all' });
    gsap.set(m('dock'), { clearProps: 'transform' });
    introDone();
    skipBtn?.remove();
    skipBtn = null;
  };

  const startIntro = () => {
    if (over || window.scrollY > 0) return finishIntro();
    if (!heroImg.naturalWidth) return finishIntro();
    root.classList.add('intro');

    const r = fig.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const iw = heroImg.naturalWidth || 1402;
    const ih = heroImg.naturalHeight || 1122;

    if (!r.width || !r.height) return finishIntro();

    const sf = Math.max(r.width / iw, r.height / ih);
    const x1 = r.left + (r.width - iw * sf) * 0.5;
    const y1 = r.top + (r.height - ih * sf) * 0.38;

    const FACE = 0.34;
    const AIM = 0.36;
    const zoom = vw < 700 ? 1.45 : 1;
    const s0 = Math.max(vw / iw, vh / ih) * zoom;
    const x0 = (vw - iw * s0) * 0.5;
    const y0 = Math.min(0, Math.max(vh - ih * s0, AIM * vh - FACE * ih * s0));
    const k = s0 / sf;
    const tx = x0 - r.left - k * (x1 - r.left);
    const ty = y0 - r.top - k * (y1 - r.top);
    const open = `inset(${-r.top}px ${r.right - vw}px ${r.bottom - vh}px ${-r.left}px)`;

    tl = gsap.timeline({ onComplete: finishIntro });
    tl.fromTo(fig, { clipPath: open }, { clipPath: 'inset(0px)', duration: DUR, ease: 'power4.inOut' }, HOLD).fromTo(
      heroImg,
      { x: tx, y: ty, scale: k, transformOrigin: '0 0' },
      { x: 0, y: 0, scale: 1, duration: DUR, ease: 'power2.inOut' },
      HOLD
    );

    root.classList.add('intro-go', 'intro-lift');

    const settle = HOLD + DUR * 0.9;
    tl.call(() => root.classList.remove('intro-lift'), [], settle);

    // The two display words arrive letter by letter (SAHIL, then SAMEER); everything else fades in as a block.
    const letters = (sel: string, at: number) => {
      const el = document.querySelector<HTMLElement>(m(sel));
      if (!el) return false;
      const split = new SplitText(el, { type: 'chars', ignore: '.sr-only' });
      splits.push(split);
      gsap.set(el, { opacity: 1, y: 0 });
      tl?.from(split.chars, { opacity: 0, yPercent: 45, duration: 0.5, ease: 'power3.out', stagger: 0.035 }, settle + at);
      return true;
    };

    const stage: [string, number][] = [
      ['dock', 0],
      ['hero-top', 0.05],
      ['hero-intro', 0.19],
      ['hero-aside', 0.25],
      ['hero-caption', 0.25],
      ['hero-bottom', 0.31],
    ];
    if (!letters('hero-title', 0.11)) stage.push(['hero-title', 0.11]);
    if (!letters('hero-surname', 0.38)) stage.push(['hero-surname', 0.38]);
    stage.forEach(([sel, d]) => {
      const el = document.querySelector(m(sel));
      if (!el) return;
      const to = sel === 'dock' ? { opacity: 1 } : { opacity: 1, y: 0 };
      tl?.to(el, { ...to, duration: 0.55, ease: 'power2.out' }, settle + d);
    });

    skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'intro-skip';
    skipBtn.textContent = 'SKIP';
    skipBtn.addEventListener('click', finishIntro);
    document.body.appendChild(skipBtn);

    fallback = setTimeout(finishIntro, (HOLD + DUR) * 1000 + 1500);
  };

  const ready = Promise.all([
    heroImg.decode ? heroImg.decode().catch(() => {}) : Promise.resolve(),
    document.fonts ? document.fonts.ready : Promise.resolve(),
  ]);
  // Input also interrupts while resources are pending. SSR remains visible until ready.
  skipEvents.forEach((t) => window.addEventListener(t, finishIntro, { once: true, passive: true }));
  Promise.race([ready, new Promise((resolve) => { readyTimeout = setTimeout(resolve, 350); })]).then(() => {
    clearTimeout(readyTimeout);
    if (!over) frame = requestAnimationFrame(startIntro);
  });

  // StrictMode may mount again; each run has its own cancellation and settled cleanup.
  return () => {
    over = true;
    clearTimeout(fallback);
    clearTimeout(readyTimeout);
    if (frame !== undefined) cancelAnimationFrame(frame);
    skipEvents.forEach((t) => window.removeEventListener(t, finishIntro));
    tl?.progress(1).kill();
    tl = null;
    revertSplits();
    skipBtn?.remove();
    skipBtn = null;
    gsap.set([fig, heroImg], { clearProps: 'transform,clipPath' });
    introDone();
  };
}
