# Homepage v2 — editorial commerce / anti-slop specification
Status: V2 HTML/CSS/JS prototype implemented; visual approval and full browser/accessibility testing pending. Supersedes v1 homepage-specific split-hero rule. Preserve the non-transactional demo constraints in AGENTS.md and PROJECT.md.

## Design principles
- Wallpaper is the artwork. Let photos and pattern scale communicate the brand; no dashboard-like cards, generic illustrations, decorative badges, oversized headlines, repeated centered sections, glassmorphism, gratuitous gradients or pill buttons.
- Intentional composition: full-bleed hero, restrained image-led discovery grid, compact color strip, product grid for comparison, asymmetrical editorial/trade story, journal, practical footer. Use different layouts when the content calls for them; do not create novelty at the expense of usability.
- Apply visual/type/color/surface hierarchy, whitespace, optical and grid alignment, visual balance, consistent icon geometry and purposeful density. Group labels and actions by proximity, similarity, common region and continuity; make foreground/background distinct. Closure/common fate only where helpful; never hide meaning behind a visual trick.
- Compact typography, not tiny text: existing typefaces and palette remain provisional; hero 44–52px desktop, 32–40px mobile; section 26–32px; navigation 13–14px; desktop body 14–16px, mobile body/form 16px. Keep legible line height and readable contrast. Keep functional targets about 44px, even for small labels. Use 8px grid with 4px micro increments; 16–24px mobile gutter, 48–64px desktop gutter; section spacing 48–96px adaptively. Square media; subtle borders; no gratuitous shadows. No fabricated offers, prices, ratings or social proof. Original or authorized editorial imagery, distinct crops and true-to-pattern scale; label placeholders as demo where relevant.
- One primary action per scene; apply Hick, Jakob, Fitts, recognition over recall, grouping (Miller as heuristic, not fixed limit), Prägnanz, Von Restorff and Tesler via discoverable navigation, familiar patterns, manageable facets and system-managed complexity. Use Peak-End/Goal-Gradient when future sample/checkout flow warrants, never artificial pressure. Aesthetic usability is not proof of usability. Prompt feedback (Doherty as heuristic), not an artificial timer.

## Hero
- Edge-to-edge full-width, outside content max-width, no enclosing card or inset split box. Approximately 65–75vh (desktop target 560–760px when viewport permits), responsive on short screens; mobile target ~380–520px depending on composition. Keep next section partially apparent on typical desktop if feasible. Use art-directed crops per breakpoint; avoid cutting the wallpaper focal area.
- Maximum 3 distinct curated collection scenes. Each shows one room photograph, small collection label, controlled serif title, one primary CTA and simple pagination/previous/next/pause. No fake promotions. Default slide renders immediately and works without JS. Text positioned over low-detail region with verified contrast; if needed a subtle scrim or mobile text panel, not a heavy effect.
- Automatic advance around 7s, crossfade 650–800ms; optional gentle image scale 1.00–1.02; no fast cuts, aggressive parallax or text jumping. Reserve identical slide dimensions. Stop autoplay on focus/hover/interaction and document hidden; provide explicit pause/resume, keyboard-accessible controls, manual navigation, no unexpected focus transfer. Reduced-motion: static first slide by default and instant manual switching. First image prioritized, subsequent images deferred and prepared before transition. No initial fade blocking the first paint.

## Navigation / search
- Header compact with clear retail and Trade paths (no forced entrance dialog). Desktop mega menu: anchored below header, 200–260ms opacity + 6–8px translation, no bounce; click and keyboard equally supported, Escape/outside close, sensible focus handling, mobile disclosure navigation. Keep page layout stable.
- Search is a header-anchored dropdown expanding downward, not a center-screen dialog. Focus input on open; show useful mock query results and clearly distinguish demo data; close on Escape/outside click; return focus if appropriate. On mobile occupy available width with stable header. Future catalog/search results have real dedicated URLs.
- Read the Guide links to an actual dedicated guide page (future static route/production URL); not a modal. Journal has a dedicated index/article path; contact may use an accessible light dialog for basic info, no data collection in prototype. No dead links disguised as live functionality.

