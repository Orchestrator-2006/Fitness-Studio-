import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FACILITIES } from '../../data/facilities';
import { gsap, ScrollTrigger } from '../../motion/gsapConfig';
import { useSectionReveal } from '../../motion/useSectionReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function FacilitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const previewImgRef = useRef<HTMLImageElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const isRefreshingRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFacility = FACILITIES[activeIndex] ?? FACILITIES[0];

  const activateFacility = (idx: number) => {
    if (activeIndexRef.current === idx) return;
    activeIndexRef.current = idx;
    setActiveIndex(idx);
  };

  useSectionReveal(sectionRef, {
    selector: '[data-facility-row]',
    yOffset: 12,
    stagger: 0.05,
    start: 'top 80%',
  });

  // Smooth desktop preview transition on active facility change
  useEffect(() => {
    const img = previewImgRef.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      img,
      { opacity: 0.55, scale: 1.015 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeIndex]);

  // Scroll-driven facility activation (desktop + hysteresis-guarded mobile)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        ScrollTrigger.create({
          trigger: row,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => activateFacility(idx),
          onEnterBack: () => activateFacility(idx),
        });
      });
    });

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        ScrollTrigger.create({
          trigger: row,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => {
            if (!isRefreshingRef.current) activateFacility(idx);
          },
          onEnterBack: () => {
            if (!isRefreshingRef.current) activateFacility(idx);
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Debounced ScrollTrigger refresh on mobile after expand/collapse settles
  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const timer = window.setTimeout(() => {
      isRefreshingRef.current = true;
      ScrollTrigger.refresh();
      window.setTimeout(() => {
        isRefreshingRef.current = false;
      }, 60);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section
      id="facilities"
      ref={sectionRef}
      aria-labelledby="facilities-heading"
      className="bg-obsidian py-28 md:py-36 lg:py-44 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="mb-16 md:mb-24 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="facilities-heading"
            eyebrow="02 — Training & Facilities"
            title="Seven disciplines under one roof."
          />
          <p className="max-w-sm text-sm md:text-base leading-relaxed text-chalk-muted">
            Scroll or select a discipline to inspect its dedicated space on the studio floor.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Architectural Numbered Index */}
          <div className="lg:col-span-7 border-t border-white/12">
            {FACILITIES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.index}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  data-facility-row
                  className={`relative border-b border-white/12 transition-colors duration-150 ${
                    isActive ? 'bg-elevated' : 'bg-transparent hover:bg-elevated/60'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-150 ${
                      isActive ? 'bg-volt' : 'bg-transparent'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => activateFacility(idx)}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1024) activateFacility(idx);
                    }}
                    onFocus={() => activateFacility(idx)}
                    aria-expanded={isActive}
                    className="group w-full text-left py-6 md:py-8 px-4 md:px-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-5 md:gap-8">
                        <span
                          className={`font-display text-sm md:text-base font-medium tabular-nums transition-colors duration-150 ${
                            isActive ? 'text-volt' : 'text-steel-grey group-hover:text-chalk-muted'
                          }`}
                        >
                          {item.index}
                        </span>
                        <h3 className="font-display text-2xl md:text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-chalk">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline text-xs font-medium text-chalk-muted">
                          {item.category}
                        </span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={`transition-transform duration-150 ${
                            isActive
                              ? 'text-volt translate-x-0.5 -translate-y-0.5'
                              : 'text-steel-grey group-hover:text-chalk'
                          }`}
                        />
                      </div>
                    </div>

                    <p className="mt-3 pl-9 md:pl-12 text-sm md:text-base leading-relaxed text-chalk-muted lg:hidden">
                      {item.description}
                    </p>
                  </button>

                  {/* Smooth CSS Grid expand/collapse for mobile/tablet active facility */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.2,0,0,1)] lg:hidden ${
                      isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-6 pl-13 md:px-6 md:pb-8 md:pl-18">
                        <figure className="overflow-hidden border border-white/12 bg-obsidian">
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <img
                              src={item.imageSrc}
                              alt={item.imageAlt}
                              width={1448}
                              height={1086}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-center"
                            />
                          </div>
                          <figcaption className="px-3 py-2 text-[11px] text-chalk-muted border-t border-white/10">
                            Illustrative facility visual
                          </figcaption>
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Architectural Preview Panel (Desktop) */}
          <aside
            aria-live="polite"
            className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 border border-white/12 bg-elevated"
          >
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian border-b border-white/12">
                <img
                  ref={previewImgRef}
                  src={activeFacility.imageSrc}
                  alt={activeFacility.imageAlt}
                  width={1448}
                  height={1086}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <span className="absolute bottom-3 left-4 bg-obsidian/85 px-2.5 py-1 text-[11px] text-chalk/80">
                  Illustrative facility visual
                </span>
              </div>
            </figure>

            <div className="p-8 md:p-10">
              <p className="mb-2 text-xs font-medium text-volt">
                {activeFacility.index} — {activeFacility.category}
              </p>
              <h4 className="font-display text-3xl font-medium tracking-[-0.03em] text-chalk mb-3">
                {activeFacility.title}
              </h4>
              <p className="text-base leading-relaxed text-chalk-muted">
                {activeFacility.description}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
