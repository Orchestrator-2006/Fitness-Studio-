# DESIGN.md — FITNESS STUDIO

> **Project:** FITNESS STUDIO — Single-Page Marketing Website  
> **Location:** Nalasopara East, Maharashtra, India  
> **Positioning:** Premium fitness for everyone  
> **Tagline / Hero Statement:** `Stronger. Every day.`  
> **Primary Objective:** Drive physical studio visits and walk-in inquiries in Nalasopara East.  
> **Document Scope:** Design system, art direction, scroll choreography, section specifications, and quality acceptance criteria. No application code or dependencies are included here.

---

## 1. Brand & Creative Direction

### 1.1 Aesthetic Thesis
FITNESS STUDIO combines **contemporary Swiss editorial design** with **cinematic industrial fitness photography**—creating an architectural, confident, and restrained visual identity for Nalasopara East. The design rejects loud bodybuilding tropes and generic SaaS templates in favor of:

- **Obsidian stillness:** Deep matte `#101010` surfaces that let steel, chalk, and human effort take focus.
- **Surgical accent:** `#B8E986` (Volt Lime) reserved strictly for primary calls to action, active state markers, and focus rings—never as a background wash or glowing effect.
- **Swiss typographic precision:** `Inter Tight` (weights `500–600`) in sentence case with tight tracking (`-0.045em`), deliberate line breaks, generous negative space, and `1px` hairline dividers.
- **Accessible premium:** High-craft visual polish that feels welcoming and transparent to first-time lifters and experienced athletes alike.

### 1.2 Visual Asset Policy (AI-Generated & Illustrative Imagery)
- Any AI-generated gym imagery (including the hero squat rack asset) is treated strictly as **illustrative and atmospheric**.
- Never present illustrative renders as documentary proof of specific equipment counts, trainer portraits, or member transformations.
- Apply consistent tonal grading across all imagery: deep shadow crush, controlled contrast, and dark edge vignettes (`#101010`) so visuals integrate seamlessly into the canvas without hard rectangular seams.

---

## 2. Design Tokens

### 2.1 Color Palette

| Token | Hex / Value | Role | Contrast / Usage Rule |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#101010` | Primary page canvas | Default background across sections |
| `--surface-elevated` | `#1A1A1A` | Subtle tonal step | Alternating section bands, hover rows |
| `--surface-secondary` | `#292929` | Brushed steel surface | Featured containers, pricing ledger, studio visit block |
| `--text-primary` | `#F4F4EF` | Chalk white | Headings, primary body copy (`16.8:1` on `#101010`) |
| `--text-secondary` | `#A8A8A2` | Muted chalk | Supporting descriptions, captions (`7.8:1` on `#101010`, `5.2:1` on `#292929`) |
| `--text-muted` | `#73736E` | Steel grey | Large decorative indices (`01`), hairline labels (`>= 3.4:1` large text only) |
| `--accent-primary` | `#B8E986` | Volt lime | Primary CTAs, active nav/scroll indicators, focus rings |
| `--accent-hover` | `#CBEF9E` | Volt lime light | Hover state for primary CTA buttons |
| `--accent-ink` | `#101010` | Ink on accent | Text inside `#B8E986` buttons (`13.4:1` contrast) |
| `--border-hairline` | `rgba(244, 244, 239, 0.12)` | Subtle divider | Section rules, facility index rows, table borders |
| `--border-strong` | `rgba(244, 244, 239, 0.30)` | Interactive border | Secondary button outlines, active row borders |
| `--scrim-dark` | `rgba(16, 16, 16, 0.72)` | Readability overlay | Hero bottom gradient and scroll-zoom compression |

### 2.2 Typography System

#### Font Families
- **Display (`--font-display`):** `'Inter Tight'`, sans-serif (Weights: `500`, `600`) — Contemporary Swiss editorial display typography in sentence case, tight tracking (`-0.045em`), and deliberate line breaks.
- **Body & UI (`--font-body`):** `'Inter'`, sans-serif (Weights: `400`, `500`) — Clean, neutral grotesk for body copy, navigation, buttons, and tabular numerals (`font-variant-numeric: tabular-nums`).
- **Removed Fonts:** `Barlow Condensed`, `Plus Jakarta Sans`, and `JetBrains Mono` are explicitly excluded to avoid heavy bodybuilding compression and unnecessary monospace labels.

#### Fluid Type Scale

