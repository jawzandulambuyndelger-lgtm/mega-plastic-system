# Final quality check — 2 December 2026

## Latest Projects revision

Projects now displays only the supplied poster at full available width, up to 1440px, with its original square proportions. The visible page title, introduction, filters, project cards, reference gallery and former project detail routes have been removed. The sitemap omits all 20 former localized project detail URLs. A localized screen-reader heading and alternative text preserve navigation semantics without adding visible content. The original source records and assets remain local and are no longer published as project pages.

## Current homepage and About layout

The homepage now contains the hero and five-brand strip. Its six advantages and climate statement have moved to About. Products and Projects links remain in the hero, with Projects using the outline style. All six main pages remain available through the navigation.

About now contains an image-backed introduction, the establishment/history overview and the six advantages. The user-supplied entrance image is used behind the heading with a dark overlay. The former mission/vision/values section, manufacturing/process section and brand-group section have been removed entirely from About. The blue closing contact banner has been removed from all pages, together with its component, translations and CSS. Detailed production content remains on Technology, including the revised process sequence. Mongolian profile terminology remains “профиль” / “профилийн”.

All navigation bars now share the footer's exact navy colour, including the homepage, scrolled state and mobile menu. The approved white/cyan company logo is used on every header. The footer's industrial-door category and Sonsgolon Road address remain consistent across the site. Brand artwork provenance and the new About image are recorded in `ASSETS.md` and the asset manifests.

The contact page retains one company address map beside the contact details. The former project inquiry form, submission API, email-service code and related configuration remain removed. Phone, email and social links remain available; no email service configuration is required.

The homepage brand strip displays five official logos: REHAU, ALURON, ALUTECH, GRAF Synergy and FOM Group. Captions distinguish system brands from equipment manufacturers. Equal-width slots form one row with a continuous CSS loop. Hover or keyboard focus pauses the animation, and off-screen animation is suspended. Reduced-motion mode disables the animation and permits horizontal scrolling on smaller screens. The repeated group is hidden from assistive technologies. The visible pause button remains removed at the user's request.

## Automated results

| Check | Result |
| --- | --- |
| `npm run lint` | Passed, no warnings or errors |
| `npm run typecheck` | Passed |
| `npm test` | 5 content tests passed |
| `npm run build` | Passed, Next.js 16.4.6 production build |
| `npm run test:e2e` | 27 passed, 3 intentional device-specific skips |
| Full Projects poster audit | 8 page/language/viewport combinations passed; 20 former project detail URLs return 404 |
| Homepage/About layout audit | 16 page/language/viewport combinations passed |
| Earlier brand strip audit | 16 language/viewport/motion combinations passed |
| Earlier content revision audit | 32 page/language/viewport combinations passed |

The browser suite checks all 48 localized page URLs: 12 main-page URLs and 36 product detail URLs. The detail-route crawl runs once on desktop; its tablet/mobile duplicates are skipped. The desktop skips the mobile-menu test. All applicable interaction checks run on desktop, tablet and mobile.

## Browser checks

- Desktop: 1440 × 1000; tablet: 834 × 1112; mobile: 390 × 844; additional narrow checks at 320 × 720.
- Mongolian default redirect, English/Mongolian document language, headings, metadata and canonical URLs.
- Six main pages and 18 product details in both languages; Projects contains only the supplied poster.
- Current-page language switching, catalogue filters and browser back navigation.
- Product category filters, detail links and browser back navigation.
- All six independent door images load and retain `object-fit: contain`.
- Mobile menu, keyboard Escape, focus return, link navigation and scroll restoration after viewport changes.
- The Projects poster loads at full width without cropping; former project pages return HTTP 404 and are absent from the sitemap.
- Homepage has no advantages block; About displays the supplied description and all six advantages in both languages.
- Outline Projects link opens the poster page; brand artwork loads without cropping.
- About retains the founding-year overview and uses the new supplied entrance photo behind its hero text.
- About's mission/vision/values, manufacturing/process and brand-group sections are absent.
- The blue closing contact banner is absent on all main and detail pages.
- Header and footer colours match exactly, with the light company logo and readable mobile navigation.
- Corrected footer category and Sonsgolon Road address appear on every audited page.
- Five official brand logos load in equal-width slots on one row; no pause button remains in either language.
- Continuous animation changes position, pauses on hover/focus and remains still while focused.
- Loop boundary positions match within 1px; reduced motion removes animation and hides the repeated group.
- Contact page has one localized map and no form or input fields; phone, email and social links remain valid.
- Scroll reveals, desktop product hover, reduced motion and responsive layouts have no horizontal overflow in tested viewports.
- Unknown pages and invalid product/project slugs return HTTP 404 with the correct language.
- Removed inquiry endpoint returns HTTP 404.

The latest Projects audit checks both languages at 1440, 834, 390 and 320px: eight combinations. It verifies that the page contains one full-width, uncropped square image and no former visible text, cards, filters or gallery. All 20 former localized project detail URLs return 404, and the sitemap contains 48 active localized URLs. No horizontal overflow or page JavaScript errors were detected. Previous Home/About and brand audits remain available. The address map uses the supplied address search; a precise pin still needs company confirmation.

Company asset paths, all six separate door posters, translation parity, retained source records and company details are covered by the content tests.

## Visual review

The homepage retains the latest supplied glass-building image and transparent company logo. The brand row now uses official REHAU, ALURON, ALUTECH and GRAF Synergy SVG artwork, plus the original FOM Group PNG. All artwork retains its proportions with `object-fit: contain`. GRAF's white wordmark appears on a navy surface for contrast, while FOM's green artwork remains unchanged. Quote actions and the former hero capability row remain removed. Supporting text has been enlarged throughout the site, with a 14px minimum for interface text. Product image proportions are preserved and missing photographs use labelled placeholders.

Desktop and mobile captures of the revised homepage and About page were inspected. The homepage ends with the brand strip, followed by suitable spacing before the footer. About's supplied entrance visual remains visible behind readable hero text; its history and six advantages appear below. The dark mobile menu was also inspected. The contact page retains one map without the former form. Local Playwright captures were used for this visual review.

Desktop and mobile views of the poster-only Projects page were inspected. The original artwork is displayed at full available width up to 1440px, without an extra visible heading, introduction, frame, crop or catalogue beneath it. The shared header and footer remain available.

Local screenshots and diagnostic JSON are in the ignored `artifacts/` directory. The latest results are `projects-full-poster-audit.json`, `projects-full-poster-1440.png` and `projects-full-poster-390.png`. Previous layout, brand, content and contact map captures remain available. The Playwright HTML report is in `playwright-report/`.

## Remaining launch configuration and supplied content

- Set `NEXT_PUBLIC_SITE_URL` to the final deployment origin and configure hosting/DNS before publishing.
- Add the confirmed product/FOM equipment images listed in `ASSETS.md`. Until then their explicit placeholders remain.
- Confirm any technical specifications, the company map pin and editorial copy before publication.

No website deployment, external publication or real email send is included in these test results. Brand relationship wording is supplied by the company; logo provenance does not independently verify it.
