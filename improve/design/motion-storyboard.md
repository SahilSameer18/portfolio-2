# Signature Edition motion storyboards

Current implementation: [Phase 5 core outcomes](../evidence/phase-5/motion-outcomes.md) and [before/after hero player](../evidence/phase-5/review.html). The design cards below are preserved history/specification, not a live completion tracker. Core local checks pass; owner motion review, historical reference comparisons, deferred flagship and later device/performance gates remain open.

Design source: Signature V3 §5–6 and V5 §7; these are design proposals, not measured animation passes. Original hero is unchanged. Actual implementation and owner sign-off remain separate.

[Rendered three-frame cards](layouts/storyboards.html) · [Machine-readable cards](motion-cards.json) · [Five-shot exhibit](layouts/flagship.html)

## M01 — Portrait opening

**Hero · Protected**

Start → midpoint → end: Original start: continuous reference pending → Original midpoint: continuous reference pending → Original settled composition: static baseline available

- **Baseline/reference:** Original Hero.tsx / intro.ts, saved static baseline and Phase 1 sampled references. Continuous original start/midpoint recording remains missing.
- **Trigger:** Existing intro conditions, exactly as source; no creative retiming.
- **Property:** Original portrait mask, translation and scale
- **Timing/range:** Original source timing; HOLD .2s / DUR .95s, complete choreography remains source-owned
- **Ownership:** Original portrait mask, translation and scale. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T01/T09/T10
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Protected source unchanged; continuous comparison blocked.

## M02 — SAHIL/SAMEER reveal

**Hero · Protected**

Start → midpoint → end: Original start: continuous reference pending → Original midpoint: continuous reference pending → Original settled composition: static baseline available

- **Baseline/reference:** Original Hero.tsx / intro.ts, saved static baseline and Phase 1 sampled references. Continuous original start/midpoint recording remains missing.
- **Trigger:** Existing intro conditions, exactly as source; no creative retiming.
- **Property:** Owner-authorized Bodoni Moda name font; existing character timing and baseline relationship
- **Timing/range:** Original name timing: settle + .11s / .38s, .5s, stagger .035s
- **Ownership:** Owner-authorized Bodoni Moda name font; existing character timing and baseline relationship. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T01/T09/T10
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Protected source unchanged; continuous comparison blocked.

## M03 — Theme morph

**Chapter boundaries · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Chapter boundaries composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Coordinated surface/foreground/navigation palette
- **Timing/range:** 250–450ms; discrete safe foreground switch if interpolation is unsafe
- **Ownership:** Coordinated surface/foreground/navigation palette. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T08/T10
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M04 — Floating dock

**Navigation · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Navigation composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Current underline and stable dock
- **Timing/range:** 180–220ms, ease-out; theme/current derived from visible chapter
- **Ownership:** Current underline and stable dock. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T02/T03/T10
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M05 — Link/nav hover

**Links · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Links composition; board frames are design states, not measured animation.
- **Trigger:** Pointer hover/press or keyboard focus/activation; no hover-only information.
- **Property:** Inner arrow +2–4px and underline scaleX
- **Timing/range:** 180–220ms, CSS ease-out
- **Ownership:** Inner arrow +2–4px and underline scaleX. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T02/T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M06 — Magnet

**Contact actions · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Contact actions composition; board frames are design states, not measured animation.
- **Trigger:** Pointer hover/press or keyboard focus/activation; no hover-only information.
- **Property:** Inner visual displacement 4–8px; outer hit area stationary
- **Timing/range:** 380ms settle, bounded 250–450ms
- **Ownership:** Inner visual displacement 4–8px; outer hit area stationary. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M07 — Cursor

**Pointer enhancement · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Pointer enhancement composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Decorative ring follows fine pointer; native cursor remains
- **Timing/range:** Reusable quickTo; no per-event tween allocation
- **Ownership:** Decorative ring follows fine pointer; native cursor remains. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T10/T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M08 — Progress

**Navigation · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Navigation composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Decorative scroll progress scaleX 0→1
- **Timing/range:** Native document progress; immediate when reduced
- **Ownership:** Decorative scroll progress scaleX 0→1. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T02/T03
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M09 — Project zoom

