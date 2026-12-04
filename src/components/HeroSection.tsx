import React from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { Destination, DESTINATIONS, HERO_DATA } from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onOpenPlanner: () => void;
  onInspectFeatured: () => void;
  onSelectDestination: (destination: Destination) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenPlanner,
  onInspectFeatured,
  onSelectDestination,
}) => {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-forest-dark text-ivory"
    >
      {/* Full-Bleed Cinematic Background Photograph with Clip Reveal */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="hero-photo-enter h-full w-full">
          <EditorialImage
            src={HERO_DATA.featuredImage}
            alt={HERO_DATA.featuredImageAlt}
            priority
            objectPosition="center 46%"
            width={1800}
            height={1100}
          />
        </div>
        {/* Multi-layer Editorial Dark Scrim for High Contrast & Depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-dark/90 via-forest/55 to-forest-dark/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-transparent to-forest-dark/50"
        />
      </div>

      {/* Top Spacer for Fixed Transparent Navbar */}
      <div className="relative z-10 h-20 sm:h-24" aria-hidden="true" />

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-5 py-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Expressive Asymmetric Headline & Actions */}
          <div className="lg:col-span-8">
            <div
              className="hero-enter mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-sand"
              style={{ '--hero-delay': '80ms' } as React.CSSProperties}
            >
              <span className="inline-block h-[1px] w-10 bg-coral" aria-hidden="true" />
              <span>{HERO_DATA.eyebrow}</span>
            </div>

            <h1
              className="hero-enter max-w-4xl font-serif font-medium tracking-[-0.025em] text-ivory"
              style={
                {
                  fontSize: 'clamp(2.85rem, 1.95rem + 3.6vw, 5.4rem)',
                  lineHeight: 1.02,
                  '--hero-delay': '160ms',
                } as React.CSSProperties
              }
            >
              Go where the{' '}
              <span className="italic font-normal text-coral">feeling</span>{' '}
              takes you.
            </h1>

            <p
              className="hero-enter mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
              style={{ '--hero-delay': '260ms' } as React.CSSProperties}
            >
              {HERO_DATA.supportingCopy}
            </p>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-4"
              style={{ '--hero-delay': '350ms' } as React.CSSProperties}
            >
              <a
                href="#destinations"
                className="group inline-flex whitespace-nowrap items-center gap-2.5 bg-coral px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:bg-ivory cursor-pointer"
              >
                <span>{HERO_DATA.primaryCta}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onOpenPlanner}
                className="group inline-flex whitespace-nowrap items-center gap-2.5 border border-ivory/40 bg-forest-dark/35 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-ivory hover:bg-ivory hover:text-forest cursor-pointer"
              >
                <span>{HERO_DATA.secondaryCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-coral transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Floating Location Metadata Card */}
          <div
            className="hero-enter lg:col-span-4 lg:justify-self-end"
            style={{ '--hero-delay': '440ms' } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={onInspectFeatured}
              className="group block w-full max-w-[330px] border border-ivory/25 bg-forest-dark/70 p-5 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-coral cursor-pointer"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-coral">
                <span>{HERO_DATA.metadataCard.issueTag}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-ivory transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-sand">
                <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                <span>{HERO_DATA.featuredLabel}</span>
              </div>

              <p className="mt-1.5 font-serif text-xl font-medium text-ivory">
                {HERO_DATA.metadataCard.place}
              </p>

              <p className="mt-1.5 text-xs leading-relaxed text-ivory/75">
                {HERO_DATA.metadataCard.note}
              </p>

              <div className="mt-3 flex items-center justify-between border-t border-ivory/15 pt-2.5 text-[11px] text-sand/85">
                <span>{HERO_DATA.metadataCard.coordinates}</span>
                <span className="font-semibold text-coral group-hover:underline">
                  Coastal matches
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Destination Index & Animated Scroll Indicator */}
      <div
        className="hero-enter relative z-10 border-t border-ivory/15 bg-forest-dark/55 backdrop-blur-xs"
        style={{ '--hero-delay': '520ms' } as React.CSSProperties}
      >
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          {/* Small Editorial Destination Index */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em]">
            <span className="font-semibold text-coral">Index</span>
            {DESTINATIONS.map((dest, idx) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest)}
                className="inline-flex items-baseline gap-1.5 text-ivory/80 transition-colors hover:text-coral cursor-pointer"
              >
                <span className="text-[10px] text-sand/65">0{idx + 1}</span>
                <span className="font-medium">{dest.name}</span>
              </button>
            ))}
          </div>

          {/* Animated Scroll Indicator */}
          <a
            href="#destinations"
            className="hidden sm:inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/85 transition-colors hover:text-coral"
          >
            <span>Scroll to explore</span>
            <span className="relative flex h-6 w-[1px] bg-ivory/25" aria-hidden="true">
              <span className="scroll-pulse-line h-full w-full bg-coral" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
