# The Crest & Co — Project playbook
Status: prototype, 2026-12-18. Not a live shop. The company questionnaire and technical/compliance approvals remain pending.

## Read first
- Read this file and design-system/the-crest-co/MASTER.md before changing UI.
- Reference brief: thecrestandco_Secilen_Referanslar.pdf (28 pages; do not redistribute reference screenshots).
- Reference approaches: Milton & King (editorial collections and trade), Graham & Brown (room/color), Spoonflower (style discovery), Hygge & West (filters), Morris & Co. (heritage storytelling). No cloning or reuse of their assets.
- GitHub is source of truth; only prototype runs on GitHub Pages. Production intended on appropriate host (Vercel or alternative). Relative assets; no secrets. No genuine checkout, real customer data, account collection, analytics, or marketing tags in prototype. Keep preview noindex and clearly identify demo.

## Business and UX
US market; American English, USD, feet/inches default, alternate cm/m. POD wallpaper. Shared catalog with retail and separately approved trade role; no forced role selection. Guest checkout. Trade program may later include pricing, project folders, quotes, samples, technical docs.
Discovery: collection, style, pattern, color, room, mood, material, scale; variants have color/material/dimensions and SKU. Controlled taxonomy, many-to-many links; OR within one facet, AND between facets. Related product score proposed 30 style / 25 pattern / 20 color / 15 collection / 10 mood; validate with real catalog and behavior.
Product: room image, actual pattern detail, colorways, sample, production info, roll/custom panel options, calculator, related designs. Width / usable panel width rounded up; height/trim/pattern match and available roll length independent. Never infer actual specs; obtain production rules including drop match, windows/doors, batch and waste before publishing estimates. Server authoritative quotes/prices. 
Orders: payment, production and shipment states separately; signed idempotent payment webhooks, refund/cancel, tracking, defect/replacement. Admin: products, taxonomy, collections, homepage, orders, trade reviews, customers, journal, promotions, SEO, settings. Roles enforced server-side.
Future: Next.js/TypeScript + server API + PostgreSQL + object storage as candidate architecture; provider selection pending. AI room visualizer postponed; consent, retention, upload security first. 
Conversion: samples, transparent pricing and shipping, no forced signup, no fake reviews/urgency, accurate proof and claims. Track sample-to-purchase, product discovery, search failure, cart/checkout, trade applications only after compliant measurement setup.
SEO: migration mapping from Shopify, preserve URLs/301, canonical, sitemap, product/breadcrumb/article structured data, prevent facet explosion; prototype noindex. Core Web Vitals objectives LCP <=2.5s / INP <=200ms / CLS <=0.1; test field data after launch.

## Compliance gates (not legal advice or guarantee)
Confirm legal entity location, data controller, production country, selling regions, turnover/thresholds, existing systems, materials, origin, tax and customs obligations before production. US/Turkey applicability varies. Obtain legal/tax review.
- Turkey: KVKK notices at collection, lawful basis, separate marketing permission, access/correction/deletion and retention; cross-border transfer mechanism under article 9; assess VERBIS, ETBIS, IYS applicability; consumer distance sales, cancellation/refund and defective product rights. Not all POD is custom exception.
- US: FTC truthful substantiated claims, no fake reviews, delivery promises/consent to delay or refund; CAN-SPAM; state privacy including applicable CCPA/CPRA and GPC, state sales tax thresholds; ADA accessibility; COPPA if directed to children or actual knowledge. Import origin/labeling and relevant product/material requirements.
- Consent: necessary only by default; equal reject/accept/manage, granular optional categories, persist version, revocation, GPC as applicable; no ads/analytics before lawful consent; privacy notices at collection. Prototype has no tracking scripts, so no fake consent banner.
- Policies: privacy, cookie preferences, terms of use/sale, shipping, returns/refunds (standard vs truly personalized vs defects), accessibility, privacy choices, trade agreement; approved wording before production. Price total and terms at order confirmation, no preselected add-ons. No real legal claims in demo.
- Security: hosted payment fields/redirect, no card data in system; PCI duties still apply; MFA admin, auth/authorization, XSS/CSRF/SQLi defenses, rate limits, validated server inputs, signed webhooks, backups and auditing, dependency review. Never expose credentials in Git.
Official reference starting points:
- https://www.kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber
- https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu
- https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/mesafeli-sozlesmeler-hakkinda-bilgilendirme
- https://www.ftc.gov/legal-library/browse/rules/mail-internet-or-telephone-order-merchandise-rule
- https://www.oag.ca.gov/privacy/ccpa
- https://www.ada.gov/resources/web-guidance/
- https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- https://www.pcisecuritystandards.org/
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Next steps
1. Approve homepage direction, receive brand logo/real product assets.
2. Questionnaire: entity/countries, specs, prices, sample, payments, delivery, returns, trade rules, catalog and Shopify migration, analytics, privacy.
3. Actual category/search/product/measurement components then checkout, admin/trade and journal; testing and legal approval before live sale.
