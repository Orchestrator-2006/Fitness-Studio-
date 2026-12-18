import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { MobileDrawer } from './MobileDrawer';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-obsidian/95 border-b border-white/10'
            : 'bg-obsidian/90 border-b border-white/10 md:bg-gradient-to-b md:from-obsidian/65 md:to-transparent md:border-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 md:h-[84px] max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-12">
          <a
            href="#hero"
            className="font-display text-base md:text-[17px] font-semibold tracking-[-0.015em] text-chalk"
          >
            FITNESS <span className="text-volt">STUDIO</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-normal text-chalk/80 hover:text-chalk transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#visit"
              className="inline-flex items-center justify-center rounded-[2px] bg-volt px-4 py-2 text-sm font-medium tracking-[-0.01em] text-obsidian hover:bg-volt-hover transition-colors duration-150"
            >
              Visit the Studio
            </a>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-12 w-12 items-center justify-end text-chalk hover:text-volt transition-colors md:hidden"
          >
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
