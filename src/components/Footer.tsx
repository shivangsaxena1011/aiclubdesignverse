import React from 'react';
import { Compass, Globe, Instagram, Mail } from 'lucide-react';
import { DestinationCategory, EXPERIENCE_THEMES } from '../data/wanderlyData';
import { CompassMark } from './CompassMark';

interface FooterProps {
  onSelectExperience: (category: DestinationCategory) => void;
  onOpenPlanner: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectExperience,
  onOpenPlanner,
}) => {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/12 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-ivory transition-opacity hover:opacity-85"
              aria-label="Back to top of WANDERLY"
            >
              <CompassMark className="h-6 w-6 text-ivory" />
              <span className="font-serif text-lg font-semibold uppercase tracking-[0.22em]">
                WANDERLY
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand/80">
              WANDERLY — Find the place that feels like you. An editorial travel discovery journal celebrating architecture, nature, and unhurried exploration.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WANDERLY on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-sand transition-colors hover:border-coral hover:text-coral"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WANDERLY editorial photography journal"
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-sand transition-colors hover:border-coral hover:text-coral"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenPlanner}
                aria-label="Open escape planner"
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-sand transition-colors hover:border-coral hover:text-coral cursor-pointer"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="mailto:hello@wanderly.editorial"
                aria-label="Email WANDERLY editorial desk"
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-sand transition-colors hover:border-coral hover:text-coral"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-coral">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/85">
              <li>
                <a href="#destinations" className="transition-colors hover:text-ivory">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#experiences" className="transition-colors hover:text-ivory">
                  Experiences
                </a>
              </li>
              <li>
                <a href="#stories" className="transition-colors hover:text-ivory">
                  Travel Stories
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-ivory">
                  About WANDERLY
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPlanner}
                  className="text-left transition-colors hover:text-ivory cursor-pointer"
                >
                  Plan your escape
                </button>
              </li>
            </ul>
          </div>

          {/* Experience Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-coral">
              Experiences
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/85">
              {EXPERIENCE_THEMES.map((theme) => (
                <li key={theme.id}>
                  <button
                    type="button"
                    onClick={() => onSelectExperience(theme.categoryFilter)}
                    className="text-left transition-colors hover:text-ivory cursor-pointer"
                  >
                    {theme.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-sand/65 sm:flex-row sm:items-center">
          <p>© 2026 WANDERLY. Editorial Travel Discovery.</p>
          <p>Designed for Designverse 2026 · PS 02</p>
        </div>
      </div>
    </footer>
  );
};
