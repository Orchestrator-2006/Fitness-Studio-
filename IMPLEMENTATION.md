# IMPLEMENTATION.md — FITNESS STUDIO Development Roadmap

> **Project:** FITNESS STUDIO — Single-Page Marketing Website  
> **Location:** Nalasopara East, Maharashtra, India  
> **Authoritative Specs:** [DESIGN.md](./DESIGN.md) | [PRD.md](./PRD.md) | [MOTION.md](./MOTION.md)  
> **Verified Asset:** `public/images/hero-squat-rack.png` (`1,835,739` bytes)  
> **Status:** Ready for Phase 1 Execution (No application code or dependencies initialized yet)

---

## 1. Target Architecture & Folder Structure

Keep the codebase flat, strongly typed, and free of premature abstractions or unnecessary dependencies (no Lenis, no state-management libraries, no UI component kits).

```text
FitnessStudio/
├── public/
│   ├── images/
│   │   └── hero-squat-rack.png          # Verified 16:9 squat rack asset (unmodified)
│   └── robots.txt
├── src/
│   ├── data/
│   │   ├── studio.ts                    # Brand metadata & Visit Our Studio placeholders
│   │   ├── navigation.ts                # Anchor links (Facilities, Coaching, Pricing, Visit)
│   │   ├── facilities.ts                # 7 confirmed facilities (01–07)
│   │   └── pricing.ts                   # 5 exact INR plans + cardio inclusion note
│   ├── motion/
│   │   ├── gsapConfig.ts                # GSAP + ScrollTrigger registration & MOTION_TOKENS
│   │   ├── useHeroScrollZoom.ts         # Signature hero pin + zoom + focal shift hook
│   │   └── useSectionReveal.ts          # Reusable single-trigger reveal hook
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx               # Fixed minimal top bar + scroll state
│   │   │   ├── MobileDrawer.tsx         # Accessible full-screen mobile nav overlay
│   │   │   └── Footer.tsx               # Static minimal footer
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx          # Signature squat rack zoom stage
│   │   │   ├── BrandIntroSection.tsx    # 01 / THE STANDARD asymmetric split
│   │   │   ├── FacilitiesSection.tsx    # Architectural Facility Index (01–07)
│   │   │   ├── CoachingSection.tsx      # 02 / COACHING & GUIDANCE sticky split
│   │   │   ├── PricingSection.tsx       # 03 / MEMBERSHIP 2-group INR ledger
│   │   │   └── VisitStudioSection.tsx   # 04 / VISIT THE STUDIO conversion block
│   │   └── ui/
│   │       ├── Button.tsx               # Primary (#B8E986) & Secondary outline variants
│   │       └── SectionHeader.tsx        # Eyebrow + Display H2 primitive
│   ├── styles/
│   │   ├── tokens.css                   # CSS custom properties from DESIGN.md
│   │   └── globals.css                  # Tailwind directives, font-face, focus-visible rules
│   ├── App.tsx                          # Semantic <main> composition of all 8 sections
│   └── main.tsx                         # React root mount
├── DESIGN.md
├── PRD.md
├── MOTION.md
├── IMPLEMENTATION.md
├── index.html                           # Google Fonts (Inter Tight 500–600, Inter 400–500) + SEO meta
├── netlify.toml                         # Static build & security/cache headers
├── package.json
├── tailwind.config.ts
└── tsconfig.json                        # strict: true
```

### Key Architectural Responsibilities
- **`src/data/*`:** Single source of truth for all copy, facility lists, pricing, and studio placeholders. Updating business details before launch requires editing only `src/data/studio.ts`.
- **`src/motion/*`:** Encapsulates all GSAP `ScrollTrigger` logic inside `gsap.matchMedia()` with automatic `revert()` cleanup on unmount and `prefers-reduced-motion: reduce` bypass.
- **`src/components/*`:** Pure semantic markup styled with Tailwind utilities mapped to `tokens.css` variables.

---

## 2. Mandatory Quality Gates (Enforced Across All Phases)

