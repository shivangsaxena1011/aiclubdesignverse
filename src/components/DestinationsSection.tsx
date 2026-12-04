import React from 'react';
import { ArrowUpRight, Compass, MapPin, Search, X } from 'lucide-react';
import { Destination, DestinationCategory } from '../data/wanderlyData';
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
      className="border-b border-charcoal/12 bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-charcoal/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="reveal-item lg:col-span-7">
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-coral-dark">
              <span className="inline-block h-[1px] w-7 bg-coral" aria-hidden="true" />
              <span>01 · CURATED PLACES</span>
            </p>
            <h2
              className="font-serif font-medium tracking-[-0.02em] text-charcoal"
              style={{
                fontSize: 'clamp(2.1rem, 1.45rem + 2.5vw, 3.65rem)',
                lineHeight: 1.06,
              }}
            >
              Where will curiosity take you?
            </h2>
          </div>

          <div className="reveal-item lg:col-span-5">
            <p className="text-base leading-relaxed text-charcoal-muted sm:text-lg">
              From quiet coastal mornings to adventures above the clouds. Select any destination to inspect its seasonal field dossier.
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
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
                  className={`min-h-[40px] border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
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
              className="w-full border border-charcoal/20 bg-ivory-deep/70 py-2.5 pl-10 pr-9 text-sm text-charcoal placeholder:text-charcoal-muted/75 transition-colors focus:border-forest focus:bg-ivory"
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

        {/* Asymmetric Cinematic Gallery */}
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
              className="mt-6 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-mid cursor-pointer"
            >
              View all destinations
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-8">
            {destinations.map((dest, idx) => {
              const isCentrepiece = idx === 0;
              const staggerStyle = {
                '--stagger-delay': `${idx * 55}ms`,
              } as React.CSSProperties;

              if (isCentrepiece) {
                return (
                  <article
                    key={`${dest.id}-${activeCategory}`}
                    style={staggerStyle}
                    className="filter-enter lg:col-span-12"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="group relative block w-full overflow-hidden border border-charcoal/15 bg-forest-dark text-left cursor-pointer"
                    >
                      <div className="relative aspect-[4/4.3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[21/9] lg:min-h-[470px]">
                        <EditorialImage
                          src={dest.image}
                          fallbackSrc={dest.fallbackImage}
                          alt={dest.imageAlt}
                          objectPosition={dest.objectPosition}
                          width={1600}
                          height={900}
                          className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-forest-dark/92 via-forest-dark/35 to-forest-dark/15 transition-opacity duration-500 group-hover:opacity-95"
                        />
                      </div>

                      {/* Overlaid Editorial Content */}
                      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-9 lg:p-12">
                        <div className="flex items-center justify-between gap-4">
                          <span className="border border-ivory/35 bg-forest-dark/65 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-xs">
                            {dest.category} · FEATURED CENTREPIECE
                          </span>
                          <span className="hidden text-[11px] font-medium tracking-[0.16em] text-sand/90 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-block sm:translate-y-1">
                            {dest.coordinates} · {dest.bestSeason}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
                          <div className="lg:col-span-7">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-coral">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {dest.country} · {dest.regionLabel}
                              </span>
                            </div>
                            <h3 className="mt-2 font-serif text-4xl font-medium text-ivory transition-transform duration-500 group-hover:-translate-y-1 sm:text-5xl lg:text-6xl">
                              {dest.name}
                            </h3>
                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-base">
                              {dest.experience} {dest.editorialLead}
                            </p>
                          </div>

                          <div className="flex items-center justify-start lg:col-span-5 lg:justify-end">
                            <span className="inline-flex items-center gap-2.5 border border-ivory/40 bg-forest-dark/50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs transition-all duration-300 group-hover:border-coral group-hover:bg-coral group-hover:text-charcoal">
                              <span>Discover destination</span>
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              }

              // Asymmetric companion proportions for items 1..4
              const isWide = idx === 1 || idx === 4;
              const spanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
              const aspectClass = isWide
                ? 'aspect-[4/3.5] sm:aspect-[16/10]'
                : 'aspect-[4/4.3] sm:aspect-[16/10] lg:aspect-[4/4.6]';

              return (
                <article
                  key={`${dest.id}-${activeCategory}`}
                  style={staggerStyle}
                  className={`filter-enter ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="group relative block w-full overflow-hidden border border-charcoal/15 bg-forest-dark text-left cursor-pointer"
                  >
                    <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                      <EditorialImage
                        src={dest.image}
                        fallbackSrc={dest.fallbackImage}
                        alt={dest.imageAlt}
                        objectPosition={dest.objectPosition}
                        width={1200}
                        height={900}
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-forest-dark/92 via-forest-dark/30 to-forest-dark/10 transition-opacity duration-500 group-hover:opacity-95"
                      />
                    </div>

                    {/* Card Overlay Typography & Hover-Revealed Metadata */}
                    <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7">
                      <div className="flex items-center justify-between gap-3">
                        <span className="border border-ivory/35 bg-forest-dark/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-xs">
                          {dest.category}
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-sand/90 transition-all duration-300 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                          {dest.coordinates}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-coral">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{dest.country}</span>
                        </div>

                        <div className="mt-1.5 flex items-end justify-between gap-4">
                          <h3 className="font-serif text-3xl font-medium text-ivory transition-transform duration-500 group-hover:-translate-y-0.5 sm:text-4xl">
                            {dest.name}
                          </h3>
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/35 bg-forest-dark/45 text-ivory transition-all duration-300 group-hover:border-coral group-hover:bg-coral group-hover:text-charcoal">
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory/85">
                          {dest.experience}
                        </p>

                        <p className="mt-2 hidden text-xs leading-relaxed text-sand/85 transition-all duration-500 sm:block sm:max-h-0 sm:overflow-hidden sm:opacity-0 sm:group-hover:max-h-16 sm:group-hover:opacity-100">
                          {dest.editorialLead}
                        </p>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
