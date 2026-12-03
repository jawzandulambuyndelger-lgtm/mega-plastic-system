# MEGAPLASTIC SYSTEMS

A responsive corporate website built with Next.js App Router, React, TypeScript and CSS. Mongolian is the default (`/` redirects to `/mn`); English uses `/en`. One structured content model supplies both languages.

## Run locally

Requires Node.js 22.18+ and npm.

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. Production:

```powershell
npm run build
npm start
```

No database, authentication or external font request is required. There is no news section or admin dashboard.

## Pages and features

- Home, About us, Projects, Products, Technology, Contact.
- 18 product details in each language, plus the six main pages: **48 localized page URLs**.
- Shareable product catalogue filters with language/query preservation.
- Language switching preserves the route and category query.
- Responsive sticky navigation, mobile menu with focus handling, skip link and clear focus states.
- CSS entrance/hover/page animations and Intersection Observer scroll reveals, with reduced-motion support.
- Local fonts, Next.js image optimisation, localized metadata, canonical/hreflang links, structured organization data, sitemap and robots.txt.
- Direct phone, email and social links, with an interactive company address map.

## Contact and location

The contact page places the company address map beside the phone numbers, email, address and social links. The map uses the supplied address as a Google Maps search and includes a direct directions link. It replaces the former project inquiry form. The form component, submission API, email-service integration and related configuration have been removed.

Set `NEXT_PUBLIC_SITE_URL` in the hosting environment before building to configure canonical and language URLs. `.env.example` documents this value.

## Content and assets

- `src/lib/content.ts`: company facts, contacts, product/project data, features and process.
- `src/lib/i18n.ts`: interface and page translations, with matching dictionary keys.
- `src/lib/brands.ts`: the five official profile/system and equipment logo records.
- `src/components/`: reusable header, footer, product cards, product catalogue, contact map and reveal component.
- `src/app/(site)/[locale]/`: the shared bilingual page templates.
- `ASSETS.md`: asset inventory, provenance, outstanding photos and content approvals.

The original project records and supplied assets are retained locally but are no longer published as a catalogue or detail pages. Six door posters are separate, contained assets. Equipment and system brands are distinguished. The original logo is preserved.

The homepage uses the latest supplied glass-building visual as a full-width background, without identifying it as a completed company project. The original logo artwork now has transparent blue and approved white/cyan variants, following the supplied logo reference. The systems panel displays actual REHAU, ALURON and ALUTECH SVG artwork with sources documented in `ASSETS.md`. Quote actions and the four-item hero capability row have been removed at the user's request. Supporting copy, captions and navigation have been enlarged throughout the site, with a 14px minimum for interface text and responsive layouts for longer labels.

The homepage focuses on the hero image and five brand logos, with links to Products and Projects. The six advantages and climate statement have moved to About. About now contains the supplied entrance-image hero, the establishment/history overview and the six advantages. Its former mission/vision/values, manufacturing/process and brand-group sections have been removed. Detailed production content remains on Technology. The blue closing contact banner, its component, copy and styling have been removed throughout the site.

All navigation bars use the same dark navy colour as the footer, including scrolled and mobile states, with the approved white/cyan logo. The About hero uses the latest supplied glass-entrance image behind the existing heading, with a dark overlay for readable text. This visual is not labelled as a completed company project. The brand heading, editorial copy, process sequence and address use company-supplied wording in both languages.

Projects displays only the latest supplied poster at full available width, up to its original 1440px width. Its original logo, text, contact strip and square proportions remain visible without cropping. The poster has localized alternative text and a screen-reader heading. The former visible title, introduction, category filters, project cards, reference gallery and project detail routes have been removed. The sitemap omits those detail URLs.

The brand strip adds official GRAF Synergy and FOM Group artwork alongside REHAU, ALURON and ALUTECH. Equal-width slots keep all logos in one row. A CSS transform creates a continuous 36-second loop, with hover/focus pausing. The pause button has been removed at the user's request. The animation pauses off screen. Reduced-motion mode presents a static row with horizontal scrolling on smaller screens. The repeated group is hidden from assistive technologies, and captions distinguish systems from equipment. No animation dependency is required.

To connect a CMS later, replace the content module's typed exports with an adapter returning the same bilingual records. There is no fake administration interface.

## Verification

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

The Node tests cover structured source content, image assets, all six independent door posters, translation parity and company details. Playwright checks all product detail routes, the poster-only Projects page, removed project URLs, desktop/tablet/mobile layouts, product filters, language switching, mobile menu, the contact map and reduced motion.

The map uses the supplied address as a Google Maps search and requires internet access. A precise company pin still needs confirmation. Facebook/Instagram links open the supplied company URLs. No opening hours, coordinates, project dates or performance specifications are fabricated.
