# PRD.md — FITNESS STUDIO Website

> **Product:** FITNESS STUDIO — Single-Page Marketing Website  
> **Location:** Nalasopara East, Maharashtra, India  
> **Hero Headline:** `Stronger. Every day.`  
> **Authoritative Specs:** [DESIGN.md](./DESIGN.md) (Visual) | [MOTION.md](./MOTION.md) (Animation)  
> **Status:** Pre-implementation Specification (No code or dependencies initialized)

---

## 1. Product Overview

### 1.1 Product Vision & Objective
FITNESS STUDIO is a premium, accessible fitness destination in **Nalasopara East, Maharashtra, India**, positioned around **premium fitness for everyone**. The website's sole primary business objective is to **convert online visitors into physical studio visitors**—encouraging walk-ins, facility tours, and in-person membership inquiries.

### 1.2 Target Audience
- **Beginners:** First-time gym-goers seeking approachable coaching, weight-loss structure, and a non-intimidating premium environment.
- **Strength & Fitness Enthusiasts:** Lifters looking for dedicated squat racks, free weights, CrossFit/functional turf, and progressive overload space.
- **Transformation & Recovery Seekers:** Individuals pursuing structured weight-loss programs, practical diet/nutrition guidance, and post-session steam & sauna recovery.

### 1.3 Product Principles
1. **Visual Authority (`DESIGN.md`):** Strict adherence to the `#101010` / `#292929` / `#F4F4EF` / `#B8E986` palette, Swiss editorial `Inter Tight` + `Inter` sentence-case typography, hairline geometry, and anti-AI-slop rules.
2. **Truthful Content:** Zero fabricated testimonials, member counts, trainer credentials, addresses, phone numbers, or opening hours.
3. **Lightweight Static Delivery:** Fast-loading static single-page application deployed on Netlify with zero backend complexity.

---

## 2. Technical Stack & Architecture

| Layer | Technology | Role & Constraints |
| :--- | :--- | :--- |
| **UI Framework** | React + TypeScript (`strict: true`) | Componentized sections with centralized typed content/data modules |
| **Build Tool** | Vite | Fast dev server and optimized static production bundle (`dist/`) |
| **Styling** | Tailwind CSS | Design tokens mapped to CSS custom properties and utility classes |
| **Animation** | GSAP + GSAP ScrollTrigger | Scroll-driven hero pinning, zoom, focal-point transform, and section transitions |
| **Smooth Scroll** | Native Scroll *(Lenis Excluded)* | Lenis is excluded from MVP; native browser scrolling + `ScrollTrigger` `scrub: 0.6` delivers weighted smoothness without scroll hijacking or pin desync |
| **Lucide React** | Minimal functional UI icons only (navigation toggle, directional arrows, location pin) at uniform size (`16px`/`20px`) and stroke width (`1.5`); zero decorative icons |
| **Hosting** | Netlify | Static deployment with `netlify.toml` cache & security headers |

**Architecture Constraints:** Static frontend only. No backend server, database, authentication, CMS, or payment gateway.

---

## 3. Project Scope: MVP vs. Future Enhancements

### 3.1 MVP Scope (In-Scope)
- Single-page marketing website implementing all 8 sections defined in `DESIGN.md`.
- Signature scroll-driven zoom hero using `public/images/hero-squat-rack.png`.
- Responsive desktop, tablet, and mobile layouts with accessible mobile navigation drawer.
- Complete presentation of all **7 confirmed facilities** and **5 membership pricing tiers**.
- Placeholder-safe **Visit Our Studio** section (non-broken CTAs, clearly marked business info placeholders until verified).
- Static production build ready for Netlify deployment.

### 3.2 Explicitly Excluded from MVP
- Online payment gateways or subscription checkout flows.
- User accounts, member logins, or personal dashboards.
- Online slot/tour booking systems or calendar integrations.
- Admin dashboards or backend APIs.
- Fabricated contact links (`tel:` / `mailto:` / fake map coordinates) before verified business details are supplied.

