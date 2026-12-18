# MOTION.md — FITNESS STUDIO Choreography & Scroll Architecture

> **Project:** FITNESS STUDIO — Single-Page Marketing Website  
> **Location:** Nalasopara East, Maharashtra, India  
> **Authoritative Specs:** [DESIGN.md](./DESIGN.md) | [PRD.md](./PRD.md)  
> **Hero Asset Verified:** `public/images/hero-squat-rack.png` (`1,835,739` bytes, 16:9 composition)  
> **Status:** Pre-implementation Motion Specification (No application code or dependencies initialized)

---

## 1. Motion Philosophy & Architectural Decisions

### 1.1 Core Thesis
Motion at FITNESS STUDIO communicates **mechanical weight, precision, and restraint**—like loading calibrated steel plates onto a barbell. Every transition exists to guide spatial focus or establish hierarchy. When scrolling stops, all motion settles cleanly with zero autonomous idle loops.

### 1.2 Pinning Strategy (Single-Owner Rule)
- **Chosen Strategy:** **GSAP `ScrollTrigger` Pinning (`pin: true`, `pinSpacing: true`)** on the `100svh` `.hero-stage` container.
- **Conflict Resolution:** **Do NOT** combine CSS `position: sticky` or a manual `240vh` outer wrapper with GSAP `pin: true`. GSAP `ScrollTrigger` automatically generates and manages the `.pin-spacer` height (`end: "+=140%"` desktop / `"+=90%"` mobile), eliminating sticky-inside-pin conflicts, `overflow: hidden` ancestor bugs, and viewport-resize jumps.

### 1.3 Lenis Smooth Scroll Decision
- **Decision:** **Omit Lenis in MVP** (native browser scrolling + GSAP `ScrollTrigger` `scrub: 0.6`).
- **Rationale:** Native scrolling paired with `scrub: 0.6` already provides weighted, 60fps inertial smoothing on the hero timeline without altering native trackpad/touch momentum, avoiding `ScrollTrigger` proxy desync, and preventing any perception of scroll hijacking.

---

## 2. Signature Hero Scroll-Driven Zoom (`public/images/hero-squat-rack.png`)

### 2.1 Strict Technical Constraints
- Single continuous `<img>` element (`public/images/hero-squat-rack.png`, `object-fit: cover`, `object-position: 50% 50%`).
- **Prohibited:** Background video, GIFs, image sequences, image switching, automatic idle zoom, or WebGL/3D rendering.
- **Compositor-Only Rule:** Animate exclusively `transform` (`scale`, `xPercent`, `yPercent` / `translate3d`) and `opacity`. Never animate `width`, `height`, `top`, `left`, or `object-position`.

### 2.2 Focal-Point Calibration (Grounded in Image Composition)
In `public/images/hero-squat-rack.png`:
- The horizontal knurled barbell runs at `y ≈ 49%`.
- The `// FITNESS STUDIO` wall mark sits centered at `x ≈ 50%, y ≈ 34%`.
- The loaded `20 KG` bumper plates and lime J-cups sit symmetrically at `x ≈ 23%` (left) and `x ≈ 76%` (right) along `y ≈ 49%`.

Zooming straight into `(50%, 50%)` would push the camera into the dark background wall. Instead, using `transformOrigin: "50% 50%"`, the timeline combines `scale` with a deliberate horizontal translation (`xPercent`) so the camera tracks along the barbell shaft and locks onto the **right-side `20 KG` bumper plate, steel collar, and lime J-cup (`x ≈ 76%, y ≈ 49%`)**.

### 2.3 Desktop Scroll Timeline (`>= 1024px`, `end: "+=140%"`, `scrub: 0.6`)

