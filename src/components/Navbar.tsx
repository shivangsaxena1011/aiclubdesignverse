import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CompassMark } from './CompassMark';
import { useEditorialDialog } from '../hooks/useEditorialDialog';

interface NavbarProps {
  onOpenPlanner: () => void;
}

const NAV_LINKS = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Travel Stories', href: '#stories' },
  { label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPlanner }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mobileDialogRef = useEditorialDialog(mobileMenuOpen, () => setMobileMenuOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView();
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-sm border-b border-charcoal/12'
            : 'bg-ivory/85 backdrop-blur-[2px] border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
          {/* Brand Wordmark + Compass Symbol */}
          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-2.5 text-forest transition-opacity hover:opacity-85"
            aria-label="WANDERLY home"
          >
            <CompassMark className="h-6 w-6 text-forest transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-serif text-lg tracking-[0.22em] font-semibold uppercase text-forest">
              WANDERLY
            </span>
          </a>

          {/* Center Navigation (desktop >= lg so tablet stays spacious and never wraps) */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative whitespace-nowrap py-1.5 text-sm font-medium tracking-wide text-charcoal/85 transition-colors hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-coral after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right CTA + Mobile/Tablet Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenPlanner}
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
            >
              <span>Plan your escape</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-dialog"
              className="inline-flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-forest hover:text-forest lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Modal Mobile/Tablet Navigation Sheet */}
      <dialog
        ref={mobileDialogRef}
        id="mobile-nav-dialog"
        aria-label="Mobile navigation"
        closedby="any"
        className="editorial-dialog m-0 ml-auto h-dvh max-h-none w-full max-w-sm border-l border-charcoal/15 bg-ivory p-0 text-charcoal"
      >
        <div className="flex h-full flex-col justify-between px-6 py-6">
          <div>
            <div className="flex items-center justify-between border-b border-charcoal/12 pb-5">
              <div className="inline-flex items-center gap-2.5 text-forest">
                <CompassMark className="h-5 w-5" />
                <span className="font-serif text-base font-semibold uppercase tracking-[0.22em]">
                  WANDERLY
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-forest hover:text-forest cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-8">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, idx) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleMobileNavClick(link.href);
                      }}
                      className="flex items-baseline justify-between border-b border-charcoal/10 py-4 font-serif text-2xl text-charcoal transition-colors hover:text-forest"
                    >
                      <span>{link.label}</span>
                      <span className="font-sans text-xs tracking-widest text-charcoal-muted">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-4 border-t border-charcoal/12 pt-6">
            <p className="text-xs leading-relaxed text-charcoal-muted">
              WANDERLY — Find the place that feels like you.
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlanner();
              }}
              className="flex w-full items-center justify-center gap-2 bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
            >
              <span>Plan your escape</span>
              <ArrowUpRight className="h-4 w-4 text-coral" aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};