### 3.3 Future Enhancements (Post-MVP)
- Live Google Maps embed/directions link using verified Nalasopara East coordinates.
- Verified WhatsApp Business / click-to-call integration once official phone number is provided.
- Authentic on-site photography of the Nalasopara East facility replacing illustrative imagery.
- Optional static inquiry form (e.g., Netlify Forms) if walk-in lead capture is requested later.

---

## 4. Functional Requirements & Acceptance Criteria

### FR-01: Responsive Navigation
- **Requirements:**
  - Fixed single-row header (`64px` desktop, `56px` mobile) with `FITNESS STUDIO` wordmark (left) and max 4 section anchor links (`Facilities`, `Coaching`, `Pricing`, `Visit`) + 1 primary CTA (`Book a Visit` scrolling smoothly to `#visit`).
  - Transparent over the top of the hero (`p < 0.05`), transitioning to `rgba(16, 16, 16, 0.94)` with a `1px` bottom hairline once scrolled.
- **Acceptance Criteria:**
  - Clicking any nav link scrolls to the corresponding section (`#facilities`, `#coaching`, `#pricing`, `#visit`) without overlapping section headings beneath the fixed header (`scroll-margin-top` applied).
  - No horizontal wrapping or overflow across `320px–1440px+` viewports.

### FR-02: Full-Screen Cinematic Hero
- **Requirements:**
  - Renders `public/images/hero-squat-rack.png` full-bleed inside a `100svh` pinned viewport.
  - Uses an asymmetric lower-left editorial composition displaying `Nalasopara East, Maharashtra`, `Stronger. Every day.` (`<h1>`), `Visit the Studio` primary CTA, `View memberships` secondary link, and minimal scroll cue without obscuring the barbell.
- **Acceptance Criteria:**
  - Single `<h1>` on the page is in the hero.
  - Headline and CTAs remain readable over the bottom gradient scrim at initial load (`p = 0.00`).

### FR-03: Scroll-Driven Squat Rack Zoom & Reverse Zoom
- **Requirements:**
  - Uses `GSAP ScrollTrigger` (`pin: true`, `pinSpacing: true`, `scrub: 0.6`) on the `100svh` `.hero-stage` (`+=140%` desktop, `+=110%` tablet, `+=90%` mobile) without CSS `position: sticky` or manual `240vh` wrappers.
  - Drives GPU-only `scale` (`1.00 → 2.45` desktop) and `xPercent`/`yPercent` (`0% → -24%` X, `0% → 2%` Y) on the **same single `<img>`** toward the right `20 KG` bumper plate, collar, and lime J-cup; scrolling up reverses the zoom 1:1 with scroll position.
  - Hero text clears cleanly between `15%` and `38%` progress before colliding with high-detail steel, and a darkening scrim transitions seamlessly into Section 3 (`60%–100%`).
- **Acceptance Criteria:**
  - **Zero** background video, GIFs, image sequences, image switching, or 3D/WebGL canvases.
  - **Zero** scroll hijacking (`wheel` events are never blocked; native scrollbar tracks progress accurately).
  - Under `prefers-reduced-motion: reduce`, pinning is disabled and the hero renders as a static `100svh` frame at `scale(1.0)` with full text and CTAs visible.

### FR-04: Brand Introduction
- **Requirements:**
  - Asymmetric 12-column editorial split (`01 / THE STANDARD`) introducing FITNESS STUDIO's positioning: *Premium fitness for everyone* in Nalasopara East.
- **Acceptance Criteria:**
  - Copy is concise, readable (`max-width: 58ch`), and contains zero fake member counts, awards, or founding years.

### FR-05: Architectural Facility Index
- **Requirements:**
  - Renders all **7 confirmed facilities** as a hairline-separated index (`01`–`07`), avoiding generic rounded SaaS card grids, with **scroll-driven automatic activation** (updating the sticky desktop preview and expanding/collapsing the mobile facility image smoothly with hysteresis and debounced `ScrollTrigger.refresh()`), plus manual click/keyboard selection:
    1. Strength and weight training
    2. Cardio
    3. CrossFit and functional training
    4. Personal training
    5. Weight loss programs
    6. Diet and nutrition guidance
    7. Steam and sauna