| Progress | `<img>` Scale | `<img>` Translation (`xPercent`, `yPercent`) | Visual Framing | Typography & Scrim Choreography |
| :--- | :--- | :--- | :--- | :--- |
| **`0%`** | `1.00` | `(0%, 0%)` | Full symmetrical squat rack, both `20 KG` plate stacks, ambient green wall strips. | Location line, `Stronger.\nEvery day.` (`H1`), and CTAs at `opacity: 1, y: 0` in the lower-left editorial band over a subtle bottom scrim. Scroll cue visible. |
| **`25%`** | `1.25` | `(-6%, 0.5%)` | Gradual camera approach; barbell shaft and uprights enlarge. | Scroll cue fades (`opacity: 1 → 0` by `12%`). Hero headline & CTAs begin controlled exit (`opacity: 1 → 0.35`, `y: 0 → -12px`). |
| **`50%`** | `1.65` | `(-14%, 1.5%)` | Camera tracks right along the knurling toward the lime J-cup and `20 KG` plate. | Headline & CTAs fully cleared (`opacity: 0, y: -24px` by `38%`) so text never collides with high-detail steel. |
| **`75%`** | `2.10` | `(-20%, 2.0%)` | Tight framing on the `20 KG` plate rim, collar, and J-cup; minor upright-number artifacts exit frame. | Darkening scrim ramps smoothly (`opacity: 0.35 → 0.78`) to prepare contrast for handoff. |
| **`100%`** | `2.45` | `(-24%, 2.0%)` | Peak macro tension on the loaded plate & steel collar. | Scrim reaches `rgba(16,16,16,0.98)` for a seamless, zero-cut handoff into Section 3 (Brand Introduction). |

### 2.4 Mobile & Tablet Scroll Timeline (`< 1024px`)
- **Tablet (`768px – 1023px`):** `end: "+=110%"`, `scale: 1.00 → 2.05`, `xPercent: 0% → -18%`.
- **Mobile (`< 768px`):** Initial framing uses `object-position: 74% 50%` so the barbell shaft, lime J-cup, and right-side `20 KG` plate are immediately visible in portrait viewports (`360px–430px`) at `0%`. Scroll timeline uses `end: "+=90%"`, `transformOrigin: "68% 49%"`, `scale: 1.00 → 1.80`, `xPercent: 0% → -4%`.
- **Reverse Scroll:** `scrub: 0.6` reverses every property 1:1 when scrolling upward.

---

## 3. Typography & Non-Scroll Motion

- **Hero Headline & CTA:** Uses clean block-level `opacity` + `translateY` (`y: 0 → -24px`, `ease: "none"` within scrubbed timeline). **No** character-by-character splitting, **no** random letter staggers, **no** bounce/elastic presets.
- **Section Headings (`H2`):** Single-trigger entrance (`once: true`, `start: "top 85%"`) using `y: 20px → 0`, `opacity: 0 → 1`, `duration: 0.55s`, `ease: "power3.out"`.
- **CTA & Link Hover:** CSS transitions (`150ms cubic-bezier(0.2, 0, 0, 1)`), subtle `translateY(-1px)` on primary button, `scaleX(0 → 1)` left-to-right hairline underline on text links.

---

## 4. Section-by-Section Motion Plan

| Section | Motion Behavior | Trigger / Timing | Restraint Rule |
| :--- | :--- | :--- | :--- |
| **1. Navigation** | Transparent over hero (`p < 0.05`) transitions to `rgba(16,16,16,0.94)` + `1px` bottom border. Mobile drawer uses `opacity` + `translateY(-8px → 0)`. | Scroll threshold `48px` (`200ms ease-out`). | No shrinking logo gimmicks; `scroll-margin-top: 80px` on all target sections. |
| **2. Hero** | GSAP `ScrollTrigger` pinned zoom + focal shift (`Section 2` above). | `scrub: 0.6`, `pin: true`. | Single `<img>`; zero idle motion when scroll stops. |
| **3. Brand Introduction** | Left display statement & right manifesto fade up sequentially (`0.08s` stagger). | `start: "top 82%"`, `once: true`. | No parallax on body copy; crisp editorial arrival. |
| **4. Facility Index (`01–07`)** | Subtle staggered row reveal (`0.05s` per row). **Scroll-driven activation** updates the desktop sticky preview (`opacity: 0.55 → 1`, `scale: 1.015 → 1`) and expands/collapses the mobile facility image via CSS `grid-template-rows` with hysteresis (`start: "top 56%"`, `end: "bottom 44%"`) and debounced `ScrollTrigger.refresh()`. | `start: "top 52%"` (desktop) / `"top 56%"` (mobile); `once: true` for row entrance. | Zero timed auto-cycling; manual click/keyboard selection preserved; reduced motion disables auto-activation. |
| **5. Coaching & Nutrition** | Desktop (`>= 1024px`): CSS `position: sticky; top: 96px` on left column while right 3 pillars scroll naturally. | Native CSS sticky (no GSAP pin needed here). | Disables (`position: static`) below `1024px`. |
| **6. Membership Pricing** | Subtle reveal on Group A & Group B ledger blocks (`y: 16px → 0`, `opacity: 0 → 1`). | `start: "top 82%"`, `once: true`. | No pulsing badges or number-counter animations on `₹` prices. |
| **7. Visit Our Studio** | Clean entrance on the `#292929` split container (`opacity: 0 → 1`, `duration: 0.5s`). | `start: "top 85%"`, `once: true`. | Zero distracting motion around address/CTA conversion area. |
| **8. Footer** | **Static.** No entrance animation. | Always visible at `opacity: 1`. | Prevents footer flicker at bottom of page. |

