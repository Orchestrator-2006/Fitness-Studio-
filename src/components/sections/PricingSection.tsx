import { useRef } from 'react';
import { EXTENDED_PLANS, MONTHLY_PLANS, PRICING_INCLUSION_NOTE } from '../../data/pricing';
import { useSectionReveal } from '../../motion/useSectionReveal';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function PricingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionReveal(sectionRef, {
    selector: '[data-pricing-reveal]',
    yOffset: 16,
    stagger: 0.06,
    start: 'top 82%',
  });

  return (
    <section
      id="pricing"
      ref={sectionRef}
      aria-labelledby="pricing-heading"
      className="bg-obsidian py-28 md:py-36 lg:py-44 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div
          data-pricing-reveal
          className="mb-16 md:mb-24 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <SectionHeader
            id="pricing-heading"
            eyebrow="04 — Membership"
            title="Straightforward plans. No hidden tiers."
          />
          <Button href="#visit" variant="primary">
            Join at the Studio
          </Button>
        </div>

        {/* Group A: Monthly Plans */}
        <div
          data-pricing-reveal
          className="grid grid-cols-1 gap-px bg-white/12 border border-white/12 md:grid-cols-2 mb-px"
        >
          {MONTHLY_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-steel p-8 md:p-12 flex flex-col justify-between min-h-[240px] ${
                plan.highlighted ? 'border-t-2 border-t-volt' : ''
              }`}
            >
              <div>
                <p className="text-sm font-medium text-chalk-muted mb-8">
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="font-display text-6xl md:text-[76px] leading-none font-medium tabular-nums tracking-[-0.045em] text-chalk">
                    {plan.price}
                  </span>
                  <span className="text-sm text-chalk-muted">{plan.period}</span>
                </div>
              </div>
              {plan.note && (
                <p className="text-sm md:text-base text-chalk-muted leading-relaxed pt-5 border-t border-white/10">
                  {plan.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Group B: Extended Duration Ledger */}
        <div
          data-pricing-reveal
          className="grid grid-cols-1 gap-px bg-white/12 border border-white/12 md:grid-cols-3"
        >
          {EXTENDED_PLANS.map((plan) => (
            <div key={plan.id} className="bg-elevated p-8 md:p-12">
              <p className="text-sm font-medium text-chalk-muted mb-6">
                {plan.name}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl md:text-[56px] leading-none font-medium tabular-nums tracking-[-0.04em] text-chalk">
                  {plan.price}
                </span>
                <span className="text-sm text-chalk-muted">{plan.period}</span>
              </div>
            </div>
          ))}
        </div>

        <p
          data-pricing-reveal
          className="mt-8 max-w-3xl text-sm leading-relaxed text-chalk-muted"
        >
          {PRICING_INCLUSION_NOTE}
        </p>
      </div>
    </section>
  );
}
