import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { STUDIO_INFO } from '../../data/studio';
import { Button } from '../ui/Button';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileDrawer({ isOpen, onClose, returnFocusRef }: MobileDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        returnFocusRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian px-5 pb-6 pt-0 md:hidden"
    >
      <div>
        <div className="flex h-14 items-center justify-between border-b border-white/12">
          <span className="font-display text-base font-semibold tracking-[-0.015em] text-chalk">
            FITNESS <span className="text-volt">STUDIO</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              onClose();
              returnFocusRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-end text-chalk hover:text-volt transition-colors"
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile sections" className="mt-8 flex flex-col border-t border-white/10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex min-h-[52px] items-center justify-between border-b border-white/10 py-3.5 font-display text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-chalk hover:text-volt transition-colors"
            >
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="mt-8">
          <Button href="#visit" onClick={handleLinkClick} className="w-full">
            Visit the Studio
          </Button>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <p className="text-xs text-chalk-muted">{STUDIO_INFO.location}</p>
      </div>
    </div>
  );
}