---

## 5. Motion Tokens

```ts
export const MOTION_TOKENS = {
  hero: {
    desktop: { pinDistance: "+=140%", scrub: 0.6, scaleMax: 2.45, xPercentMax: -24, yPercentMax: 2 },
    tablet:  { pinDistance: "+=110%", scrub: 0.6, scaleMax: 2.05, xPercentMax: -18, yPercentMax: 1.5 },
    mobile:  { pinDistance: "+=90%",  scrub: 0.5, scaleMax: 1.80, xPercentMax: -12, yPercentMax: 0 },
    transformOrigin: "50% 50%",
    textExitRange: [0.15, 0.38],
    scrimRampRange: [0.60, 1.00],
  },
  reveal: {
    duration: 0.55,
    ease: "power3.out",
    yOffset: 20,
    stagger: 0.06,
    triggerStart: "top 82%",
  },
  ui: {
    durationFast: "150ms",
    durationBase: "220ms",
    easeStandard: "cubic-bezier(0.2, 0, 0, 1)",
  },
} as const;
```

---

## 6. Mobile, Accessibility & Performance

### 6.1 `gsap.matchMedia()` & Reduced Motion
All GSAP animations must be initialized inside `gsap.matchMedia()` within `useEffect` / `useLayoutEffect`:
- **`(prefers-reduced-motion: reduce)`:** Skip `ScrollTrigger` hero pinning and all scroll-reveal tweens. Render the hero as a static `100svh` frame at `scale(1)` with full headline, CTA, and readable gradient scrim visible immediately.
- **`(min-width: 1024px)`:** Desktop hero pin distance (`+=140%`) and `scaleMax: 2.45`.
- **`(max-width: 1023px)`:** Tablet/mobile reduced pin distances and capped scale values.

### 6.2 React Lifecycle & Resize Recalculation
- Wrap all component animations in `gsap.context()` (or `gsap.matchMedia()`), returning `() => mm.revert()` in the `useEffect` cleanup function to prevent memory leaks and React 18 StrictMode double-mount bugs.
- Call `ScrollTrigger.refresh()` after hero image `onLoad` and `document.fonts.ready` so pin-spacer heights match final typography metrics.
- Apply `will-change: transform` **only** to the hero `<img>` and scrim layer during active scroll; avoid `will-change` on static sections.

---

## 7. Motion Acceptance Criteria

1. **Same-Image Scroll Zoom:** Hero uses `public/images/hero-squat-rack.png` as a single `<img>` with GPU `transform` zoom; zero video, GIFs, image sequences, or 3D.
2. **Accurate Focal-Point Positioning:** At `100%` hero scroll progress, the camera frames the right `20 KG` bumper plate, collar, and lime J-cup—never empty wall space.
3. **Bidirectional Reverse:** Scrolling upward reverses zoom, focal translation, text opacity, and scrim cleanly 1:1.
4. **No Pinning Conflicts or Blank Gaps:** GSAP `pin: true` runs without CSS `position: sticky` on the hero; no blank gap appears below the hero or during viewport resize.
5. **Native Scroll & 60fps:** Zero `wheel` `preventDefault()` hijacking; compositor-only transforms maintain smooth 60fps on mid-range laptops and mobile.
6. **Reduced Motion & Functional Nav:** `prefers-reduced-motion: reduce` renders all content immediately at full opacity; all nav links scroll accurately to sections with `scroll-margin-top` clearance.
