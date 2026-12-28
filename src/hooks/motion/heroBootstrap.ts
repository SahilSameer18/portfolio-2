export interface HeroFrame {
  open: string;
  tx: number;
  ty: number;
  k: number;
}
export interface HeroBootstrap {
  measure: () => HeroFrame | null;
  claim: () => boolean;
  finish: () => void;
}

declare global {
  interface Window {
    __portfolioHeroIntro?: HeroBootstrap;
    __portfolioHeroPending?: number;
  }
}

/** Head-only guard: no-JS/reduced/deep-link pages keep their visible static HTML. */
export function armHeroIntro(prepare: () => void) {
  if (location.pathname !== '/' || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.dataset.heroIntro = 'pending';
  const observer = new MutationObserver(() => {
    if (!document.querySelector('[data-hero-ready]')) return;
    observer.disconnect();
    prepare();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.__portfolioHeroPending = window.setTimeout(() => {
    observer.disconnect();
    if (root.dataset.heroIntro === 'pending') root.dataset.heroIntro = 'settled';
  }, 3000);
}

/** Self-contained: passed to the head observer; Hero contains no client-rendered script.
 * Stages the visible portrait, never a global hidden page. No runtime => bounded static fallback.
 */
export function prepareHeroIntro() {
  const root = document.documentElement;
  const fig = document.querySelector<HTMLElement>('[data-motion="hero-photo"]');
  const image = fig?.querySelector("img");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (
    !fig ||
    !image ||
    window.__portfolioHeroIntro ||
    root.dataset.heroIntro === 'settled' ||
    location.hash ||
    scrollY > 0 ||
    reduced.matches
  ) {
    if (root.dataset.heroIntro === 'pending') root.dataset.heroIntro = 'settled';
    return;
  }
  const properties = [
    "--hero-start-x",
    "--hero-start-y",
    "--hero-start-scale",
    "--hero-start-clip",
  ];
  const measure = () => {
    const r = fig.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const iw =
      image.naturalWidth || Number(image.getAttribute("width")) || 1402;
    const ih =
      image.naturalHeight || Number(image.getAttribute("height")) || 1122;
    const sf = Math.max(r.width / iw, r.height / ih);
    const x1 = r.left + (r.width - iw * sf) * 0.5;
    const y1 = r.top + (r.height - ih * sf) * 0.38;
    const s0 =
      Math.max(innerWidth / iw, innerHeight / ih) *
      (innerWidth < 700 ? 1.45 : 1);
    const x0 = (innerWidth - iw * s0) * 0.5;
    const y0 = Math.min(
      0,
      Math.max(innerHeight - ih * s0, 0.36 * innerHeight - 0.34 * ih * s0),
    );
    const k = s0 / sf;
    return {
      tx: x0 - r.left - k * (x1 - r.left),
      ty: y0 - r.top - k * (y1 - r.top),
      k,
      open: `inset(${-r.top}px ${r.right - innerWidth}px ${r.bottom - innerHeight}px ${-r.left}px)`,
    };
  };
  const frame = measure();
  if (!frame) return;
  root.style.setProperty(properties[0], `${frame.tx}px`);
  root.style.setProperty(properties[1], `${frame.ty}px`);
  root.style.setProperty(properties[2], String(frame.k));
  root.style.setProperty(properties[3], frame.open);
  root.dataset.heroIntro = "prepared";
  clearTimeout(window.__portfolioHeroPending);
  const events = ["wheel", "touchmove", "keydown", "pointerdown", "focusin"];
  const release = () => {
    clearTimeout(deadline);
    events.forEach((event) => removeEventListener(event, finish, true));
    image.removeEventListener("error", finish);
    reduced.removeEventListener("change", finish);
  };
  const finish = () => {
    release();
    root.dataset.heroIntro = "settled";
    properties.forEach((property) => root.style.removeProperty(property));
  };
  const deadline = setTimeout(finish, 3000);
  window.__portfolioHeroIntro = {
    measure,
    finish,
    claim: () => {
      if (root.dataset.heroIntro !== "prepared") return false;
      release();
      root.dataset.heroIntro = "running";
      return true;
    },
  };
  events.forEach((event) =>
    addEventListener(event, finish, {
      once: true,
      passive: true,
      capture: true,
    }),
  );
  image.addEventListener("error", finish, { once: true });
  reduced.addEventListener("change", finish, { once: true });
}