| Role | Font | Fluid Size (`clamp`) | Line Height | Letter Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display (`H1`) | Inter Tight 500–600 | `clamp(3.25rem, 8.2vw, 8.5rem)` (`52px–136px`) | `0.96` | `-0.045em` | `none` (Sentence case) |
| Section Display (`H2`) | Inter Tight 500–600 | `clamp(2.25rem, 4.8vw, 4.5rem)` (`36px–72px`) | `1.00` | `-0.04em` | `none` (Sentence case) |
| Subsection (`H3`) | Inter Tight 500 | `clamp(1.375rem, 2.2vw, 2rem)` (`22px–32px`) | `1.10` | `-0.025em` | `none` (Sentence case) |
| Lead / Manifesto | Inter 400 | `clamp(1.125rem, 1.5vw, 1.375rem)` (`18px–22px`) | `1.50` | `-0.01em` | `none` |
| Body Copy | Inter 400 | `clamp(1rem, 1.05vw, 1.0625rem)` (`16px–17px`) | `1.60` | `0` | `none` |
| UI / Nav / Button | Inter 500 | `0.875rem` (`14px`) | `1.0` | `-0.01em` | `none` (Sentence case) |
| Eyebrow / Index | Inter 500 | `0.75rem` (`12px`) | `1.2` | `0.04em` | `none` (Sentence case) |

### 2.3 Spacing, Grid & Geometry

- **Base Unit:** `8px` (`0.5rem`).
- **Container Max Width:** `1440px` centered.
- **Grid Breakpoints:**
  - **Desktop (`>= 1024px`):** 12 columns, `24px` gutter, `48px` outer horizontal padding.
  - **Tablet (`768px – 1023px`):** 8 columns, `20px` gutter, `32px` outer horizontal padding.
  - **Mobile (`< 768px`):** 4 columns, `16px` gutter, `20px` outer horizontal padding.
- **Vertical Section Rhythm:**
  - Desktop: `128px` (`8rem`) top/bottom section padding (`160px` for Brand Intro & Visit Studio).
  - Tablet: `96px` (`6rem`) top/bottom padding.
  - Mobile: `72px` (`4.5rem`) top/bottom padding.
- **Border Radius:** Strictly architectural (`0px` on containers/dividers/images; `2px` maximum on buttons). No `8px+` rounded SaaS cards.
- **Elevation:** Zero `box-shadow` glows or drop shadows. Depth is communicated exclusively through `#101010` → `#1A1A1A` → `#292929` tonal stepping and `1px` hairlines.

### 2.4 Interactive Controls & States

| Element | Default State | Hover / Active State | Focus-Visible State |
| :--- | :--- | :--- | :--- |
| **Primary CTA** | Fill `#B8E986`, Ink `#101010`, `16px 32px` padding, `2px` radius | Fill `#CBEF9E`, subtle `translateY(-1px)` (`150ms cubic-bezier(0.2, 0, 0, 1)`) | `2px solid #B8E986` outline with `3px` offset on `#101010` |
| **Secondary CTA** | Transparent fill, `1px solid rgba(244,244,239,0.30)`, Ink `#F4F4EF` | Border `#F4F4EF`, fill `rgba(244,244,239,0.06)` | `2px solid #B8E986` outline with `3px` offset |
| **Nav / Text Link** | `#F4F4EF` (or `#A8A8A2`), `0px` underline | `#F4F4EF` with `1px` `#B8E986` bottom rule animating left-to-right | `2px solid #B8E986` outline with `4px` offset |
| **Facility Index Row** | `1px` bottom hairline, `#101010` background | Background `#1A1A1A`, index numeral shifts `#73736E` → `#B8E986` | Full-row `1px solid #B8E986` inset outline |

### 2.5 Iconography, Emoji & Editorial Copy Discipline
- **Zero Emojis:** Emojis are strictly prohibited anywhere in the website UI—including headings, buttons, navigation, membership plans, facility descriptions, and footer.
- **Functional-Only Icons (Lucide React):** Use Lucide React icons exclusively where they serve a clear functional purpose (e.g., mobile menu toggle, directional navigation arrows, map/location trigger). Never add decorative icons next to facility rows, headings, or pricing items.
- **Icon Consistency:** Maintain uniform sizing (`16px` inline with UI text, `20px` standalone controls) and consistent stroke weight (`strokeWidth={1.5}`) across all Lucide icons.
- **Editorial Copy Restraint:** Avoid generic motivational clichés, excessive exclamation marks, and unnecessary status/feature badges. Let typography, photography, negative space, composition, and scroll-driven motion carry the industrial-editorial visual identity.

