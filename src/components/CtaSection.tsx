import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CTA_IMAGE } from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface CtaSectionProps {
  onOpenPlanner: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenPlanner }) => {
  return (
    <section className="relative overflow-hidden bg-forest py-16 text-ivory sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 border border-ivory/15 bg-forest-dark/45 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Editorial Copy Composition */}
          <div className="lg:col-span-7 reveal-item">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">
              <span className="inline-block h-[1px] w-8 bg-coral" aria-hidden="true" />
              <span>THE NEXT DEPARTURE</span>
            </div>

            <h2
              className="mt-5 font-serif font-medium tracking-[-0.02em] text-ivory"
              style={{
                fontSize: 'clamp(2.15rem, 1.5rem + 2.4vw, 3.6rem)',
                lineHeight: 1.07,
              }}
            >
              Your next chapter starts{' '}
              <span className="italic font-normal text-coral">somewhere.</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-sand/90 sm:text-lg">
              Leave the familiar behind. Find a place that makes you feel something new.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#destinations"
                className="inline-flex items-center gap-2.5 bg-coral px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-ivory hover:text-forest"
              >
                <span>Start exploring</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenPlanner}
                className="inline-flex items-center gap-2 border border-sand/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 cursor-pointer"
              >
                <span>Match your mood</span>
              </button>
            </div>
          </div>

          {/* Framed Inset Photography */}
          <div className="lg:col-span-5 reveal-item">
            <div className="relative border border-sand/25 p-3">
              <div className="aspect-[4/4.2] overflow-hidden bg-forest-dark">
                <EditorialImage
                  src={CTA_IMAGE.src}
                  alt={CTA_IMAGE.alt}
                  width={1000}
                  height={1050}
                  className="transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-sand/80">
                <span>WANDERLY ARCHIVE</span>
                <span>CURATED ESCAPES</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
