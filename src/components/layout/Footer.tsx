import { NAV_LINKS } from '../../data/navigation';
import { STUDIO_INFO } from '../../data/studio';

export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/12 py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between pb-10 border-b border-white/10">
          <div>
            <a
              href="#hero"
              className="font-display text-lg font-semibold tracking-[-0.02em] text-chalk"
            >
              FITNESS <span className="text-volt">STUDIO</span>
            </a>
            <p className="mt-2 text-sm text-chalk-muted">
              {STUDIO_INFO.heroHeadlineLine1} {STUDIO_INFO.heroHeadlineLine2}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 md:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-chalk-muted hover:text-chalk transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#visit"
              className="text-sm text-volt hover:text-volt-hover transition-colors duration-150"
            >
              Visit the Studio
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-steel-grey">
          <span>{STUDIO_INFO.location}</span>
          <span>© 2026 {STUDIO_INFO.brandName}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
