import React from 'react';
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { TRAVEL_STORIES, TravelStory } from '../data/wanderlyData';
import { EditorialImage } from './EditorialImage';

interface StoriesSectionProps {
  onSelectStory: (story: TravelStory) => void;
}

export const StoriesSection: React.FC<StoriesSectionProps> = ({
  onSelectStory,
}) => {
  const [leadStory, ...secondaryStories] = TRAVEL_STORIES;

  return (
    <section
      id="stories"
      className="border-b border-charcoal/12 bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Magazine Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/12 pb-8 md:flex-row md:items-end reveal-item">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-coral-dark">
              <span className="inline-block h-[1px] w-7 bg-coral" aria-hidden="true" />
              <span>03 · THE WANDERLY JOURNAL</span>
            </p>
            <h2
              className="font-serif font-medium tracking-[-0.02em] text-charcoal"
              style={{
                fontSize: 'clamp(2.1rem, 1.45rem + 2.4vw, 3.55rem)',
                lineHeight: 1.08,
              }}
            >
              Stories worth wandering for.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-charcoal-muted sm:text-base">
            Dispatches written on the road—celebrating light, stillness, and places that linger long after unpacking.
          </p>
        </div>

        {/* Lead Cover Feature */}
        {leadStory && (
          <article className="group reveal-item mt-12 grid grid-cols-1 gap-8 border-b border-charcoal/12 pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="reveal-clip relative overflow-hidden border border-charcoal/12 bg-sand/40 aspect-[16/10] lg:col-span-7">
              <EditorialImage
                src={leadStory.image}
                alt={leadStory.imageAlt}
                width={1400}
                height={875}
                className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                <span>{leadStory.issue}</span>
                <span aria-hidden="true" className="text-charcoal/30">
                  /
                </span>
                <span className="inline-flex items-center gap-1 text-charcoal-muted">
                  <Clock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  {leadStory.readTime}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl">
                {leadStory.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                {leadStory.dek}
              </p>

              <blockquote className="mt-6 border-l-2 border-coral pl-4 font-serif text-base italic leading-relaxed text-charcoal/90">
                {leadStory.pullQuote}
              </blockquote>

              <div className="mt-7 flex flex-col gap-3 border-t border-charcoal/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-charcoal-muted">
                  By <strong className="font-semibold text-charcoal">{leadStory.author}</strong> ·{' '}
                  {leadStory.location}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStory(leadStory)}
                  className="group/link inline-flex shrink-0 whitespace-nowrap items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:text-coral-dark sm:self-auto cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read dispatch</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Magazine Columns */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {secondaryStories.map((story, idx) => {
            const colClass = idx === 0 ? 'lg:col-span-5' : 'lg:col-span-7';
            const imgAspect =
              idx === 0 ? 'aspect-[4/4.3]' : 'aspect-[16/10]';

            return (
              <article
                key={story.id}
                style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
                className={`group reveal-item flex flex-col justify-between ${colClass}`}
              >
                <div>
                  <div
                    className={`reveal-clip relative overflow-hidden border border-charcoal/12 bg-sand/40 ${imgAspect}`}
                  >
                    <EditorialImage
                      src={story.image}
                      alt={story.imageAlt}
                      width={1200}
                      height={900}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                    <span>{story.issue}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-charcoal-muted">
                      <Clock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                      {story.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-charcoal sm:text-3xl">
                    {story.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                    {story.dek}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-charcoal/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-charcoal-muted">
                    By <strong className="text-charcoal">{story.author}</strong> · {story.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="group/link inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 self-start text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:text-coral-dark sm:self-auto cursor-pointer"
                  >
                    <span>Read dispatch</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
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