- **Zero Emojis:** No emojis anywhere in headings, buttons, navigation, plans, facilities, or footer.
- **Functional-Only Icons:** Lucide React (`16px` inline / `20px` controls, `strokeWidth={1.5}`) used strictly for functional UI controls (menu toggle, directional arrows, location pin).
- **Anti-AI-Slop:** No rounded-xl/2xl SaaS cards, no gradient blobs, no glowing buttons, no glassmorphism, no generic motivational clichés, no excessive exclamation marks, and no unnecessary badges.
- **Single-Asset Hero:** `public/images/hero-squat-rack.png` only—no video, GIFs, image sequences, image switching, or 3D.
- **Native Scroll:** No Lenis, no `wheel` `preventDefault()` scroll hijacking.
- **Truthfulness:** Zero fabricated testimonials, stats, trainer credentials, addresses, hours, or phone numbers.

---

## 3. Phased Implementation Plan

### Phase 1 — Project Initialization
- **Objective:** Scaffold the React + Vite + TypeScript + Tailwind CSS + GSAP + Lucide React workspace while preserving all documentation and `public/images/hero-squat-rack.png`.
- **Files to Create / Modify:**
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `index.html`, `src/main.tsx`, `src/App.tsx`.
  - Preserve `DESIGN.md`, `PRD.md`, `MOTION.md`, `IMPLEMENTATION.md`, and `public/images/hero-squat-rack.png`.
- **Implementation Steps:**
  1. Initialize Vite React-TS template in a temporary/clean manner without overwriting `public/images/hero-squat-rack.png` or `*.md` files.
  2. Install dependencies: `gsap`, `lucide-react`, and dev dependencies `tailwindcss`, `postcss`, `autoprefixer`.
  3. Enable TypeScript `"strict": true` in `tsconfig.json`.
  4. Configure Google Fonts (`Inter Tight:500,600`, `Inter:400,500`) and SEO/Open Graph metadata in `index.html`.
- **Acceptance Criteria:**
  - `npm run dev` starts cleanly with zero TypeScript or bundler errors.
  - `public/images/hero-squat-rack.png` remains intact (`1,835,739` bytes).
- **Testing Instructions:** Run `npm run build` and `npx tsc --noEmit`; verify `dist/` builds cleanly and `hero-squat-rack.png` is copied to `dist/images/`.
- **Completion Checkpoint:** Clean TypeScript build + verified font loading in browser DevTools Network tab.

---

### Phase 2 — Foundation (Tokens, Typography, Primitives & Navigation Shell)
- **Objective:** Implement the complete `DESIGN.md` visual system, responsive grid, accessible button/navigation primitives, and typed data modules.
- **Files to Create / Modify:**
  - `src/styles/tokens.css`, `src/styles/globals.css`, `tailwind.config.ts`
  - `src/data/studio.ts`, `src/data/navigation.ts`, `src/data/facilities.ts`, `src/data/pricing.ts`
  - `src/components/ui/Button.tsx`, `src/components/ui/SectionHeader.tsx`
  - `src/components/layout/Navbar.tsx`, `src/components/layout/MobileDrawer.tsx`
- **Implementation Steps:**
  1. Define all color, typography (`clamp()` scale), spacing, and hairline border tokens in `tokens.css` and map them in `tailwind.config.ts`.
  2. Configure `globals.css`: `#101010` body background, `#F4F4EF` text, `2px solid #B8E986` `:focus-visible` ring (`3px` offset), and `scroll-margin-top: 80px` on sections.
  3. Populate `src/data/*` with exact confirmed facilities (7) and pricing (`₹1,000`, `₹1,500`, `₹2,000`, `₹4,000`, `₹7,000`) plus Visit placeholders.
  4. Build `Navbar.tsx` (transparent over hero, `rgba(16,16,16,0.94)` on scroll) and `MobileDrawer.tsx` (`Escape` key close, focus return, body scroll lock, `48px` touch targets).
- **Acceptance Criteria:**
  - All colors, fonts, and button states match `DESIGN.md` Section 2.
  - Zero emojis or decorative icons; Lucide icons use `strokeWidth={1.5}`.
- **Testing Instructions:** Tab through `Navbar` and `MobileDrawer` using keyboard only; verify focus rings, `Escape` key behavior, and zero horizontal overflow at `320px`, `768px`, and `1440px`.
- **Completion Checkpoint:** Visual and keyboard sign-off on Navigation, Drawer, and Button primitives.

---