---

## 3. Signature Hero Section — Scroll-Driven Squat Rack Zoom

### 3.1 Asset Specification
- **Verified Asset Path:** `public/images/hero-squat-rack.png` (16:9 symmetrical composition showing a matte black squat rack, knurled steel barbell, dual `20 KG` bumper plates with lime-green accents, lime J-cups, and a centered `// FITNESS STUDIO` wall mark).
- **Technical Constraint:** Single `<img>` element only. **No** background video, **no** GIFs, **no** image sequences, **no** image switching, **no** WebGL/3D canvas.

### 3.2 Pinning & Scroll Architecture (Authoritative Spec: `MOTION.md`)
- **Single-Owner GSAP Pinning:** GSAP `ScrollTrigger` (`pin: true`, `pinSpacing: true`, `scrub: 0.6`) exclusively owns pinning on the `100svh` `.hero-stage` (`end: "+=140%"` desktop, `"+=110%"` tablet, `"+=90%"` mobile).
- **No Conflicting Sticky/Wrapper CSS:** Do **not** use CSS `position: sticky` or a manual `240vh` outer `.hero-track` wrapper on the hero.
- **Native Scroll:** Uses native browser scroll position mapped to `0%–100%` progress—**no scroll hijacking**, no wheel-event blocking, and no Lenis smooth-scroll dependency in MVP.
- **GPU-Only Transform Rule:** Animate exclusively `transform` (`scale`, `xPercent`, `yPercent` / `translate3d`) on the `<img>` and `opacity` / `transform` on text/scrim layers. Never animate `width`, `height`, `top`, `left`, or `object-position` directly during scroll.

### 3.3 Scroll Progress Keyframes (`0% → 100%`)

| Progress | Visual Stage | `<img>` Scale | `<img>` Translation (`xPercent`, `yPercent`) | Framing, Typography & Scrim Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **`0%`** | **Establishing Wide** | `1.00` | `(0%, 0%)` | Full symmetrical squat rack, numbered uprights, both `20 KG` plate stacks, and ambient green wall strips visible. Asymmetric Swiss editorial overlay anchors `Stronger.\nEvery day.`, Nalasopara East location line, and `Visit the Studio` CTA in the lower-left band without obscuring the barbell. |
| **`25%`** | **Gradual Approach** | `1.25` | `(-6%, 0.5%)` | Camera approaches barbell shaft and uprights. Scroll cue fades (`opacity: 1 → 0` by `12%`). Hero headline & CTAs begin controlled exit (`opacity: 1 → 0.35`, `y: 0 → -12px`). |
| **`50%`** | **Barbell & Plate Convergence** | `1.65` | `(-14%, 1.5%)` | Tracks right along the knurling toward the lime J-cup and right-side `20 KG` bumper plate. Headline & CTAs fully cleared (`opacity: 0, y: -24px` by `38%`) so text never collides with high-detail steel. |
| **`75%`** | **Plate & Collar Focus** | `2.10` | `(-20%, 2.0%)` | Tight framing on the `20 KG` plate rim, collar, and J-cup; minor upright-number artifacts exit frame. Darkening scrim ramps (`opacity: 0.35 → 0.78`). |
| **`100%`** | **Peak Tension & Handoff** | `2.45` | `(-24%, 2.0%)` | Peak macro tension on loaded plate & steel collar. Scrim reaches `rgba(16,16,16,0.98)` for a seamless, zero-cut handoff into Section 3 (Brand Introduction). |

### 3.4 Hero Content & Placement (`0%`)
- **Asymmetric Composition:** Left-aligned editorial column in the lower-left safe zone (`bottom: 8%–10%`) so the horizontal barbell shaft and `20 KG` bumper plates remain unobstructed across the center and right of the frame.
- **Location Line:** `Nalasopara East, Maharashtra` (`13px` Inter 500, `#B8E986`).
- **Headline (`H1`):**
  `Stronger.`
  `Every day.`
  (`Inter Tight 500`, `clamp(3.25rem, 8.2vw, 8.5rem)`, `line-height: 0.96`, `letter-spacing: -0.045em`, `#F4F4EF`).
