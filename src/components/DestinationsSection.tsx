import React from 'react';
import { ArrowUpRight, Compass, MapPin, Search, X } from 'lucide-react';
import {
  Destination,
  DestinationCategory,
} from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface DestinationsSectionProps {
  destinations: Destination[];
  activeCategory: DestinationCategory | 'All';
  onCategoryChange: (category: DestinationCategory | 'All') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectDestination: (destination: Destination) => void;
  totalCount: number;
}

const CATEGORIES: Array<DestinationCategory | 'All'> = [
  'All',
  'Culture',
  'Nature',
  'Coastal',
  'Adventure',
];

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  destinations,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectDestination,
  totalCount,
}) => {
  const handleReset = () => {
    onCategoryChange('All');
    onSearchChange('');
  };

  return (
    <section
      id="destinations"
      className="border-b border-charcoal/12 bg-ivory py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-charcoal/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 reveal-item">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-coral-dark">
              01 · CURATED PLACES
            </p>
            <h2
              className="font-serif font-medium tracking-[-0.02em] text-charcoal"
              style={{
                fontSize: 'clamp(2rem, 1.45rem + 2.2vw, 3.35rem)',
                lineHeight: 1.08,
              }}
            >
              Where will curiosity take you?
            </h2>
          </div>

          <div className="lg:col-span-5 reveal-item">
            <p className="text-base leading-relaxed text-charcoal-muted sm:text-lg">
              From quiet coastal mornings to adventures above the clouds.
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter destinations by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[38px] border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-charcoal/20 bg-transparent text-charcoal hover:border-forest hover:text-forest'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Client-side Destination Search */}
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="destination-search" className="visually-hidden">
              Search destinations by place, country, or mood
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
              aria-hidden="true"
            />
            <input
              id="destination-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search city, country, landscape..."
              className="w-full border border-charcoal/20 bg-ivory-deep/60 py-2.5 pl-10 pr-9 text-sm text-charcoal placeholder:text-charcoal-muted/75 transition-colors focus:border-forest focus:bg-ivory"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear destination search"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-charcoal-muted hover:text-charcoal cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Live Result Announcement */}
        <div
          aria-live="polite"
          className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-muted"
        >
          <span>
            Showing <strong className="font-semibold text-charcoal">{destinations.length}</strong>{' '}
            of {totalCount} destinations
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
          </span>
          {(activeCategory !== 'All' || searchQuery.trim() !== '') && (
            <button
              type="button"
              onClick={handleReset}
              className="font-semibold uppercase tracking-[0.14em] text-forest underline underline-offset-4 hover:text-coral-dark cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Asymmetric Editorial Grid (lg:items-start prevents blank stretching voids) */}
        {destinations.length === 0 ? (
          <div className="mt-10 border border-charcoal/15 bg-ivory-deep/70 p-10 text-center sm:p-16">
            <Compass className="mx-auto h-7 w-7 text-forest" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-2xl text-charcoal">
              No places match that trail yet.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal-muted">
              Try clearing your search or switching back to all curated destinations across Japan, Indonesia, Italy, Türkiye, and India.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
            >
              View all destinations
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:gap-y-12">
            {destinations.map((dest, idx) => {
              const isFullCatalogue = destinations.length === 5;
              const isPanoramicSplit =
                (isFullCatalogue && idx === 4) || destinations.length === 1;

              if (isPanoramicSplit) {
                return (
                  <article
                    key={dest.id}
                    className="group reveal-item border border-charcoal/12 bg-ivory-deep lg:col-span-12"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative overflow-hidden bg-sand/40 aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                        <EditorialImage
                          src={dest.image}
                          fallbackSrc={dest.fallbackImage}
                          alt={dest.imageAlt}
                          objectPosition={dest.objectPosition}
                          width={1400}
                          height={900}
                          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-11">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-1.5 border border-forest/25 bg-ivory px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest">
                              {dest.category}
                            </span>
                            <span className="text-[11px] font-medium tracking-wider text-charcoal-muted">
                              {dest.coordinates}
                            </span>
                          </div>

                          <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-charcoal/12 pb-4">
                            <h3 className="font-serif text-3xl font-medium text-charcoal sm:text-4xl">
                              {dest.name}
                            </h3>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                              <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                              {dest.country}
                            </span>
                          </div>

                          <p className="mt-5 text-base font-medium text-forest">
                            {dest.experience}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                            {dest.description}
                          </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/12 pt-5">
                          <span className="text-xs text-charcoal-muted">
                            Best season: <strong className="text-charcoal">{dest.bestSeason}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectDestination(dest)}
                            className="inline-flex shrink-0 items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
                          >
                            <span>Discover destination</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }

              const isWide = idx === 0 || idx === 3;
              const spanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
              const aspectClass = isWide
                ? 'aspect-[4/3] sm:aspect-[16/10]'
                : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]';
              const staggerClass =
                isFullCatalogue && idx === 1
                  ? 'lg:mt-8'
                  : isFullCatalogue && idx === 3
                  ? 'lg:mt-6'
                  : '';
              const surfaceClass =
                idx === 3 ? 'bg-ivory-deep p-5 sm:p-6 border border-charcoal/12' : '';

              return (
                <article
                  key={dest.id}
                  className={`group reveal-item flex flex-col ${spanClass} ${staggerClass} ${surfaceClass}`}
                >
                  <div className={`relative overflow-hidden border border-charcoal/12 bg-sand/40 ${aspectClass}`}>
                    <EditorialImage
                      src={dest.image}
                      fallbackSrc={dest.fallbackImage}
                      alt={dest.imageAlt}
                      objectPosition={dest.objectPosition}
                      width={1200}
                      height={900}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 border border-ivory/40 bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory">
                      {dest.category}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                      {dest.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                      <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                      {dest.country}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                    {dest.experience}
                  </p>

                  {isWide && (
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                      {dest.editorialLead}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/12 pt-4">
                    <span className="text-[11px] uppercase tracking-[0.15em] text-charcoal-muted">
                      {dest.regionLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:text-coral-dark cursor-pointer"
                    >
                      <span>Discover destination</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
