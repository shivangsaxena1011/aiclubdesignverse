import React from 'react';
import { ArrowDown, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { HERO_DATA } from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onOpenPlanner: () => void;
  onInspectFeatured: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenPlanner,
  onInspectFeatured,
}) => {
  return (
    <section
      id="top"
      className="relative border-b border-charcoal/12 bg-ivory pb-10 pt-4 sm:pb-14 sm:pt-6 lg:pb-14 lg:pt-8"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              <span className="inline-block h-[1px] w-8 bg-coral" aria-hidden="true" />
              <span>{HERO_DATA.eyebrow}</span>
            </div>

            <h1
              className="font-serif font-medium tracking-[-0.02em] text-charcoal"
              style={{
                fontSize: 'clamp(2.5rem, 1.75rem + 2.75vw, 4.35rem)',
                lineHeight: 1.03,
              }}
            >
              Somewhere{' '}
              <span className="italic font-normal text-forest">beyond</span>{' '}
              the ordinary.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-muted sm:text-[17px]">
              {HERO_DATA.supportingCopy}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#destinations"
                className="inline-flex items-center gap-2.5 bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-dark"
              >
                <span>{HERO_DATA.primaryCta}</span>
                <ArrowDown className="h-4 w-4 text-coral" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenPlanner}
                className="inline-flex items-center gap-2 border border-charcoal/25 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-forest hover:bg-ivory-deep hover:text-forest cursor-pointer"
              >
                <span>{HERO_DATA.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-coral" aria-hidden="true" />
              </button>
            </div>

            {/* Subtle Editorial Footnote & Scroll Indicator */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-charcoal/12 pt-4 text-xs text-charcoal-muted">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span className="tracking-wide">
                  Five destinations · Four moods · Endless stillness
                </span>
              </div>
              <a
                href="#destinations"
                className="hidden sm:inline-flex shrink-0 items-center gap-1.5 font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:text-coral-dark"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Asymmetric Cinematic Photography Column */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Top Destination Label Strip */}
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-muted">
                <span className="inline-flex items-center gap-1.5 text-forest">
                  <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  {HERO_DATA.featuredLabel}
                </span>
                <span className="hidden sm:inline">01 / COVER DISPATCH</span>
              </div>

              {/* Main Cropped Photograph */}
              <div className="relative overflow-hidden border border-charcoal/12 bg-sand/40 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/11] lg:max-h-[500px] lg:w-full">
                <EditorialImage
                  src={HERO_DATA.featuredImage}
                  alt={HERO_DATA.featuredImageAlt}
                  priority
                  objectPosition="center 48%"
                  width={1400}
                  height={960}
                  className="transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Floating Editorial Metadata Card */}
              <button
                type="button"
                onClick={onInspectFeatured}
                className="group relative z-10 mt-4 block w-full border border-charcoal/15 bg-ivory p-4 text-left transition-colors hover:border-forest sm:mt-0 sm:ml-auto sm:w-[310px] sm:-translate-y-10 sm:mr-6 sm:shadow-[0_18px_40px_-20px_rgba(23,61,53,0.28)] cursor-pointer"
              >
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-coral-dark">
                  <span>{HERO_DATA.metadataCard.issueTag}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-forest transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 font-serif text-lg font-medium text-charcoal sm:text-xl">
                  {HERO_DATA.metadataCard.place}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                  {HERO_DATA.metadataCard.note}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-charcoal/10 pt-2 text-[11px] text-charcoal/70">
                  <span>{HERO_DATA.metadataCard.coordinates}</span>
                  <span className="font-semibold text-forest group-hover:underline">
                    Match coastal escapes
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