- **Acceptance Criteria:**
  - All 7 facilities are present with index numeral, title, concise functional description, and category tag (`TRAINING`, `COACHING`, `RECOVERY`).
  - Hover and keyboard focus states highlight the row cleanly (`#1A1A1A` surface + `#B8E986` index/outline).

### FR-06: Personal Training & Nutrition Guidance
- **Requirements:**
  - Two-column editorial layout (`02 / COACHING & GUIDANCE`) with a sticky left column on desktop (`>= 1024px`) and 3 stacked right-column pillars: **Personal Training**, **Weight Loss Programs**, and **Diet & Nutrition Guidance**.
  - Includes a secondary CTA (`TALK TO A COACH IN STUDIO`) directing users to `#visit`.
- **Acceptance Criteria:**
  - Sticky behavior disables cleanly on tablet/mobile (`< 1024px`) with no clipping or overlap.
  - Zero fabricated trainer names, certifications, or before/after statistics.

### FR-07: Membership Pricing Ledger
- **Requirements:**
  - Displays all **5 confirmed membership prices** using tabular numerals (`₹`) in a 2-group editorial ledger:
    - **Monthly — Gym Only:** `₹1,000`
    - **Monthly — Gym + Cardio:** `₹1,500`
    - **Quarterly:** `₹2,000`
    - **Half-Yearly:** `₹4,000`
    - **Yearly:** `₹7,000`
  - Includes an explicit clarity note stating cardio access is included in `Monthly — Gym + Cardio (₹1,500)` and is **not assumed** in Quarterly, Half-Yearly, or Yearly plans (confirmable at the studio desk).
- **Acceptance Criteria:**
  - Exact INR amounts match `DESIGN.md` with zero invented perks or hidden tiers.
  - `JOIN AT THE STUDIO` CTA smoothly scrolls to `#visit`.

### FR-08: Visit Our Studio Section
- **Requirements:**
  - Conversion-focused split block (`04 / VISIT THE STUDIO`, `STEP ONTO THE FLOOR.`) on `#292929` surface.
  - Displays `Nalasopara East, Maharashtra, India` alongside clearly marked placeholders for Street Address, Studio Hours, and Phone/WhatsApp until verified data is provided.
- **Acceptance Criteria:**
  - Zero fabricated addresses, phone numbers, or opening hours.
  - Placeholder state does not render broken `tel:` or invalid external links; CTAs either scroll/highlight studio visit instructions or remain cleanly disabled/annotated until verified URLs are configured.

### FR-09: Responsive Footer
- **Requirements:**
  - Minimal horizontal band on `#101010` with `1px` top hairline, `FITNESS STUDIO` wordmark, `STRONGER STARTS HERE.` tagline, section anchor links, location (`Nalasopara East, Maharashtra, India`), and copyright notice.
- **Acceptance Criteria:**
  - All footer links navigate accurately to page sections; layout stacks cleanly on mobile without overflow.

### FR-10: Mobile Navigation & Accessibility
- **Requirements:**
  - Mobile (`< 768px`) header maintains solid `bg-obsidian/90` separation so underlying content never overlaps; menu toggle opens a full-screen `#101010` drawer with `24–28px` `Inter Tight 500` links, `1px` hairline separators, and `Visit the Studio` CTA.
  - Full keyboard accessibility, semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), and visible `#B8E986` focus rings.
- **Acceptance Criteria:**
  - Pressing `Escape` closes the mobile drawer and returns focus to the menu toggle button; background scroll is locked while drawer is open.
  - All interactive controls meet `>= 44px` touch target size on mobile.

---

## 5. Signature Animation Contract (Summary)

> Detailed easing curves, ScrollTrigger scrub values, and breakpoint keyframe math will be defined in `MOTION.md`.

