# Design system — Contemporary Heritage
Source: approved discussion + UI/UX Pro Max accessibility/interaction rules. The skill's automated recommendation was Liquid Glass; rejected as off-brief. Product imagery rather than glass or dashboard UI is the focus.
- Colors: ivory #FCFAF6, linen #F3EFE7, charcoal #252D28, muted sage #4E5C51, forest #344B40, brass #76664D, decorative stone #D6D0C4, error #8C5147. Contrast ivory: charcoal 13.57, sage 6.77, forest 9.05, brass 5.33, terracotta 5.95; white/forest 9.43. Stone decorative only; meaningful borders >=3:1. 
- Typography intended Cormorant Garamond / Inter (OFL 1.1); use local fonts with license notices; system fallback if absent. Compact hierarchy 40–48 hero, 26–30 sections, 15–17 card, 14–15 desktop body, 16 mobile body/form; nav 12–14; 12–13 secondary. Do not sacrifice readability. 
- 12-column desktop / 8 tablet / 4 mobile; max 1440; 48–64 desktop margin, 20 mobile; 4/8/12/16/24/32/48/64 spacing. Square media; radius 0–2 controls; circular swatches. Minimal shadows; 150–250ms transitions and reduced-motion support. 
- One focal CTA per scene, editorial photography, real room context, no fake badges, testimonials or loud clutter. Consistent icon set; Lucide ISC/MIT candidate, include license if used. Prototype uses original inline simple line icons.
- Mobile no hover dependency, hit areas 44px target, keyboard visible focus, semantic landmarks, meaningful alt, dialogs Escape and focus return, WCAG 2.2 AA target; not a certified audit. No zoom disable. 
- Images local optimized WebP/AVIF with dimensions and lazy loading after first screen. No arbitrary third-party calls; reserve layout space. Use actual artwork only with permission; demo imagery not actual SKUs.
- Page hierarchy: compact header/mega menu, full-bleed editorial collection hero with restrained optional carousel, style discovery, color, curated examples, professional section, journal and full footer. Demo links must either work or explicitly explain that feature is pending.

## v2 design guardrails
Use the project-specific [homepage specification](pages/homepage.md) for hero geometry, navigation, search, motion, composition and acceptance tests. Apply the UI, UX, Gestalt, interaction and usability principles selectively by task; hierarchy and accessibility outrank decorative novelty. Avoid repeated boxed layouts, oversized slogans, gratuitous visual effects, fabricated commercial claims and unlicensed imagery. Distinguish compact typography from inadequate readability. Motion must convey feedback or support content discovery, with reduced-motion alternatives and stable layout.

## V3 client preview direction
Equal-width style grid and equal-height/equal-aligned Journal imagery override earlier asymmetrical layout. Color categories use locally cropped concept pattern artwork and labeled mini shade cubes in the mega menu. Use a dedicated catalog with sticky filters, real product routes, an illustrative calculator and session-only non-personal demo selection. All commercial facts remain pending; no actual sales or payment.


## V4 — approved premium commerce direction (2026-12-18)
- Three original hero environments, English botanical / contemporary coastal / dramatic chinoiserie. Source generation native 1672 × 941, optimized WebP, no artificial upscaling. Imagery illustrates design concepts, not verified manufacturing catalog.
- Rotating vertical announcement strip with previous/next/pause, 6s interval, hover and keyboard focus pause, reduced-motion preference. No fabricated discounts, popularity or inventory.
- Seasonal and coastal editorial campaigns, newsletter early access/exclusive offers, enhanced professional Trade experience, Help Center with FAQs and fixed hybrid support.
- Bottom-left cookie controls: accept/reject/manage; preferences stored in sessionStorage only; no optional trackers. All chat and newsletter submissions are local simulations and not transmitted or persisted. Social destinations and consultation are placeholders pending company confirmation.
- Production dependency: verified actual product imagery, manufacturing calculator/material rules, discounts/prices, trade terms, privacy/legal review, backend support, email consent and confirmed social profiles.