- **Primary CTA:** `Visit the Studio` (`#B8E986` fill, `#101010` ink, `Inter 500`) + understated secondary link `View memberships`.
- **Scroll Cue:** Minimal bottom-right vertical hairline (`1px × 32px`, `#F4F4EF` at `35%` opacity) — fades out smoothly on scroll (`0%–12%`).

---

## 4. Section-by-Section Art Direction

### Section 1: Minimal Premium Navigation
- **Structure:** Fixed single-row bar (`height: 68px` desktop, `56px` mobile) integrated cleanly into the hero.
- **States:**
  - *Over Hero (`p < 0.05`):* Transparent background with subtle top readability gradient (`rgba(16,16,16,0.55)` → transparent).
  - *Scrolled (`p >= 0.05`):* `rgba(16, 16, 16, 0.94)` with `1px solid rgba(244,244,239,0.10)` bottom hairline.
- **Content (Clean & Understated):**
  - Left: `FITNESS STUDIO` typographic wordmark (`Inter Tight 600`, `16px`, `letter-spacing: -0.02em`, `#F4F4EF` — zero icons or decorative slashes).
  - Right (Desktop): 4 restrained sentence-case links (`Facilities`, `Coaching`, `Pricing`, `Visit`) in `Inter 400–500` + 1 understated `Visit the Studio` CTA (`#B8E986` fill, `#101010` ink, `Inter 500`).
  - Mobile (`< 768px`): Wordmark left (`FITNESS` off-white, `STUDIO` `#B8E986`), solid `bg-obsidian/90` navbar bar with `1px` bottom hairline so scrolled content never overlaps the header, clean `Menu` / `Close` toggle right. Opens a full-screen `#101010` drawer with `Inter Tight 500` links (`26px`, sentence case, `1px` hairline separators, `>= 44px` touch targets) and prominent `Visit the Studio` CTA.

### Section 2: Immersive Squat Rack Hero
- Specified in full in **Section 3** above.

### Section 3: Brand Introduction
- **Purpose:** Establish *who* FITNESS STUDIO is and *why* it exists in Nalasopara East—premium training standards open to everyone.
- **Layout:** Asymmetric 12-column editorial split on `#101010`.
  - **Left (Cols 1–4):** Section index `01 / THE STANDARD` + oversized condensed display statement (`PREMIUM FITNESS. BUILT FOR EVERYONE.`).
  - **Right (Cols 6–12):** Editorial manifesto (2 short paragraphs max, `18px–22px` body copy, `max-width: 58ch`, `#A8A8A2` with key phrases in `#F4F4EF`).
- **Copy Guardrail:** Emphasize disciplined equipment, welcoming coaching, and structured recovery in Nalasopara East. **Zero** fake member counts, **zero** fabricated awards or founding dates.

### Section 4: Training and Facilities Experience
- **Purpose:** Showcase all 7 confirmed facilities without using a generic SaaS card grid.
- **Layout:** **Architectural Facility Index** on `#101010` with `#1A1A1A` hover states—structured as 7 crisp, full-width horizontal rows separated by `1px solid rgba(244,244,239,0.12)` hairlines.
- **Row Anatomy (Desktop 12-col):**
  - Col 1: Index (`01` through `07`, `Barlow Condensed 600`, `#73736E`, turns `#B8E986` on hover/focus).
  - Cols 2–6: Facility Title (`Barlow Condensed 700`, `28px–40px`, uppercase, `#F4F4EF`).
  - Cols 7–11: Concise 1–2 line functional description (`16px`, `#A8A8A2`).
  - Col 12: Category tag (`TRAINING` / `COACHING` / `RECOVERY`, `11px` Mono).
- **Confirmed Facilities (All 7 Required):**
  1. `01` — **Strength & Weight Training** (`TRAINING`): Free weights, squat racks, plate-loaded machines, and progressive overload zones.
  2. `02` — **Cardio** (`TRAINING`): Dedicated endurance conditioning floor for stamina, heart health, and metabolic work.
  3. `03` — **CrossFit & Functional Training** (`TRAINING`): Open turf and functional rigs built for athletic movement, agility, and high-output conditioning.
  4. `04` — **Personal Training** (`COACHING`): Structured 1-on-1 coaching focused on form, consistency, and measurable progression.
  5. `05` — **Weight Loss Programs** (`COACHING`): Guided fat-loss programming combining structured training volume and sustainable habits.
  6. `06` — **Diet & Nutrition Guidance** (`COACHING`): Practical, everyday nutrition frameworks tailored to your training schedule and goals.
  7. `07` — **Steam & Sauna** (`RECOVERY`): Dedicated post-training heat recovery to unwind, restore circulation, and reset.

