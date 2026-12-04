import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CTA_IMAGE } from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface CtaSectionProps {
  onOpenPlanner: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenPlanner }) => {
  return (
    <section className="relative flex min-h-[540px] items-center overflow-hidden bg-forest-dark py-20 text-ivory sm:min-h-[600px] sm:py-28 lg:py-32">
      {/* Full-Bleed Atmospheric Closing Scene */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <EditorialImage
          src={CTA_IMAGE.src}
          alt={CTA_IMAGE.alt}
          width={1600}
          height={1000}
          objectPosition="center center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest/85 to-forest-dark/70"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="reveal-item max-w-2xl border-l-2 border-coral pl-6 sm:pl-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sand">
            THE NEXT DEPARTURE
          </p>

          <h2
            className="mt-4 font-serif font-medium tracking-[-0.02em] text-ivory"
            style={{
              fontSize: 'clamp(2.35rem, 1.55rem + 2.8vw, 4.15rem)',
              lineHeight: 1.05,
            }}
          >
            Your next chapter starts{' '}
            <span className="italic font-normal text-coral">somewhere.</span>
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-sand/90 sm:text-lg">
            Leave the familiar behind. Find a place that makes you feel something new.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#destinations"
              className="group inline-flex whitespace-nowrap items-center gap-2.5 bg-coral px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:bg-ivory cursor-pointer"
            >
              <span>Start exploring</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onOpenPlanner}
              className="inline-flex whitespace-nowrap items-center gap-2 border border-ivory/35 bg-forest-dark/40 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-ivory hover:bg-ivory hover:text-forest cursor-pointer"
            >
              <span>Match your mood</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
