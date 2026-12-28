import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { m } from "./selector";
import type {} from "./heroBootstrap";

const HOLD = 0.2;
const DUR = 0.95;

/**
 * Hero opening sequence (photo reveal, then staged fade-ins). Skippable by any input.
 * Returns a cleanup that settles and cancels only this run.
 */
export function initIntro(
  root: HTMLElement,
  isMotionOk: boolean,
  allowIntro = true,
): () => void {
  gsap.registerPlugin(SplitText);
  const fig = document.querySelector(
    '[data-motion="hero-photo"]',
  ) as HTMLElement | null;
  const heroImg = fig?.querySelector("img") as HTMLImageElement | null;
  const bootstrap = window.__portfolioHeroIntro;
  const runIntro =
    isMotionOk &&
    allowIntro &&
    !location.hash &&
    fig &&
    heroImg &&
    bootstrap &&
    root.dataset.heroIntro === "prepared" &&
    window.scrollY === 0;

  const introDone = () => {
    root.classList.remove("intro", "intro-go", "intro-lift");
  };

  if (!runIntro) {
    bootstrap?.finish();
    introDone();
    return () => {};
  }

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
  const skipEvents = [
    "wheel",
    "touchmove",
    "keydown",
    "pointerdown",
    "focusin",
  ];

  const finishIntro = () => {
    if (over) return;
    over = true;
    clearTimeout(fallback);
    clearTimeout(readyTimeout);
    if (frame !== undefined) cancelAnimationFrame(frame);
    skipEvents.forEach((t) => window.removeEventListener(t, finishIntro));
    window.removeEventListener("pointerover", onInteractivePointer, true);
    if (tl) {
      tl.progress(1);
      tl.kill();
      tl = null;
    }
    revertSplits();
    gsap.set([fig, heroImg], { clearProps: "all" });
    gsap.set(m("dock"), { clearProps: "transform" });
    introDone();
    bootstrap.finish();
    skipBtn?.remove();
    skipBtn = null;
  };

  // Settle before pointer-down hit testing can be affected by moving helper text.
  const onInteractivePointer = (event: PointerEvent) => {
    if (event.target instanceof Element && event.target.closest("a,button,summary")) finishIntro();
  };

  const startIntro = () => {
    if (over || window.scrollY > 0) return finishIntro();
    if (!heroImg.naturalWidth) return finishIntro();
    if (root.dataset.heroIntro !== "prepared") return finishIntro();
    const initial = bootstrap.measure();
    if (!initial) return finishIntro();
    root.classList.add("intro");

    tl = gsap.timeline({ onComplete: finishIntro });
    tl.fromTo(
      fig,
      { clipPath: initial.open },
      { clipPath: "inset(0px)", duration: DUR, ease: "power4.inOut" },
      HOLD,
    ).fromTo(
      heroImg,
      {
        x: initial.tx,
        y: initial.ty,
        scale: initial.k,
        transformOrigin: "0 0",
      },
      { x: 0, y: 0, scale: 1, duration: DUR, ease: "power2.inOut" },
      HOLD,
    );

    root.classList.add("intro-go", "intro-lift");
    bootstrap.claim();

    const settle = HOLD + DUR * 0.9;
    tl.call(() => root.classList.remove("intro-lift"), [], settle);

    // The two display words arrive letter by letter (SAHIL, then SAMEER); everything else fades in as a block.
    const letters = (sel: string, at: number) => {
      const el = document.querySelector<HTMLElement>(m(sel));
      if (!el) return false;
      const split = new SplitText(el, { type: "chars", ignore: ".sr-only" });
      splits.push(split);
      gsap.set(el, { opacity: 1, y: 0 });
      tl?.from(
        split.chars,
        {
          opacity: 0,
          yPercent: 45,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.035,
        },
        settle + at,
      );
      return true;
    };

    const stage: [string, number][] = [
      ["dock", 0],
      ["hero-top", 0.05],
      ["hero-intro", 0.19],
      ["hero-aside", 0.25],
      ["hero-caption", 0.25],
      ["hero-bottom", 0.31],
    ];
    if (!letters("hero-title", 0.11)) stage.push(["hero-title", 0.11]);
    if (!letters("hero-surname", 0.38)) stage.push(["hero-surname", 0.38]);
    stage.forEach(([sel, d]) => {
      const el = document.querySelector(m(sel));
      if (!el) return;
      const to = sel === "dock" ? { opacity: 1 } : { opacity: 1, y: 0 };
      tl?.to(el, { ...to, duration: 0.55, ease: "power2.out" }, settle + d);
    });

    skipBtn = document.createElement("button");
    skipBtn.type = "button";
    skipBtn.className = "intro-skip";
    skipBtn.textContent = "SKIP";
    skipBtn.addEventListener("click", finishIntro);
    document.body.appendChild(skipBtn);

    fallback = setTimeout(finishIntro, (HOLD + DUR) * 1000 + 1500);
  };

  const ready = Promise.all([
    heroImg.decode ? heroImg.decode().catch(() => {}) : Promise.resolve(),
    document.fonts ? document.fonts.ready : Promise.resolve(),
  ]);
  // The prepaint pose stays visible while resources are pending; input can settle it.
  window.addEventListener("pointerover", onInteractivePointer, true);
  skipEvents.forEach((t) =>
    window.addEventListener(t, finishIntro, { once: true, passive: true }),
  );
  Promise.race([
    ready,
    new Promise((resolve) => {
      readyTimeout = setTimeout(resolve, 350);
    }),
  ]).then(() => {
    clearTimeout(readyTimeout);
    if (!over) frame = requestAnimationFrame(startIntro);
  });

  // StrictMode may mount again; each run has its own cancellation and settled cleanup.
  return () => {
    const started = tl !== null || over;
    over = true;
    clearTimeout(fallback);
    clearTimeout(readyTimeout);
    if (frame !== undefined) cancelAnimationFrame(frame);
    skipEvents.forEach((t) => window.removeEventListener(t, finishIntro));
    window.removeEventListener("pointerover", onInteractivePointer, true);
    tl?.progress(1).kill();
    tl = null;
    revertSplits();
    skipBtn?.remove();
    skipBtn = null;
    if (started) {
      gsap.set([fig, heroImg], { clearProps: "transform,clipPath" });
      bootstrap.finish();
    } else {
      // StrictMode setup/cleanup must not consume the prepared first frame.
      queueMicrotask(() => {
        if (!root.dataset.motionMode) bootstrap.finish();
      });
    }
    introDone();
  };
}