- **Single-Asset Rule:** Only `public/images/hero-squat-rack.png` is used in the hero.
- **Bidirectional Scroll Sync:** Progress maps directly to scroll position (`0.00 → 1.00`); scrolling up reverses the zoom smoothly.
- **Compositor-Only:** Animates only GPU-accelerated `transform` and `opacity` properties.
- **Reduced Motion:** Full static parity when `prefers-reduced-motion: reduce` is active.

---

## 6. Non-Functional Requirements

| Category | Measurable Requirement |
| :--- | :--- |
| **Performance** | Lighthouse Performance `>= 90` (desktop & mobile); LCP `<= 2.5s`; CLS `<= 0.05`; INP `<= 200ms`; 60fps hero zoom on mid-range laptops & mobile. |
| **Responsive Behaviour** | Zero horizontal scrollbar at `320px`, `375px`, `768px`, `1024px`, and `1440px`; adheres to 12/8/4-col grid from `DESIGN.md`. |
| **Accessibility** | WCAG 2.1 AA compliant (`>= 4.5:1` body text, `>= 3.0:1` large text/UI); Lighthouse Accessibility `>= 95`; 100% keyboard navigable. |
| **SEO** | Unique `<title>` & `<meta name="description">` for FITNESS STUDIO Nalasopara East; Open Graph metadata; single `<h1>`; `robots.txt` & `sitemap.xml` ready. |
| **Image Optimization** | Hero image (`public/images/hero-squat-rack.png`) loaded with `fetchpriority="high"`, `decoding="async"`, and explicit dimensions to prevent CLS. |
| **Browser Compatibility** | Tested and functional on latest 2 major versions of Chrome, Edge, Safari (macOS/iOS), Firefox, and Android Chrome. |
| **Maintainability** | Strict TypeScript; business data (facilities, pricing, studio placeholders) isolated in typed data files; GSAP animations wrapped in `gsap.context()` for clean teardown. |
| **Deployment Readiness** | Clean `npm run build` producing static `dist/` folder; `netlify.toml` configured with SPA fallback and asset caching headers; zero console errors. |

---

## 7. Anti-AI-Slop & Overall Acceptance Gate

Before release, the build must pass every visual and functional gate in `DESIGN.md` Section 6:
1. **No SaaS tropes:** Zero rounded-xl/2xl card grids, zero gradient blobs, zero glowing buttons, zero glassmorphism.
2. **Zero emojis & functional-only icons:** Zero emojis anywhere in the UI (headings, buttons, navigation, membership plans, facility descriptions, footer); Lucide React icons used only for functional purposes with consistent size (`16px`/`20px`) and stroke width (`1.5`), and zero unnecessary decorative icons.
3. **Editorial copy restraint:** Zero generic motivational copy, zero excessive exclamation marks, and zero unnecessary badges; visual identity is established by typography, photography, composition, and scroll-driven motion.
4. **Exact domain data:** All 7 facilities and all 5 INR prices match `DESIGN.md` verbatim; cardio is not assumed in extended plans.
5. **Zero fabrication:** No invented testimonials, stats, trainer credentials, street addresses, hours, or phone numbers.
6. **Asset integrity:** `public/images/hero-squat-rack.png` is present and unmodified in content.

---

## 8. Unresolved Business Requirements (Pre-Launch Inputs Needed)

The following items must be supplied by the FITNESS STUDIO owner before final production launch (represented by explicit placeholders in MVP):

1. **Exact Street Address & Landmark:** Full Nalasopara East address for the Visit Our Studio section.
2. **Google Maps Link / Coordinates:** Verified pin URL for the `Get Directions` CTA.
3. **Studio Opening Hours:** Daily operating hours (e.g., morning/evening shifts, Sunday schedule).
4. **Verified Contact Number / WhatsApp:** Official phone number for walk-in inquiries.
5. **Extended Plan Inclusions:** Confirmation of whether Quarterly (`₹2,000`), Half-Yearly (`₹4,000`), and Yearly (`₹7,000`) plans include Cardio or Steam & Sauna, or if they are add-ons.
