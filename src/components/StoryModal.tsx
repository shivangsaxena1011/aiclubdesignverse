import React from 'react';
import { ArrowUpRight, Clock, MapPin, X } from 'lucide-react';
import { Destination, DESTINATIONS, TravelStory } from '../data/wanderlyData';
import { useEditorialDialog } from '../hooks/useEditorialDialog';
import { EditorialImage } from './EditorialImage';

interface StoryModalProps {
  story: TravelStory | null;
  onClose: () => void;
  onSelectDestination: (destination: Destination) => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  story,
  onClose,
  onSelectDestination,
}) => {
  const dialogRef = useEditorialDialog(Boolean(story), onClose);

  const relatedDestination = story
    ? DESTINATIONS.find((d) => d.id === story.relatedDestinationId)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="story-modal-title"
      closedby="any"
      className="editorial-dialog m-auto max-h-[90dvh] w-[min(94dvw,780px)] overflow-y-auto border border-charcoal/20 bg-ivory p-0 text-charcoal shadow-2xl"
    >
      {story && (
        <article>
          {/* Header Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-charcoal/12 bg-ivory/95 px-6 py-4 backdrop-blur-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
              {story.issue}
            </span>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close journal dispatch"
              className="inline-flex h-9 w-9 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-ivory cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-charcoal">
                <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                {story.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                {story.readTime}
              </span>
              <span>By {story.author}</span>
            </div>

            <h1
              id="story-modal-title"
              className="mt-4 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl"
            >
              {story.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-charcoal-muted sm:text-lg">
              {story.dek}
            </p>

            <div className="mt-7 aspect-[16/9] overflow-hidden border border-charcoal/12 bg-sand/40">
              <EditorialImage
                src={story.image}
                alt={story.imageAlt}
                width={1200}
                height={675}
              />
            </div>

            <blockquote className="my-8 border-l-2 border-coral pl-5 font-serif text-lg italic leading-relaxed text-forest sm:text-xl">
              {story.pullQuote}
            </blockquote>

            <div className="space-y-5 text-base leading-relaxed text-charcoal/90">
              {story.paragraphs.map((para, index) => (
                <p
                  key={para}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:text-forest'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/12 pt-6">
              <button
                type="button"
                onClick={onClose}
                className="border border-charcoal/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-forest hover:text-forest cursor-pointer"
              >
                Close story
              </button>

              {relatedDestination && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectDestination(relatedDestination);
                  }}
                  className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
                >
                  <span>Explore {relatedDestination.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
};
