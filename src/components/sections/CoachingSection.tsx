import { useRef } from 'react';
import { useSectionReveal } from '../../motion/useSectionReveal';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

const COACHING_PILLARS = [
  {
    index: '01',
    title: 'Personal Training',
    description:
      'Technique-first coaching adapted to your starting point—building sound mechanics, structured progression, and lasting consistency.',
  },
  {
    index: '02',
    title: 'Weight Loss Programs',
    description:
      'Structured fat-loss programming that balances training volume, conditioning, and realistic accountability without gimmicks.',
  },
  {
    index: '03',
    title: 'Diet & Nutrition Guidance',
    description:
      'Practical meal frameworks built around everyday Indian home cooking and your daily schedule so results stay sustainable.',
  },
] as const;

export function CoachingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef, {
    selector: '[data-coaching-reveal]',
    yOffset: 16,
    stagger: 0.08,
    start: 'top 80%',
  });

  return (
    <section
      id="coaching"
      ref={sectionRef}
      aria-labelledby="coaching-heading"
      className="bg-elevated py-28 md:py-36 lg:py-44 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-10">
            <div data-coaching-reveal>
              <SectionHeader
                id="coaching-heading"
                eyebrow="03 — Coaching & Nutrition"
                title="Training is half the equation."
                className="mb-6"
              />
              <p className="mb-8 max-w-md text-base md:text-lg leading-relaxed text-chalk-muted">
                Speak directly with our coaching team at the Nalasopara East
                studio to align your training plan, weight-loss goals, and daily
                nutrition.
              </p>
              <Button href="#visit" variant="secondary">
                Talk to a coach in studio
              </Button>
            </div>

            <figure
              data-coaching-reveal
              className="overflow-hidden border border-white/12 bg-obsidian"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/coaching-session.webp"
                  alt="Illustrative one-on-one coaching and technique guidance session on the gym floor"
                  width={1448}
                  height={1086}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-white/10 px-4 py-2.5 text-[11px] text-chalk-muted">
                Illustrative coaching visual
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 border-t border-white/12">
            {COACHING_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                data-coaching-reveal
                className="border-b border-white/12 py-10 md:py-12 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-display text-2xl font-medium tabular-nums text-volt">
                  {pillar.index}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-2xl md:text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-chalk mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-base md:text-[17px] leading-relaxed text-chalk-muted max-w-[50ch]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
