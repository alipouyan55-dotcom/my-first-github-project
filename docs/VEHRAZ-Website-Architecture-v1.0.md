# VEHRAZ Website Architecture v1.0
**Status:** Architecture baseline for review and implementation  
**Target branch:** `vehraz-site-final-clean`  
**Production protection:** Do not modify `main` until the preview has been reviewed and explicitly approved.

## 1. Product and brand role

The VEHRAZ website is both the studio's primary digital home and its first public case study. It must demonstrate the quality of work it sells: thoughtful brand systems, bilingual experience design, responsive web development, useful AI experiences, media craft, and reliable automation.

**Positioning draft:** VEHRAZ is a creative technology studio that combines design, web development, artificial intelligence, media production, and workflow automation to build useful digital experiences for businesses and creators.

The website should communicate capability through its own execution, not through unsupported claims or a long list of fashionable terms.

## 2. Brand and experience principles

- Dark, precise, editorial technology aesthetic; confident rather than visually noisy.
- Preserve the existing VEHRAZ emerald / silver / charcoal identity as the starting point; review the existing mark and 3D emblem before replacing assets.
- Architectural visual language inspired by the V/column motif: structure, clarity, craft, and forward motion. No wings.
- Strong typography, generous spacing, clear hierarchy, restrained glass surfaces, subtle light and depth.
- Motion should explain hierarchy or interaction, never obstruct reading.
- Accessibility, speed, responsive behavior, and bilingual correctness are design requirements, not later polish.
- No fake client logos, invented case studies, fabricated metrics, or claims that a prototype is a production AI service.

## 3. Five service pillars

### VEHRAZ AI
Practical AI solutions, assistants and chatbots, AI-enabled tools, AI content workflows, AI consulting and implementation, custom lightweight applications, and training.

### VEHRAZ Web
Corporate, personal, and e-commerce websites; landing pages; UI/UX; web applications and platforms; responsive implementation; SEO foundations; performance and accessibility optimization; maintenance; APIs and integrations.

### VEHRAZ Media
Corporate films, product and promotional videos, educational and social content, scripting, storyboards, editing, motion graphics, AI-assisted visuals, and audio/voice production.

### VEHRAZ Automation
Workflow design and automation, secure service integrations, content operations, forms and CRM connections, notifications, reporting, and carefully scoped integration bridges.

### VEHRAZ Creative Studio
Brand identity, logo systems, digital and advertising design, social templates, presentations, catalogs, brochures, UI assets, and mockups.

Each service page must explain: who it helps, the problem addressed, deliverables, process, what the client needs to provide, and a clear project-start action. Do not promise fixed prices or timelines before scope discovery.

## 4. Information architecture and sitemap

### Primary navigation
- Home
- Services
- Work
- About
- Insights
- Contact / Start a project
- Language switch (FA / EN)

A compact utility link to Tools may appear in the navigation only when at least one tool is genuinely useful and clearly labeled by its operating status.

### Core pages
1. **Home** — positioning, signature 3D experience, five service pillars, selected work, process, proof of craft, and project CTA.
2. **Services overview** — the five pillars and their relationships.
3. **Service detail pages** — AI, Web, Media, Automation, Creative Studio.
4. **Work / Case studies** — selected projects with context, role, process, deliverables, and permission status. Private client material stays private unless authorized.
5. **About VEHRAZ** — mission, approach, values, founder introduction, and operating principles. Founder details and portrait must be verified before publication.
6. **Insights / Knowledge** — articles, tutorials, practical AI guidance, media literacy, digital safety, and the AI for Everyone initiative.
7. **Tools / Experiments** — useful interactive demos, each labeled Prototype, Live, or Coming soon. No demo may imply a live AI connection when none exists.
8. **Contact / Start a project** — project intake by service type, contact channels, expectations, and next steps.
9. **Privacy policy** and **Terms of service** — publish only after the actual data collection, analytics, retention, and service practices are defined.

