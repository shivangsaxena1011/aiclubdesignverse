import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DestinationCategory, EXPERIENCE_THEMES } from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface ExperienceSectionProps {
  onExploreTheme: (category: DestinationCategory) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onExploreTheme,
}) => {
  return (
    <section
      id="experiences"
      className="border-b border-charcoal/12 bg-ivory-deep py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-charcoal/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 reveal-item">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              02 · THE WAY YOU TRAVEL
            </p>
            <h2
              className="font-serif font-medium tracking-[-0.02em] text-charcoal"
              style={{
                fontSize: 'clamp(1.95rem, 1.4rem + 2.15vw, 3.25rem)',
                lineHeight: 1.1,
              }}
            >
              Travel is not just about where.{' '}
              <span className="italic font-normal text-forest">
                It&apos;s about how it makes you feel.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 reveal-item">
            <p className="text-sm leading-relaxed text-charcoal-muted sm:text-base">
              Choose a mood rather than a pin on a map. Select any chapter below to filter destinations tuned to that pace.
            </p>
          </div>
        </div>

        {/* Staggered Editorial Diptych Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
          {EXPERIENCE_THEMES.map((theme, index) => {
            const isStaggered = index % 2 === 1;
            const imageAspect =
              index === 0 || index === 3 ? 'aspect-[5/4]' : 'aspect-[4/4.3]';

            return (
              <article
                key={theme.id}
                className={`group reveal-item flex flex-col border-b border-charcoal/12 pb-8 ${
                  isStaggered ? 'md:mt-12' : ''
                }`}
              >
                <div className="mb-3 flex items-baseline justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted">
                  <span className="shrink-0 whitespace-nowrap text-forest">
                    CHAPTER {theme.index}
                  </span>
                  <span className="text-right">{theme.accentNote}</span>
                </div>

                <div
                  className={`relative overflow-hidden border border-charcoal/12 bg-sand/40 ${imageAspect}`}
                >
                  <EditorialImage
                    src={theme.image}
                    alt={theme.imageAlt}
                    width={1100}
                    height={900}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
                  <div className="max-w-md">
                    <h3 className="font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                      {theme.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-forest">
                      {theme.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                      {theme.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onExploreTheme(theme.categoryFilter)}
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 self-start border border-charcoal/20 bg-ivory px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory xl:self-end cursor-pointer"
                  >
                    <span>Explore {theme.categoryFilter}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
