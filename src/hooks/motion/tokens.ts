export type MotionMode = 'full' | 'touch' | 'reduced';
export const motion = {
  desktop: '(hover: hover) and (pointer: fine) and (min-width: 900px) and (min-height: 520px)',
  reduced: '(prefers-reduced-motion: reduce)',
  heading: 0.65, stagger: 0.06, content: 0.45, image: 0.8, closing: 1.1,
  depthScrub: 0.3, tilt: 0.3,
} as const;