### Section 5: Personal Training and Nutrition Guidance
- **Purpose:** Highlight the human coaching pillar—bridging training, weight loss, and nutrition so beginners feel supported and lifters break plateaus.
- **Layout:** 2-column sticky editorial layout on `#1A1A1A` (subtle tonal shift from `#101010`).
  - **Left Column (Cols 1–5, `position: sticky; top: 96px` on desktop):**
    - Eyebrow: `02 / COACHING & GUIDANCE`
    - Headline: `TRAINING IS HALF THE EQUATION.`
    - Supporting line: Clear invitation to speak with a coach in person at the Nalasopara East studio.
    - CTA: Secondary outline button (`TALK TO A COACH IN STUDIO`).
  - **Right Column (Cols 7–12):** 3 stacked editorial blocks separated by `1px` hairlines (`padding: 32px 0`):
    1. **Personal Training:** Technique-first coaching adapted to your starting point—whether day one or year five.
    2. **Weight Loss Programs:** Realistic, structured programming without crash routines or gimmicks.
    3. **Diet & Nutrition Guidance:** Actionable meal structure built around Indian home cooking and daily routines.
- **Anti-Slop Guardrail:** No fake trainer bios, no fabricated certifications, no stock-photo before/after claims.

### Section 6: Membership Pricing
- **Purpose:** Present transparent, zero-surprise membership pricing in INR (`₹`) while honoring exact plan inclusions.
- **Layout:** Clean **2-Group Editorial Pricing Ledger** on `#101010` (avoiding 5 identical rounded SaaS cards):
  - **Top Header:** `03 / MEMBERSHIP` + `STRAIGHTFORWARD PLANS. NO HIDDEN TIERS.`
  - **Group A — Monthly Plans (2-column split on `#292929` surface blocks, `1px` hairline border):**
    - **Monthly — Gym Only:** `₹1,000` `/ month` — Full access to strength & weight training floor.
    - **Monthly — Gym + Cardio:** `₹1,500` `/ month` — Full strength floor access + dedicated cardio zone. *(Highlighted with subtle `2px` top `#B8E986` accent rule—not a glowing badge).*
  - **Group B — Extended Duration Plans (3-column architectural ledger separated by `1px` vertical hairlines on `#1A1A1A`):**
    - **Quarterly:** `₹2,000` `/ 3 months`
    - **Half-Yearly:** `₹4,000` `/ 6 months`
    - **Yearly:** `₹7,000` `/ 12 months`
  - **Mandatory Inclusion Clarity Note (Placed directly below Group B in `14px` `#A8A8A2`):**
    - *"Cardio access is explicitly included in the Monthly Gym + Cardio plan (₹1,500). Please confirm cardio add-ons and full facility inclusions for Quarterly, Half-Yearly, and Yearly plans directly at the studio desk."*
  - **Section CTA:** `JOIN AT THE STUDIO` (scrolls to Section 7 Visit Our Studio).

### Section 7: Visit Our Studio
- **Purpose:** Primary conversion engine—convert digital interest into a physical walk-in at Nalasopara East.
- **Layout:** Full-width architectural split container on `#292929` (`padding: 64px` desktop, `32px` mobile) with `1px solid rgba(244,244,239,0.16)` border.
  - **Left (Cols 1–7):**
    - Eyebrow: `04 / VISIT THE STUDIO`
    - Headline (`H2`): `STEP ONTO THE FLOOR.`
    - Copy: Invite visitors to tour the squat racks, functional zone, and steam & sauna in person before signing up.
    - Primary CTA: `GET DIRECTIONS` (`#B8E986` fill, `#101010` ink) + Secondary CTA: `WALK IN FOR A TOUR`.
  - **Right (Cols 8–12):** Structured Studio Details Ledger (`1px` hairline rows):
    - **Location:** `Nalasopara East, Maharashtra, India`
    - **Street Address:** `[Exact Street Address — To Be Added]`
    - **Studio Hours:** `[Opening Hours — To Be Added]`
    - **Phone / WhatsApp:** `[Contact Number — To Be Added]`
- **Anti-Slop Guardrail:** Placeholders must remain clearly labeled until the business owner supplies verified details—never invent a street name, phone number, or opening hours.