## Motion system
- Hover/focus feedback 120–180ms; menu/drawer 200–260ms; reveal 240–350ms with 10–16px travel and up to 40–60ms stagger (small groups only). Limit motion to opacity/transform, ease-out, no layout shifts. First screen never delayed; IntersectionObserver scroll reveal once for below-fold elements. Content visible by default if JS disabled/fails; do not simulate loading with artificial delays. Reduced-motion removes nonessential animation through CSS and JS. Use feedback to show real selection, favorites, navigation and errors. Optimistic UI acceptable for reversible favorites, not payment/order confirmation. Preserve default/hover/focus-visible/active/disabled/loading states and keyboard operation.

## Page composition
1. Compact announcement only if real, header, accessible trade/search entry.
2. Full-bleed curated collection hero with manual carousel controls.
3. Shop by style: distinct imagery, compact labels, clear paths.
4. Shop by color: labeled swatches, no color-only meaning; use controlled taxonomy.
5. Curated wallpaper designs: consistent comparable product cards, optional favorites; no false commercial claims.
6. Trade editorial section; clear action for designers.
7. Journal and educational content (dedicated guide destination).
8. Full footer with real or clearly pending links, not fake policies.

## Pre-commit acceptance
Verify 1440, 1024, 768, 390 and 360px; no horizontal overflow, cropped text, hover-only dependency or unstable layouts. Verify keyboard navigation, visible focus, readable contrast (WCAG 2.2 AA target), pause/manual carousel, reduced motion, search dropdown, guide route and demo disclosures. Check image sizing and first-screen priority, JS syntax, relative URLs (GitHub Pages), and visual screenshot review if a browser is available. Test CLS with target <=0.1 as a future performance quality goal; do not claim measured performance without measurement. First render uses real content, no fake splash/loading screen. Keep all payment/legal/data-collection functionality off until verified. 

## Implementation notes (2026-12-18)
- V2 includes full-bleed three-scene carousel, responsive header/search/mega navigation, separate editorial guide pages, sample bag drawer, style and color filters, and distinct generated concept imagery for products and editorial sections. The hero auto-advance interval is 7s; manual operation pauses autoplay by design; playback resumes only when explicitly requested and the carousel is not hovered or focused. No user data, payments, or tracking introduced.
- Static validation: JavaScript syntax, HTML local references and unique IDs, noindex, one H1 per page. Browser screenshot and responsive interaction verification remain pending if a working browser is unavailable; no WCAG certification or measured Web Vitals claim.

## V3 revision
Style tiles have equal widths and consistent aspect ratio; both Journal articles align in a two-column equal-width grid. Color discovery now uses square patterned previews with labels; selection opens the dedicated catalog with sticky selectable colors, style and pattern filters. Home hero CTAs, category cards and mega-menu links point to actual navigable pages.


## V4 — approved premium commerce direction (2026-12-18)
- Three original hero environments, English botanical / contemporary coastal / dramatic chinoiserie. Source generation native 1672 × 941, optimized WebP, no artificial upscaling. Imagery illustrates design concepts, not verified manufacturing catalog.
- Rotating vertical announcement strip with previous/next/pause, 6s interval, hover and keyboard focus pause, reduced-motion preference. No fabricated discounts, popularity or inventory.
- Seasonal and coastal editorial campaigns, newsletter early access/exclusive offers, enhanced professional Trade experience, Help Center with FAQs and fixed hybrid support.
- Bottom-left cookie controls: accept/reject/manage; preferences stored in sessionStorage only; no optional trackers. All chat and newsletter submissions are local simulations and not transmitted or persisted. Social destinations and consultation are placeholders pending company confirmation.
- Production dependency: verified actual product imagery, manufacturing calculator/material rules, discounts/prices, trade terms, privacy/legal review, backend support, email consent and confirmed social profiles.