**Selected Work · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Selected Work composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Inner image scale 1→1.025
- **Timing/range:** 250–350ms ease-out; no moving caption or link
- **Ownership:** Inner image scale 1→1.025. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T15/T35
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M10 — Image wipe

**Work / About · Build selectively**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Work / About composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Reserved inner image clip inset 0 0 100%→0
- **Timing/range:** 650–900ms power3.out, once
- **Ownership:** Reserved inner image clip inset 0 0 100%→0. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T15/T34/T35
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M11 — Heading reveal

**Chapter headings · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Chapter headings composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Masked line yPercent 100→0, single semantic heading
- **Timing/range:** 550–700ms, 45–70ms stagger, no clipped descenders
- **Ownership:** Masked line yPercent 100→0, single semantic heading. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T09/T10/T34
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M12 — Copy reveal

**Reading groups · Build selectively**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Reading groups composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Related inner copy y 8–16px→0
- **Timing/range:** 400–500ms power2.out, max four related items
- **Ownership:** Related inner copy y 8–16px→0. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T09/T34
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M13 — Skills

**Expertise · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Expertise composition; board frames are design states, not measured animation.
- **Trigger:** Explicit pointer, Enter or Space on the named node.
- **Property:** Selected capability/node underline and outline
- **Timing/range:** 180–300ms; semantic selection immediate
- **Ownership:** Selected capability/node underline and outline. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T10/T38
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M14 — Education

**Education · Build quietly**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Education composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Finite row rule scaleX 0→1
- **Timing/range:** 400–500ms once; no fake click affordance
- **Ownership:** Finite row rule scaleX 0→1. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T09/T10
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M15 — Closing

**Contact · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Contact composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Two closing line masks; visual scale 1.015→1
- **Timing/range:** 900–1400ms composition; email/CTA usable immediately
- **Ownership:** Two closing line masks; visual scale 1.015→1. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T07/T09/T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M16 — Status pulse

**Availability · Reject**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Availability composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Accurate static availability replaces perpetual pulse
- **Timing/range:** No continuous status animation
- **Ownership:** Accurate static availability replaces perpetual pulse. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T10
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M17 — Experience line

**Experience · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Experience composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Copper rail scaleY 0→1; two finite row entries
- **Timing/range:** 500–750ms line; 400–600ms groups; one owner
- **Ownership:** Copper rail scaleY 0→1; two finite row entries. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T10/T36
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M18 — Architecture flow

**Expertise · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Expertise composition; board frames are design states, not measured animation.
- **Trigger:** Explicit pointer, Enter or Space on the named node.
- **Property:** Intentional node/edge highlight and visible explanation
- **Timing/range:** 180–300ms; activated by click, Enter or Space
- **Ownership:** Intentional node/edge highlight and visible explanation. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T10/T38
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M19 — Case transition

**Case navigation · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Case navigation composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Optional route continuity with native link fallback
- **Timing/range:** 250–400ms; never wait before navigation
- **Ownership:** Optional route continuity with native link fallback. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T03/T39
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M20 — Copy/back to top

**Contact · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Contact composition; board frames are design states, not measured animation.
- **Trigger:** Pointer hover/press or keyboard focus/activation; no hover-only information.
- **Property:** Immediate copy/back-to-top semantics and status
- **Timing/range:** 150–220ms optional feedback; reset timer on repeat
- **Ownership:** Immediate copy/back-to-top semantics and status. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T07/T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M21 — 3D flagship

**PrepStack · Conditional pilot**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual PrepStack composition; board frames are design states, not measured animation.
- **Trigger:** One eligible stage progressing with natural scroll; optional renderer waits until near viewport.
- **Property:** Lazy screenshot planes/camera, poster first
- **Timing/range:** 200–300ms ready crossfade; pointer cap 3–5°
- **Ownership:** Lazy screenshot planes/camera, poster first. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Poster and normal-flow text/stills; no pin, tilt, magnet or compulsory 3D.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Static poster and evidence-qualified content first; GSAP/ScrollTrigger later; optional lazy Three/R3F/Drei only after explicit pilot gate.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T25–T30
- **Budget:** One pin/one Canvas maximum, DPR≤1.5, ≤30 draws/≤50k triangles, optional compressed JS/assets each≤500KB; trace before acceptance.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M22 — 3D expertise

