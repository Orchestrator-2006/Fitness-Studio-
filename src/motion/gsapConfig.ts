import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_TOKENS = {
  hero: {
    desktop: { pinDistance: '+=140%', scrub: 0.6, scaleMax: 2.45, xPercentMax: -24, yPercentMax: 2 },
    tablet: { pinDistance: '+=110%', scrub: 0.6, scaleMax: 2.05, xPercentMax: -18, yPercentMax: 1.5 },
    mobile: { pinDistance: '+=90%', scrub: 0.5, scaleMax: 1.8, xPercentMax: -12, yPercentMax: 0 },
    transformOrigin: '50% 50%',
    textExitRange: [0.15, 0.38] as const,
    scrimRampRange: [0.6, 1.0] as const,
  },
  reveal: {
    duration: 0.55,
    ease: 'power3.out',
    yOffset: 20,
    stagger: 0.06,
    triggerStart: 'top 82%',
  },
  ui: {
    durationFast: '150ms',
    durationBase: '220ms',
    easeStandard: 'cubic-bezier(0.2, 0, 0, 1)',
  },
} as const;

export { gsap, ScrollTrigger };
