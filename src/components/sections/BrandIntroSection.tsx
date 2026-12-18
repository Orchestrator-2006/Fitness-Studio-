import { useRef } from 'react';
import { useSectionReveal } from '../../motion/useSectionReveal';

export function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef, { stagger: 0.08 });

  return (
    <section
      id="brand-intro"
      ref={sectionRef}
      aria-labelledby="brand-intro-heading"
      className="bg-obsidian py-28 md:py-40 lg:py-48 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-end pb-16 md:pb-24 border-b border-white/12">
          <div data-reveal className="lg:col-span-7">
            <p className="mb-5 text-[13px] font-medium tracking-[0.02em] text-volt">
              01 — The Standard
            </p>
            <h2
              id="brand-intro-heading"
              className="font-display text-[clamp(2.75rem,6vw,5.75rem)] font-medium leading-[0.96] tracking-[-0.045em] text-chalk"
            >
              Premium fitness,
              <br />
              <span className="text-chalk-muted">built for everyone.</span>
            </h2>
          </div>

          <div data-reveal className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm font-medium text-chalk-muted leading-relaxed">
              Nalasopara East, Maharashtra — A disciplined training environment
              designed for beginners and experienced lifters alike.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Visual + Manifesto Split */}
        <div className="pt-14 md:pt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-center">
          <div data-reveal className="lg:col-span-6">
            <figure className="relative overflow-hidden border border-white/12 bg-elevated">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/brand-floor.webp"
                  alt="Illustrative modern gym interior with dark steel racks and green accent lighting"
                  width={1586}
                  height={992}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-chalk-muted">
                <span>Illustrative studio concept</span>
                <span className="text-volt">Nalasopara East</span>
              </figcaption>
            </figure>
          </div>

          <div
            data-reveal
            className="lg:col-span-5 lg:col-start-8 space-y-6 text-base md:text-[19px] leading-[1.65] text-chalk-muted"
          >
            <p>
              <span className="text-chalk">FITNESS STUDIO</span> removes the
              noise of commercial gyms in favor of clarity and intent. Every
              zone is laid out for purposeful progression—free weights,
              conditioning, and structured recovery.
            </p>
            <p>
              Whether you are stepping under a barbell for the first time or
              refining years of consistent work, the floor is built to support
              steady, measurable progress.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