**Expertise · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Expertise composition; board frames are design states, not measured animation.
- **Trigger:** Explicit pointer, Enter or Space on the named node.
- **Property:** Optional 3D only if clearer than the semantic 2D flow
- **Timing/range:** No launch requirement; explicit opt-in after independent gate
- **Ownership:** Optional 3D only if clearer than the semantic 2D flow. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T25–T30/T38
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M23 — Contact atmospheric 3D

**Contact · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Contact composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Optional atmosphere outside the contact reading layer
- **Timing/range:** Prefer static/CSS; no CTA interference
- **Ownership:** Optional atmosphere outside the contact reading layer. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T25–T30
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M24 — Hero exit depth

**Hero exit · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Hero exit composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Decorative photo y −12..−20px, scale ≤1.015
- **Timing/range:** Only after original settles, first 25–35% exit; scrub ~.3s
- **Ownership:** Decorative photo y −12..−20px, scale ≤1.015. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T31/T35
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M25 — Press/fill/arrow

**Actions · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Actions composition; board frames are design states, not measured animation.
- **Trigger:** Pointer hover/press or keyboard focus/activation; no hover-only information.
- **Property:** Inner arrow/fill, fixed hit area and immediate focus
- **Timing/range:** 100ms press; 180–220ms arrow; 250–300ms fill
- **Ownership:** Inner arrow/fill, fixed hit area and immediate focus. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M26 — Curtain/SVG

**Selected media · Build selectively**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Selected media composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** One reserved media mask; not another simultaneous wipe
- **Timing/range:** 650–900ms finite; no interactive text clipping
- **Ownership:** One reserved media mask; not another simultaneous wipe. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T34/T35
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M27 — Layered parallax

**Media depth · Conditional**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Media depth composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Inner decorative media ±12–24px
- **Timing/range:** Eligible fine desktop only, direct viewport progress
- **Ownership:** Inner decorative media ±12–24px. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T35
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M28 — Media tilt

**Product media · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Product media composition; board frames are design states, not measured animation.
- **Trigger:** One eligible stage progressing with natural scroll; optional renderer waits until near viewport.
- **Property:** Inner plane ≤3°; link bounds stationary
- **Timing/range:** 250–350ms settle; remove if image fidelity suffers
- **Ownership:** Inner plane ≤3°; link bounds stationary. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Poster and normal-flow text/stills; no pin, tilt, magnet or compulsory 3D.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Static poster and evidence-qualified content first; GSAP/ScrollTrigger later; optional lazy Three/R3F/Drei only after explicit pilot gate.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T35/T37
- **Budget:** One pin/one Canvas maximum, DPR≤1.5, ≤30 draws/≤50k triangles, optional compressed JS/assets each≤500KB; trace before acceptance.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M29 — Bounded pin scrub

**PrepStack · Build later**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual PrepStack composition; board frames are design states, not measured animation.
- **Trigger:** One eligible stage progressing with natural scroll; optional renderer waits until near viewport.
- **Property:** Exactly one reversible desktop stage pin
- **Timing/range:** 0.8–1.2 viewport heights; scrub .3s; no snapping
- **Ownership:** Exactly one reversible desktop stage pin. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Poster and normal-flow text/stills; no pin, tilt, magnet or compulsory 3D.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Static poster and evidence-qualified content first; GSAP/ScrollTrigger later; optional lazy Three/R3F/Drei only after explicit pilot gate.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T31–T33
- **Budget:** One pin/one Canvas maximum, DPR≤1.5, ≤30 draws/≤50k triangles, optional compressed JS/assets each≤500KB; trace before acceptance.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M30 — Verified screenshot sequence

