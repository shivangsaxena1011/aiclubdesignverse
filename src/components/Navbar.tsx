import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CompassMark } from './CompassMark';
import { useEditorialDialog } from '../hooks/useEditorialDialog';

interface NavbarProps {
  onOpenPlanner: () => void;
}

const NAV_LINKS = [
  { id: 'destinations', label: 'Destinations', href: '#destinations' },
  { id: 'experiences', label: 'Experiences', href: '#experiences' },
  { id: 'stories', label: 'Travel Stories', href: '#stories' },
  { id: 'about', label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPlanner }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mobileDialogRef = useEditorialDialog(mobileMenuOpen, () =>
    setMobileMenuOpen(false)
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }
      const probeY = window.innerHeight * 0.38;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > 100) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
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
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-charcoal/12 bg-ivory/[0.97] text-charcoal shadow-[0_8px_30px_-20px_rgba(16,43,37,0.22)] backdrop-blur-md'
            : 'border-b border-ivory/10 bg-gradient-to-b from-forest-dark/65 to-transparent text-ivory'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          {/* Brand Wordmark + Compass Symbol */}
          <a
            href="#top"
            className={`group inline-flex shrink-0 items-center gap-2.5 transition-colors ${
              scrolled ? 'text-forest' : 'text-ivory'
            }`}
            aria-label="WANDERLY home"
          >
            <CompassMark className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-serif text-lg font-semibold uppercase tracking-[0.22em]">
              WANDERLY
            </span>
          </a>

          {/* Center Navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {NAV_LINKS.map((link) => {
                const isActive = scrolled && activeSection === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative whitespace-nowrap py-1.5 text-sm font-medium tracking-wide transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-coral after:transition-all after:duration-300 ${
                        scrolled
                          ? isActive
                            ? 'text-forest after:w-full'
                            : 'text-charcoal/85 hover:text-forest after:w-0 hover:after:w-full'
                          : 'text-ivory/90 hover:text-ivory after:w-0 hover:after:w-full'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA + Mobile/Tablet Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenPlanner}
              className={`group hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'bg-forest text-ivory hover:bg-forest-mid'
                  : 'border border-ivory/35 bg-ivory/10 text-ivory backdrop-blur-xs hover:border-coral hover:bg-coral hover:text-charcoal'
              }`}
            >
              <span>Plan your escape</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-dialog"
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden cursor-pointer ${
                scrolled
                  ? 'border-charcoal/20 text-charcoal hover:border-forest hover:text-forest'
                  : 'border-ivory/35 text-ivory hover:border-coral hover:text-coral'
              }`}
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
              className="flex w-full items-center justify-center gap-2 bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-mid cursor-pointer"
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