### Future pages, not launch blockers
Client portal, project tracking, secure file exchange, digital products, courses, subscriptions, appointment booking, and support tickets. Keep the architecture ready for them without pretending they exist today.

## 5. Homepage narrative and section order

1. **Hero:** clear statement of what VEHRAZ does; primary CTA “Start a project”; secondary CTA “Explore our work”.
2. **Signature 3D scene:** an interactive architectural V/column emblem or modular structure. It should communicate the brand's design and engineering capability.
3. **Capability strip:** Web / AI / Media / Automation / Creative Studio.
4. **Services preview:** five concise service cards with links to dedicated pages.
5. **Selected work:** 2–4 verified examples, including the VEHRAZ website itself as a self-initiated case study once the redesign is complete.
6. **How we work:** Discover → Define → Design → Build → Review → Deliver & Support.
7. **Studio approach:** useful technology, human judgment, clarity, security, and maintainability.
8. **Insights / AI for Everyone:** a small editorial entry point.
9. **Project CTA and contact details.**
10. **Footer:** navigation, language links, verified social channels, legal links, and contact.

The page should not become an endless stack of cards. Give each section a distinct purpose and rhythm.

## 6. 3D and motion direction

Use 3D as a signature feature, not as decoration on every card.

- **Hero centerpiece:** a real-time 3D VEHRAZ architectural emblem / abstract V-column sculpture, with restrained emerald edge light and metallic or dark mineral materials.
- **Interaction:** slow idle rotation or subtle parallax; pointer response on desktop; touch-safe interaction on mobile; a clear static state when motion is reduced.
- **Scroll behavior:** optional small transitions between capability zones; no forced scroll hijacking.
- **Technical approach:** prefer a locally bundled, lightweight WebGL scene (for example Three.js with a compressed GLB asset) or a carefully built CSS 3D fallback. Avoid making a critical brand element depend on an external runtime CDN.
- **Progressive enhancement:** if WebGL is unavailable, the user sees a high-quality static emblem or rendered fallback. Text and navigation never depend on 3D loading.
- **Performance guardrails:** lazy-load non-critical scenes, cap pixel ratio, pause rendering when off-screen, respect `prefers-reduced-motion`, test on mid-range phones, and keep a static poster image.
- **No false 3D claim:** a 2D image with a glow is not described as an interactive 3D model.

## 7. Persian and English architecture

Use separate, indexable language routes rather than relying only on client-side text replacement:
- Persian: `/fa/`
- English: `/en/`

Requirements:
- Correct `lang` and `dir` per page (`fa` + `rtl`; `en` + `ltr`).
- Language switch keeps the user on the equivalent page when a translation exists.
- Add reciprocal `hreflang` links, canonical URLs, localized titles/descriptions, and Open Graph metadata.
- Use locale-aware typography and spacing. Persian text must not inherit English letter spacing; mixed Persian/Latin strings need controlled direction using `bdi` where appropriate.
- Mirror layout only where it improves RTL usability; do not mechanically reverse icons, media, or brand marks.
- Translate meaning and tone, not just words. English and Persian pages must carry equivalent service scope and calls to action.
- Verify navigation, forms, validation, error messages, metadata, and footer in both languages.

## 8. Visual system

- **Base:** deep charcoal / near-black.
- **Primary accent:** VEHRAZ emerald.
- **Secondary:** restrained silver / cool white; burgundy or rose only as a limited supporting accent if retained after contrast review.
- **Surfaces:** layered charcoal panels, fine borders, selective glass blur.
- **Typography:** a high-quality Persian family with robust Latin pairing; self-host fonts where licensing permits and performance benefits.
- **Components:** buttons, navigation, service cards, case-study cards, process timeline, form controls, language selector, badges for project status, and accessible dialogs.
- **States:** hover, focus-visible, active, disabled, loading, success, and error all receive explicit design treatment.