**PrepStack · Evidence-gated**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual PrepStack composition; board frames are design states, not measured animation.
- **Trigger:** One eligible stage progressing with natural scroll; optional renderer waits until near viewport.
- **Property:** Five narrative shots sharing normalized progress
- **Timing/range:** 0 / 15 / 40 / 65 / 85 / 100%; authenticated media pending
- **Ownership:** Five narrative shots sharing normalized progress. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Poster and normal-flow text/stills; no pin, tilt, magnet or compulsory 3D.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Static poster and evidence-qualified content first; GSAP/ScrollTrigger later; optional lazy Three/R3F/Drei only after explicit pilot gate.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T33/T40
- **Budget:** One pin/one Canvas maximum, DPR≤1.5, ≤30 draws/≤50k triangles, optional compressed JS/assets each≤500KB; trace before acceptance.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M31 — Experience sticky

**Experience · Build when fit**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Experience composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Native sticky role, scrolling contribution rows
- **Timing/range:** Only when whole role and focus fit viewport; no GSAP pin
- **Ownership:** Native sticky role, scrolling contribution rows. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T36
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M32 — Disclosure

**Experience · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Experience composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Native disclosure state, optional measured inner height
- **Timing/range:** State immediate; optional 200–300ms, cancel/finish on rapid toggle
- **Ownership:** Native disclosure state, optional measured inner height. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T36/T37
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M33 — SVG path

**Expertise · Build**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Expertise composition; board frames are design states, not measured animation.
- **Trigger:** Explicit pointer, Enter or Space on the named node.
- **Property:** Selected real flow edge pathLength 0→1
- **Timing/range:** 500–750ms finite; text and active state immediate
- **Ownership:** Selected real flow edge pathLength 0→1. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T38
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M34 — Layout/shared element

**Case continuity · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Case continuity composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Supported shared element or Flip, native route remains
- **Timing/range:** 250–400ms; no wait, no history/focus loss
- **Ownership:** Supported shared element or Flip, native route remains. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T39
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.

## M35 — Velocity shader

**Decorative experiment · Conditional off**

Start → midpoint → end: Start: readable static baseline; decorative enhancement may initialize → Midpoint: bounded inner-layer change; text/actions readable → End: settled, stable reading surface

- **Baseline/reference:** Signature V3 §5.1; actual Decorative experiment composition; board frames are design states, not measured animation.
- **Trigger:** Chapter enters around top 85% viewport; deep links, focus and fast scroll settle immediately.
- **Property:** Velocity accent on decoration only, never product/text
- **Timing/range:** Off by default; strict GPU and readability gate
- **Ownership:** Velocity accent on decoration only, never product/text. Section-scoped owner; layout, mask and inner transform are separate. Never animate a focused outer control.
- **Input/focus:** Native wheel/touch/keyboard/anchor always usable. Focus finishes a pending reveal. Reverse scroll resolves the same progress; rapid interaction cancels/replaces owned work. Escape closes menus and settles intro through its protected path.
- **Desktop:** Full enhancement only if viewport, height, fine pointer, hover and motion preference allow; fit/zoom can force static mode.
- **Touch:** Native reading order; disable pointer depth/cursor/magnet; state feedback remains immediate.
- **Reduced motion:** Immediate fully readable settled state; no pin, parallax, character travel or smooth-scroll dependency. Runtime preference changes revert enhancement.
- **Static/failure:** SSR text/actions and authentic poster remain. Loading/unsupported/context-loss returns to the same reserved static frame; no empty screen or blocked route.
- **Semantics:** One semantic heading/name, native controls and visible focus; selected state includes text/underline. No scroll announcements, hidden focus, drag-only action or color-only meaning.
- **Dependencies:** Existing CSS/native semantics; GSAP only for later choreographed enhancement; no extra motion library.
- **Cleanup:** Revert section-owned GSAP context/matchMedia, triggers and inline transforms; remove own RAF/listeners/observers/timers. Never kill global triggers. Restore poster and release optional renderer resources.
- **Tests:** T35/T40
- **Budget:** Transform/opacity preferred; no layout measurement per pointer event. 16.7ms frame aspiration; no offscreen loop. Actual trace not run.
- **Approval:** Design proposal ready for owner review; animation implementation/performance not verified.