### Phase 3 — Signature Hero (Build & Approve Before Remaining Sections)
- **Objective:** Build and visually verify the signature scroll-driven squat rack zoom hero per `MOTION.md` Section 2.
- **Files to Create / Modify:**
  - `src/motion/gsapConfig.ts`, `src/motion/useHeroScrollZoom.ts`
  - `src/components/sections/HeroSection.tsx`
- **Implementation Steps:**
  1. Register `ScrollTrigger` in `gsapConfig.ts` and export `MOTION_TOKENS` from `MOTION.md`.
  2. Build `HeroSection.tsx` with a single `<img>` (`public/images/hero-squat-rack.png`, `fetchpriority="high"`, `object-cover`), subtle bottom readability scrim, asymmetric lower-left editorial composition (`Nalasopara East, Maharashtra`, `<h1>` `Stronger. Every day.`, primary/secondary CTAs), and minimal scroll cue.
  3. Implement `useHeroScrollZoom.ts` using `gsap.matchMedia()`:
     - **Desktop (`>= 1024px`):** `pin: true`, `pinSpacing: true`, `end: "+=140%"`, `scrub: 0.6`, `scale: 1.00 → 2.45`, `xPercent: 0 → -24`, `yPercent: 0 → 2`, text exit `15%–38%`, scrim ramp `60%–100%`.
     - **Tablet (`768px–1023px`):** `end: "+=110%"`, `scaleMax: 2.05`, `xPercentMax: -18`.
     - **Mobile (`< 768px`):** `end: "+=90%"`, `scaleMax: 1.80`, `xPercentMax: -12`.
     - **`(prefers-reduced-motion: reduce)`:** No pinning, static `100svh` frame at `scale(1)`.
  4. Call `ScrollTrigger.refresh()` on image `onLoad` and `document.fonts.ready`.
- **Acceptance Criteria:**
  - Scrolling down zooms smoothly into the right `20 KG` plate, collar, and lime J-cup; scrolling up reverses 1:1.
  - No CSS `position: sticky` conflict, no blank gaps, no text collision with steel knurling.
- **Testing Instructions:** Test in Chrome DevTools Performance panel (60fps compositor-only check), test reverse scroll, resize window mid-scroll, and toggle `prefers-reduced-motion: reduce` in DevTools Rendering tab.
- **Completion Checkpoint:** **Explicit visual approval of the Hero** before starting Phase 4.

---

### Phase 4 — Remaining Website Sections
- **Objective:** Implement Sections 3–8 strictly following `DESIGN.md` and `PRD.md`.
- **Files to Create / Modify:**
  - `src/components/sections/BrandIntroSection.tsx`
  - `src/components/sections/FacilitiesSection.tsx`
  - `src/components/sections/CoachingSection.tsx`
  - `src/components/sections/PricingSection.tsx`
  - `src/components/sections/VisitStudioSection.tsx`
  - `src/components/layout/Footer.tsx`
  - `src/App.tsx`
- **Implementation Steps:**
  1. **Brand Introduction:** 12-column asymmetric split (`01 / THE STANDARD`) with concise positioning copy.
  2. **Architectural Facility Index:** 7 hairline rows (`01`–`07`) for all 7 confirmed facilities with scroll-driven activation (desktop sticky preview + mobile hysteresis-guarded expand/collapse) and manual click/keyboard selection.
  3. **Coaching & Nutrition:** 2-column layout (`02 / COACHING & GUIDANCE`) with CSS `position: sticky` left column on desktop (`>= 1024px`) and 3 stacked right pillars.
  4. **Membership Pricing Ledger:** 2-group layout (Group A: Monthly Gym Only `₹1,000` & Gym + Cardio `₹1,500`; Group B: Quarterly `₹2,000`, Half-Yearly `₹4,000`, Yearly `₹7,000`) + mandatory cardio inclusion disclaimer.
  5. **Visit Our Studio:** `#292929` split conversion block (`04 / VISIT THE STUDIO`, `STEP ONTO THE FLOOR.`) with `Nalasopara East, Maharashtra, India` and non-broken placeholders for Street Address, Studio Hours, and Phone/WhatsApp.
  6. **Footer:** Static minimal band with wordmark, tagline, 4 anchor links, location, and copyright.
