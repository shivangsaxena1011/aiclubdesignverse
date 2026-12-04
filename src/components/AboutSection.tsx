import React from 'react';
import { CompassMark } from './CompassMark';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-b border-charcoal/12 bg-ivory-deep/65 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 reveal-item">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              <CompassMark className="h-5 w-5 text-forest" />
              <span>ABOUT WANDERLY</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-charcoal sm:text-3xl">
              WANDERLY — Find the place that feels like you.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7 reveal-item">
            <div className="border-t border-charcoal/18 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coral-dark">
                01 · CURATED RHYTHM
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                Every destination is chosen for atmosphere over noise—places where mornings unfold unhurriedly.
              </p>
            </div>
            <div className="border-t border-charcoal/18 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coral-dark">
                02 · SENSE OF PLACE
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                Architecture, terrain, local craft, and seasonal light work together to shape unforgettable journeys.
              </p>
            </div>
            <div className="border-t border-charcoal/18 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coral-dark">
                03 · INTENTIONAL DISCOVERY
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                Designed like an editorial journal to inspire where you go next, without clutter or rush.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
