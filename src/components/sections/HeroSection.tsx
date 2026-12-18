import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studio';
import { ScrollTrigger } from '../../motion/gsapConfig';
import { useHeroScrollZoom } from '../../motion/useHeroScrollZoom';
import { Button } from '../ui/Button';

export function HeroSection() {
  const stageRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);

  useHeroScrollZoom({
    stageRef,
    imageRef,
    contentRef,
    scrollCueRef,
    scrimRef,
  });

  return (
    <section
      id="hero"
      ref={stageRef}
      aria-label="FITNESS STUDIO Hero"
      className="relative h-[100svh] w-full overflow-hidden bg-obsidian"
    >
      <img
        ref={imageRef}
        src="/images/hero-squat-rack.png"
        alt="Matte black squat rack with loaded 20 KG barbell plates at FITNESS STUDIO"
        width={1920}
        height={1080}
        fetchPriority="high"
        decoding="async"
        onLoad={() => ScrollTrigger.refresh()}
        className="h-full w-full object-cover object-[74%_50%] md:object-center will-change-transform select-none"
      />

      {/* Natural bottom-left readability scrim leaving the barbell and plates clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-obsidian/30"
      />

      {/* Scroll-driven compression scrim for seamless transition into next section */}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-obsidian opacity-0"
      />

      {/* Asymmetric Swiss Editorial Overlay */}
      <div
        ref={contentRef}
        className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-10 md:px-8 md:pb-[clamp(4.5rem,10vh,7.5rem)] lg:px-12 lg:pb-[clamp(5.5rem,11.5vh,8.25rem)]"
      >
        <div className="max-w-3xl">
          <p className="mb-3 text-[13px] font-medium tracking-[0.02em] text-volt">
            {STUDIO_INFO.shortLocation}
          </p>
          <h1 className="font-display text-[clamp(3.25rem,8.2vw,8.5rem)] font-medium leading-[0.96] tracking-[-0.045em] text-chalk mb-5">
            {STUDIO_INFO.heroHeadlineLine1}
            <br />
            <span className="text-volt">{STUDIO_INFO.heroHeadlineLine2}</span>
          </h1>
          <p className="mb-8 max-w-md text-sm md:text-base font-normal leading-relaxed text-chalk/80">
            A space built for strength, movement and progress.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Button href="#visit" variant="primary" className="group">
              Visit the Studio
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Button>
            <a
              href="#pricing"
              className="text-sm font-medium tracking-[-0.01em] text-chalk/85 hover:text-chalk border-b border-white/25 hover:border-volt pb-1 transition-colors duration-150"
            >
              View memberships
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div
        ref={scrollCueRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-5 z-10 hidden md:flex items-center gap-3 md:right-8 lg:right-12"
      >
        <span className="text-xs font-normal tracking-[0.02em] text-chalk/65">
          Scroll to explore
        </span>
        <span className="h-6 w-px bg-chalk/35" />
      </div>
    </section>
  );
}
