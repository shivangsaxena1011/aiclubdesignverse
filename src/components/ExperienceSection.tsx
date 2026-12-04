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
      className="border-b border-ivory/12 bg-forest py-20 text-ivory sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-ivory/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="reveal-item lg:col-span-8">
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-coral">
              <span className="inline-block h-[1px] w-7 bg-coral" aria-hidden="true" />
              <span>02 · THE WAY YOU TRAVEL</span>
            </p>
            <h2
              className="font-serif font-medium tracking-[-0.02em] text-ivory"
              style={{
                fontSize: 'clamp(2rem, 1.45rem + 2.3vw, 3.45rem)',
                lineHeight: 1.08,
              }}
            >
              Travel is not just about where.{' '}
              <span className="italic font-normal text-sand">
                It&apos;s about how it makes you feel.
              </span>
            </h2>
          </div>

          <div className="reveal-item lg:col-span-4">
            <p className="text-sm leading-relaxed text-sand/85 sm:text-base">
              Four immersive chapters shaped by pace, landscape, and atmosphere. Choose a mood to filter places tuned to that rhythm.
            </p>
          </div>
        </div>

        {/* Immersive Image-Led Asymmetric Chapters */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {EXPERIENCE_THEMES.map((theme, index) => {
            const isWide = index === 0 || index === 3;
            const colSpan = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
            const aspectClass = isWide
              ? 'aspect-[4/3.4] sm:aspect-[16/10]'
              : 'aspect-[4/4.3] sm:aspect-[16/10] lg:aspect-[4/4.5]';
            const staggerOffset = index === 1 || index === 3 ? 'lg:mt-10' : '';

            return (
              <article
                key={theme.id}
                style={{ '--reveal-delay': `${index * 80}ms` } as React.CSSProperties}
                className={`group reveal-item flex flex-col ${colSpan} ${staggerOffset}`}
              >
                <div className="mb-3 flex items-baseline justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand/80">
                  <span className="shrink-0 whitespace-nowrap text-coral">
                    CHAPTER {theme.index}
                  </span>
                  <span className="text-right">{theme.accentNote}</span>
                </div>

                <div
                  className={`reveal-clip relative overflow-hidden border border-ivory/15 bg-forest-dark ${aspectClass}`}
                >
                  <EditorialImage
                    src={theme.image}
                    alt={theme.imageAlt}
                    width={1200}
                    height={900}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/20 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <h3 className="font-serif text-3xl font-medium text-ivory sm:text-4xl">
                      {theme.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-coral">
                      {theme.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-start gap-4 border-b border-ivory/15 pb-7">
                  <p className="max-w-lg text-sm leading-relaxed text-sand/85 sm:text-base">
                    {theme.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onExploreTheme(theme.categoryFilter)}
                    className="group/btn inline-flex shrink-0 whitespace-nowrap items-center gap-2 border border-ivory/30 bg-forest-dark/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-coral hover:bg-coral hover:text-charcoal cursor-pointer"
                  >
                    <span>Explore {theme.categoryFilter}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-coral transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-charcoal"
                      aria-hidden="true"
                    />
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
