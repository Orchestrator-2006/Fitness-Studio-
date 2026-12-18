import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studio';
import { useSectionReveal } from '../../motion/useSectionReveal';

export function VisitStudioSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef, {
    selector: '[data-visit-reveal]',
    yOffset: 14,
    stagger: 0.07,
    duration: 0.5,
    start: 'top 85%',
  });

  return (
    <section
      id="visit"
      ref={sectionRef}
      aria-labelledby="visit-heading"
      className="bg-volt text-obsidian py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 items-start">
          <div data-visit-reveal className="lg:col-span-7">
            <p className="mb-4 text-[13px] font-medium tracking-[0.02em] text-obsidian/75">
              05 — Visit the Studio
            </p>
            <h2
              id="visit-heading"
              className="font-display text-[clamp(2.75rem,6vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.045em] text-obsidian mb-6"
            >
              Step onto the floor.
            </h2>
            <p className="mb-8 max-w-lg text-base md:text-xl leading-relaxed text-obsidian/80">
              Walk in to tour the strength floor, functional zone, and steam &amp;
              sauna in person, and speak with our team about your training goals.
            </p>
            <div className="inline-flex items-center gap-2.5 bg-obsidian text-chalk px-6 py-3.5 text-sm font-medium tracking-[-0.01em] rounded-[2px]">
              <MapPin size={16} strokeWidth={1.5} aria-hidden="true" className="text-volt" />
              <span>{STUDIO_INFO.location}</span>
            </div>
          </div>

          {/* Structured Studio Details Ledger */}
          <div data-visit-reveal className="lg:col-span-5 border-t border-obsidian/20">
            <div className="border-b border-obsidian/20 py-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-obsidian/65">Location</span>
              <span className="text-base md:text-lg font-medium text-obsidian">
                {STUDIO_INFO.location}
              </span>
            </div>
            <div className="border-b border-obsidian/20 py-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-obsidian/65">Street Address</span>
              <span className="text-base text-obsidian/80">
                {STUDIO_INFO.streetAddress}
              </span>
            </div>
            <div className="border-b border-obsidian/20 py-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-obsidian/65">Studio Hours</span>
              <span className="text-base text-obsidian/80">
                {STUDIO_INFO.openingHours}
              </span>
            </div>
            <div className="border-b border-obsidian/20 py-5 flex flex-col gap-1">
              <span className="text-xs font-medium text-obsidian/65">Contact</span>
              <span className="text-base text-obsidian/80">
                {STUDIO_INFO.contactNumber}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