### Section 8: Minimal Footer
- **Layout:** Single restrained band on `#101010` with `1px solid rgba(244,244,239,0.12)` top border (`padding: 40px 0`).
- **Content:**
  - Top row: `FITNESS STUDIO` wordmark + `STRONGER STARTS HERE.` left; 4 compact anchor links right.
  - Bottom row: `Nalasopara East, Maharashtra, India` left; `© 2026 FITNESS STUDIO. All rights reserved.` right (`12px`, `#73736E`).

---

## 5. Responsive Behavior & Accessibility

### 5.1 Responsive Breakpoint Rules
- **Desktop (`>= 1024px`):** Full 12-col grid, sticky left coaching column, 3-col extended pricing ledger, horizontal nav.
- **Tablet (`768px – 1023px`):** 8-col grid, Hero `ScrollTrigger` pin distance `+=110%` with `scale` capped at `2.05x` (`xPercent: -18%`), Coaching section stacks cleanly (`position: static`), Monthly plans stay 2-col, Extended plans stack or use 3-col compact ledger.
- **Mobile (`< 768px`):** 4-col grid, `>= 44px` touch targets on all buttons/links, Hero `object-[74%_50%]` framing keeping barbell, lime J-cup, and right `20 KG` plate visible at `0%` with `ScrollTrigger` pin distance `+=90%` (`scale: 1.00 → 1.80`, `transformOrigin: 68% 49%`), Facility Index auto-expanding active discipline on scroll with `1px` horizontal dividers, Pricing ledger stacking vertically.

### 5.2 Accessibility & Motion Safety
- **Contrast:** Every text/background pair meets or exceeds WCAG 2.1 AA (`>= 4.5:1` for body text, `>= 3.0:1` for large display text and UI borders).
- **Keyboard Navigation:** Logical DOM order matching visual flow; visible `2px solid #B8E986` focus ring (`3px` offset) on all interactive elements; Escape key closes mobile nav drawer and returns focus to toggle button.
- **Semantic Landmarks:** `<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<footer>`, and single `<h1>` in the hero.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - GSAP `ScrollTrigger` hero pinning and scroll-reveal tweens are disabled; hero renders as a static `100svh` frame at `scale(1.0)` with full headline, CTA, and readable gradient scrim visible immediately.
  - All hover transitions and scroll-reveal animations reduce to instant or `0.01ms` opacity fades.

---

## 6. Anti-AI-Slop & Visual Quality Acceptance Criteria

Implementation is **rejected** if any of the following fail:

1. **Zero SaaS Tropes:** No rounded-xl/2xl card grids, no gradient blobs, no glowing neon button shadows, no glassmorphic floating cards.
2. **Hero Asset & Animation Fidelity:** Uses `public/images/hero-squat-rack.png` as a single `<img>` with scroll-driven GPU `transform` zoom + focal shift; zero video, GIFs, image sequences, or 3D libraries; zero scroll hijacking (`wheel` event never `preventDefault()`ed).
3. **Typography & Contrast:** `Inter Tight` (weights `500–600`, `-0.045em` tracking, sentence case) + `Inter` (weights `400–500`) loaded properly; hero headline remains legible over the barbell scene at `0%` and clears cleanly before intersecting high-detail steel. Zero excessive uppercase or unnecessary monospace labels.
4. **Data & Pricing Integrity:** All 7 confirmed facilities are present; all 5 pricing tiers match exact INR amounts (`₹1,000`, `₹1,500`, `₹2,000`, `₹4,000`, `₹7,000`); cardio is **not** assumed included in Quarterly, Half-Yearly, or Yearly plans.
5. **Truthfulness:** Zero fabricated testimonials, member counts, trainer credentials, street addresses, phone numbers, or opening hours.
6. **Zero Emojis & Functional-Only Icons:** Zero emojis anywhere in the UI; Lucide React icons used strictly for functional controls at consistent sizes (`16px`/`20px`) and stroke width (`1.5`), with zero decorative icons.
7. **Editorial Copy Restraint:** Zero generic motivational copy, zero excessive exclamation marks, and zero unnecessary badges; identity is established through typography, photography, composition, and scroll-driven motion.
8. **Performance:** Scroll-zoom maintains smooth 60fps on mid-range laptops and mobile devices (compositor-only `transform` and `opacity` changes, no layout thrashing).