- **Acceptance Criteria:**
  - Zero SaaS rounded cards, zero emojis, zero fabricated claims/contacts, all 7 facilities and 5 prices exact.
- **Testing Instructions:** Verify every anchor link in Navbar and Footer scrolls accurately to its section; verify placeholder state has no broken `tel:`/`href="#"` dead links.
- **Completion Checkpoint:** Full single-page static layout complete and content-verified.

---

### Phase 5 — Motion Integration
- **Objective:** Add purposeful section-level scroll reveals per `MOTION.md` Section 4 without over-animating.
- **Files to Create / Modify:**
  - `src/motion/useSectionReveal.ts`
  - Integrate into `BrandIntroSection.tsx`, `FacilitiesSection.tsx`, `PricingSection.tsx`, `VisitStudioSection.tsx`.
- **Implementation Steps:**
  1. Implement `useSectionReveal.ts` using `gsap.matchMedia()` (`power3.out`, `duration: 0.55`, `y: 20 → 0`, `opacity: 0 → 1`, `once: true`, `start: "top 82%"`).
  2. Apply subtle `0.05s` row stagger to `FacilitiesSection.tsx` rows.
  3. Keep `CoachingSection.tsx` sticky via native CSS and `Footer.tsx` completely static.
- **Acceptance Criteria:**
  - Under `prefers-reduced-motion: reduce`, all sections render immediately at `opacity: 1` with zero motion.
  - Clean `mm.revert()` teardown on unmount.
- **Testing Instructions:** Scroll full page top-to-bottom and bottom-to-top in desktop and mobile emulation; toggle reduced motion and reload.
- **Completion Checkpoint:** Complete motion choreography verified against `MOTION.md` Section 7.

---

### Phase 6 — Quality Assurance
- **Objective:** Validate responsiveness, performance, accessibility, SEO, and build integrity.
- **Files to Create / Modify:** Fix any defects found in `src/*` or `index.html`; add `public/robots.txt`.
- **Implementation Steps:**
  1. Test viewports: `320px`, `375px`, `768px`, `1024px`, `1440px` (zero horizontal overflow).
  2. Run Lighthouse (Desktop & Mobile) targeting Performance `>= 90`, Accessibility `>= 95`, SEO `>= 95`, CLS `<= 0.05`.
  3. Audit keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Escape`), contrast ratios, single `<h1>`, and browser console (zero errors/warnings).
  4. Verify `public/images/hero-squat-rack.png` loads with `fetchpriority="high"` and zero layout shift.
- **Acceptance Criteria:** Every gate in `PRD.md` Sections 6 & 7 and `MOTION.md` Section 7 passes.
- **Testing Instructions:** Execute `npm run build && npm run preview` and run Lighthouse against the production preview URL (not dev server).
- **Completion Checkpoint:** Signed-off QA report with zero open critical/high defects.

---

### Phase 7 — Deployment (Netlify)
- **Objective:** Prepare and deploy the static production bundle to Netlify.
- **Files to Create / Modify:** `netlify.toml`.
- **Implementation Steps:**
  1. Create `netlify.toml` with `command = "npm run build"`, `publish = "dist"`, SPA redirect rule, and long-lived immutable cache headers for `/assets/*` and `/images/*`.
  2. Run `npm run build` and verify `dist/` contents.
  3. Connect repository or deploy `dist/` via Netlify CLI / UI.
  4. **Pre-Public-Launch Gate:** Replace placeholders in `src/data/studio.ts` once owner supplies verified business details.
- **Acceptance Criteria:** Live Netlify URL loads cleanly over HTTPS with zero console errors and working asset caching.
- **Testing Instructions:** Verify deployed Netlify preview URL on a physical mobile device and desktop browser.
- **Completion Checkpoint:** Production URL live (pending final owner business details if not yet supplied).

---

## 4. Unresolved Pre-Launch Blockers (Business Inputs)
1. Exact street address & landmark in Nalasopara East, Maharashtra, India.
2. Verified Google Maps URL / coordinates for `Get Directions`.
3. Official studio opening hours.
4. Verified contact phone / WhatsApp number.
5. Confirmation of Cardio / Steam & Sauna inclusions on Quarterly (`₹2,000`), Half-Yearly (`₹4,000`), and Yearly (`₹7,000`) plans.
