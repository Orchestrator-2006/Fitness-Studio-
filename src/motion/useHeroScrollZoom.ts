import { useEffect, type RefObject } from 'react';
import { gsap, MOTION_TOKENS, ScrollTrigger } from './gsapConfig';

interface HeroZoomRefs {
  stageRef: RefObject<HTMLElement | null>;
  imageRef: RefObject<HTMLImageElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
  scrollCueRef: RefObject<HTMLDivElement | null>;
  scrimRef: RefObject<HTMLDivElement | null>;
}

export function useHeroScrollZoom({
  stageRef,
  imageRef,
  contentRef,
  scrollCueRef,
  scrimRef,
}: HeroZoomRefs) {
  useEffect(() => {
    const stage = stageRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const scrollCue = scrollCueRef.current;
    const scrim = scrimRef.current;

    if (!stage || !image || !content || !scrim) return;

    const mm = gsap.matchMedia();

    const buildHeroTimeline = (
      pinDistance: string,
      scrub: number,
      scaleMax: number,
      xPercentMax: number,
      yPercentMax: number,
      transformOrigin: string
    ) => {
      gsap.set(image, {
        scale: 1,
        xPercent: 0,
        yPercent: 0,
        transformOrigin,
        force3D: true,
      });
      gsap.set(content, { opacity: 1, y: 0 });
      gsap.set(scrim, { opacity: 0 });
      if (scrollCue) gsap.set(scrollCue, { opacity: 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: pinDistance,
          pin: true,
          pinSpacing: true,
          scrub,
          invalidateOnRefresh: true,
        },
      });

      // Calibrated keyframes: 0% -> 25% -> 50% -> 75% -> 100%
      tl.to(
        image,
        {
          scale: 1 + (scaleMax - 1) * 0.172,
          xPercent: xPercentMax * 0.25,
          yPercent: yPercentMax * 0.25,
          duration: 0.25,
        },
        0
      )
        .to(
          image,
          {
            scale: 1 + (scaleMax - 1) * 0.448,
            xPercent: xPercentMax * 0.583,
            yPercent: yPercentMax * 0.75,
            duration: 0.25,
          },
          0.25
        )
        .to(
          image,
          {
            scale: 1 + (scaleMax - 1) * 0.759,
            xPercent: xPercentMax * 0.833,
            yPercent: yPercentMax,
            duration: 0.25,
          },
          0.5
        )
        .to(
          image,
          {
            scale: scaleMax,
            xPercent: xPercentMax,
            yPercent: yPercentMax,
            duration: 0.25,
          },
          0.75
        );

      if (scrollCue) {
        tl.to(scrollCue, { opacity: 0, duration: 0.12 }, 0);
      }

      tl.to(content, { opacity: 0, y: -24, duration: 0.23 }, 0.15);
      tl.to(scrim, { opacity: 0.98, duration: 0.4 }, 0.6);
    };

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(image, { scale: 1, xPercent: 0, yPercent: 0, clearProps: 'willChange' });
      gsap.set(content, { opacity: 1, y: 0 });
      gsap.set(scrim, { opacity: 0 });
      if (scrollCue) gsap.set(scrollCue, { opacity: 0 });
    });

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const { pinDistance, scrub, scaleMax, xPercentMax, yPercentMax } =
        MOTION_TOKENS.hero.desktop;
      buildHeroTimeline(
        pinDistance,
        scrub,
        scaleMax,
        xPercentMax,
        yPercentMax,
        MOTION_TOKENS.hero.transformOrigin
      );
    });

    mm.add(
      '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      () => {
        const { pinDistance, scrub, scaleMax, xPercentMax, yPercentMax } =
          MOTION_TOKENS.hero.tablet;
        buildHeroTimeline(
          pinDistance,
          scrub,
          scaleMax,
          xPercentMax,
          yPercentMax,
          MOTION_TOKENS.hero.transformOrigin
        );
      }
    );

    // Mobile portrait: object-[74%_50%] frames barbell + lime J-cup + right 20 KG plate at 0%;
    // transformOrigin '68% 49%' zooms cleanly into the 20 KG plate without drifting off-frame.
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const { pinDistance, scrub, scaleMax } = MOTION_TOKENS.hero.mobile;
      buildHeroTimeline(pinDistance, scrub, scaleMax, -4, 0, '68% 49%');
    });

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, [stageRef, imageRef, contentRef, scrollCueRef, scrimRef]);
}