## 9. Technical and content architecture

Recommended initial implementation: a maintainable static-first site with reusable components and minimal JavaScript. Keep the option to add a CMS or backend later without binding content to a single vendor.

Suggested structure:
- `/fa/` and `/en/` localized page entry points
- `/assets/` for brand assets, fonts, images, and optimized media
- `/models/` for compressed 3D assets
- `/styles/` for design tokens and component styles
- `/scripts/` for navigation, language helpers, and progressive enhancements
- `/docs/` for architecture, content, release, and recovery documentation

Technical requirements:
- Semantic HTML, keyboard access, visible focus, contrast checks, alt text, and reduced-motion support.
- Responsive layout and tested breakpoints.
- Optimized images (AVIF/WebP where supported), lazy loading, explicit dimensions, and no layout shift.
- SEO basics, sitemap, robots rules, structured data that reflects real services, and social metadata.
- Privacy-conscious analytics only if selected and documented.
- Secure forms with server-side validation, spam controls, and a clear data-retention policy before public launch.
- No secrets or API keys in front-end code or repository.
- Keep dependencies minimal and replaceable; document versions and build/deploy steps.

## 10. Existing-site audit: preserve, revise, or retire

### Preserve and improve
- Existing VEHRAZ name and core dark/emerald visual identity.
- Existing logo/emblem assets pending visual review.
- Useful responsive navigation and the bilingual content work as a starting point.
- Existing contact and social areas, after verifying all destinations.

### Revise
- Current one-page structure into a clear multi-page information architecture.
- Current services into the five approved pillars, with Web promoted to a full pillar.
- Hero message and calls to action to focus on complete digital experiences and project inquiries.
- About/founder content after confirming factual details.
- Persian/English switching into localized routes and SEO-aware language behavior.
- Current typography, RTL behavior, navigation, accessibility, and mobile layouts.

### Retire or relabel
- Current AI Writer is a local template generator, not an AI-connected tool. Keep only as a clearly labeled prototype if it adds value; otherwise remove it from the primary navigation until connected to a real service.
- Any placeholder social links, generic claims, unverified metrics, or unapproved client material.

## 11. Implementation sequence and acceptance gates

**Stage 1 — Architecture and content:** approve positioning, sitemap, service definitions, page narratives, and bilingual terminology.

**Stage 2 — Visual system and homepage prototype:** define typography, tokens, layout, 3D direction, mobile behavior, and static fallbacks.

**Stage 3 — Core page implementation:** Home, Services, five service pages, Work, About, Insights, Contact, and legal placeholders only when policy content is ready.

**Stage 4 — Bilingual and technical quality:** Persian/English routes, RTL/LTR QA, SEO, accessibility, performance, responsive tests, and form behavior.

**Stage 5 — Preview review:** test the preview on desktop and mobile, verify all links and assets, inspect 3D fallback and reduced-motion behavior, and record defects.

**Stage 6 — Release:** only after explicit user approval, merge or promote the reviewed version to production. Hosting decisions remain a later step after the platform and integrations are tested.

Acceptance requires: no broken navigation; no false AI claims; five service pillars represented; Web design/development visibly offered; Persian and English parity; RTL/LTR correctness; usable mobile layout; accessible keyboard/focus behavior; performant 3D with fallback; verified contact/social links; and a clean preview deployment.

## 12. Decisions still requiring evidence or later confirmation

- Final brand tagline and exact homepage headline.
- Final founder bio, portrait, and public role wording.
- Which project examples and client assets may be shown publicly.
- Final 3D model design and whether a bespoke GLB is commissioned or built from the existing emblem direction.
- Final font licensing and self-hosting choice.
- Contact form backend and privacy/retention policy.
- Which social channels are live and their exact URLs.

**Working rule:** do not implement uncertain claims or expose confidential project assets just to fill a page. A smaller, accurate site is stronger than a large, fictional one.
