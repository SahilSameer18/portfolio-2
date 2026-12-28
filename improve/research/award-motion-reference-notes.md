# Award-motion reference notes

Research scope: seven references for V5's backend-focused, six-chapter ivory/charcoal/copper portfolio. Recommendations below are proposals, not accepted design changes. Preserve the approved portrait/name opening. No application changes, dependencies or third-party assets are proposed by this note.

## Evidence standard

Primary pages were retrieved through the web tool. **No live animation, frame rate, phone behavior, reduced-motion handling or accessibility was independently observed.** A rendered-text response establishes content availability, not complete no-JS usability. Technical descriptions below are attributed to their makers; transfer/cost statements are engineering judgments. Awards are included only where an official Awwwards page was readable. Versions matter: Bruno's 2019 award does not establish an award for his current site; the Lusion interview describes an earlier site, not a verified breakdown of today's version.

## Seven references

### 1. Lusion — continuity and demonstrable craft

In a [founder interview](https://www.commarts.com/webpicks/lusion), Edan Kwan describes custom Houdini assets, reducing bytes, and connecting smaller visuals with masks and overlapping objects. The earlier site used a long one-page journey and scroll-jacking. The [current studio site](https://lusion.co/) describes its combination of design, motion, 3D and development; its current motion was not tested.

**Transfer:** let one product frame, copper rule or diagram element bridge adjacent Work shots; movement should demonstrate a real product idea. A shared visual anchor makes scenes feel connected without six unrelated reveals. **Cost:** custom art and transition coordination require significant production and testing. Do not adopt its historical scroll-jacking: V5 explicitly preserves native navigation. Root's subsequent retrieval verified the [official Lusion v3 award record](https://www.awwwards.com/sites/lusion-v3): Site of the Day, October 2, 2023, 8.25. This record and the older founder interview concern distinct versions; no annual award is inferred.

### 2. Active Theory — make 3D earn its place

The studio's own [Craft Matters article](https://www.linkedin.com/pulse/craft-matters-active-theory-webgl-utility-future-digital-2qlnc) argues for intentional WebGL, meaningful response, silhouettes and atmospheric lighting over unnecessary detail. It explicitly recommends a render or video when it communicates better. Its [homepage](https://activetheory.net/) returned only a JavaScript requirement to the text reader; this is not a browser accessibility audit.

**Transfer:** a bounded Selected Work scene can reveal the relation between interface, request and backend result. Use copper lighting and restrained geometry only if interaction clarifies that relation. **Cost:** scene assets, context loss, power use and fallback maintenance. A static diagram may explain the same system more effectively. No award or current homepage motion is asserted.

### 3. Bruno Simon — personal signature backed by inspectable engineering

The [current portfolio's own technical notes](https://www.bruno-simon.com/) identify Three.js, Rapier and Howler, and link source/devlogs. The [public repository](https://github.com/brunosimon/folio-2025) documents an ordered game loop and texture compression. A separate [HTML portfolio](https://bruno-simon.com/html/) exposes credentials and projects. Official Awwwards confirms the **2019 portfolio's Site of the Day, November 11, 2019, 8.04**, and Developer Award 8.17 on its [award record](https://www.awwwards.com/sites/bruno-simon-portfolio).

**Transfer:** retain Sahil's existing recognizable opening; make the engineering proof equally distinctive and inspectable. Optional experiments belong in an independently navigable lab. **Cost:** a whole navigable world is a large parallel product and imposes discovery friction. A backend applicant's résumé and project evidence must remain immediately reachable.

### 4. Dennis Snellenberg — portfolio hierarchy and precise interaction

The [portfolio](https://dennissnellenberg.com/) exposes identity, selected work and contact in a clear sequence. His [about page](https://dennissnellenberg.com/about) explicitly describes a focus on micro-animation, transitions and interaction. [Osmo](https://www.osmo.supply/), co-created by Dennis and Ilja van Eck, publicly names techniques including block text reveals, shutter scroll transitions and step-by-step timelines; implementation access was not inspected.

**Transfer:** spend polish on project entry, chapter headings and contact arrival. Give type a strong resting composition and one clear reveal hierarchy. **Cost:** novelty cursors, repeated masking and long introductory transitions can obscure content. No precise easing, duration, package requirement or Awwwards award is claimed from these pages.

### 5. Immersive Garden — luxury through story-specific art direction

The studio's [own portfolio](https://immersive-g.com/) presents Louis Vuitton VIA, Cartier, Dioriviera and David Whyte with distinct narrative descriptions. This verifies the project framing; it does not verify their live transitions, production techniques or runtime quality.

**Transfer:** assign each chapter a narrative job: Work demonstrates, Experience contextualizes, Expertise explains, About humanizes, Contact resolves. Luxury comes from deliberate scale, image selection and quiet intervals as much as motion. **Cost:** bespoke scenes need genuine assets and a strong editorial story; luxury-client imagery is not reusable portfolio material. No award is asserted.

### 6. Igloo Inc / abeto + Bureaux — an ambitious ceiling, with limits

The [official Awwwards record](https://www.awwwards.com/sites/igloo-inc) confirms **Site of the Day, July 23, 2024, 7.92**, credits abeto/Bureaux, and classifies animation, infinite scroll, transitions and 3D. The [live URL](https://www.igloo.inc/) yielded no readable text. The purported [production case study](https://www.awwwards.com/igloo-inc-case-study.html) could not be retrieved; its shader, asset-size and performance claims are therefore not adopted here. No annual award is asserted.

**Transfer:** use as a candidate for later recorded analysis of a coherent spatial journey. **Cost:** an immersive visual shell alone cannot carry engineering proof. Its suitability remains less established than the first three references until actual motion and fallback evidence is captured.

### 7. Instrument — product clarity with expressive presentation

Instrument's [first-party ŌURA case study](https://www.instrument.com/work/oura-app) describes progressive disclosure, semantic color and three levels of visualization: overview, focused detail and deeper exploration. It credits motion design but does not document exact animation mechanics. These are maker-reported design choices, not independently measured outcomes.

**Transfer:** let project cards establish the outcome, one bounded workflow reveal explain behavior, and the case route expose architecture/evidence. Carry the same typography and copper semantics across all levels. **Cost:** disclosure can hide essential information; the summary must already communicate role and scope. This is the strongest product/UI counterweight to the WebGL references. No award or engagement metric is adopted here.

## Recommended synthesis

Strongest sources: **Lusion for continuity, Active Theory for purposeful 3D, Bruno for signature plus engineering transparency**. Dennis is the more economical portfolio-interaction reference. Preserve the hero; build one evidence-backed Work sequence; let native scroll connect calm editorial chapters; reserve the closing typographic payoff for contact. Dramatic type, long pins, shaders and camera moves are possible tools, not six independent requirements. Qualify any proposed effect against V5's existing asset, fallback, native-input and device-performance gates before implementation.
