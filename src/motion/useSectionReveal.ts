import { useEffect, type RefObject } from 'react';
import { gsap, MOTION_TOKENS } from './gsapConfig';

interface SectionRevealOptions {
  selector?: string;
  yOffset?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

export function useSectionReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: SectionRevealOptions = {}
) {
  const {
    selector = '[data-reveal]',
    yOffset = MOTION_TOKENS.reveal.yOffset,
    stagger = MOTION_TOKENS.reveal.stagger,
    duration = MOTION_TOKENS.reveal.duration,
    start = MOTION_TOKENS.reveal.triggerStart,
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targets = container.querySelectorAll<HTMLElement>(selector);
    if (targets.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(targets, {
        y: yOffset,
        opacity: 0,
        duration,
        stagger,
        ease: MOTION_TOKENS.reveal.ease,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start,
          once: true,
        },
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
    });

    return () => {
      mm.revert();
    };
  }, [containerRef, selector, yOffset, stagger, duration, start]);
}
