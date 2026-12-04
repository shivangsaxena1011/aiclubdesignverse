import React from 'react';
import { ArrowUpRight, Calendar, Compass, Clock, MapPin, Sparkles, X } from 'lucide-react';
import {
  Destination,
  DestinationCategory,
  TRAVEL_STORIES,
  TravelStory,
} from '../data/wanderlyData';
import { useEditorialDialog } from '../hooks/useEditorialDialog';
import { EditorialImage } from './EditorialImage';

interface DestinationModalProps {
  destination: Destination | null;
  onClose: () => void;
  onExploreCategory: (category: DestinationCategory) => void;
  onOpenStory: (story: TravelStory) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  onClose,
  onExploreCategory,
  onOpenStory,
}) => {
  const dialogRef = useEditorialDialog(Boolean(destination), onClose);

  const pairedStory = destination
    ? TRAVEL_STORIES.find((s) => s.relatedDestinationId === destination.id)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="destination-modal-title"
      closedby="any"
      className="editorial-dialog m-auto max-h-[90dvh] w-[min(94dvw,880px)] overflow-y-auto border border-charcoal/20 bg-ivory p-0 text-charcoal shadow-2xl"
    >
      {destination && (
        <div>
          {/* Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-charcoal/12 bg-ivory/95 px-6 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
              <span>{destination.category}</span>
              <span aria-hidden="true" className="text-charcoal/30">
                /
              </span>
              <span className="text-charcoal-muted">{destination.regionLabel}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label={`Close ${destination.name} details`}
              className="inline-flex h-9 w-9 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-ivory cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Modal Photography */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand/40">
            <EditorialImage
              src={destination.image}
              fallbackSrc={destination.fallbackImage}
              alt={destination.imageAlt}
              objectPosition={destination.objectPosition}
              width={1400}
              height={788}
            />
          </div>

          {/* Editorial Content */}
          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-charcoal/12 pb-6">
              <div>
                <h1
                  id="destination-modal-title"
                  className="font-serif text-3xl font-medium text-charcoal sm:text-5xl"
                >
                  {destination.name}
                </h1>
                <p className="mt-2 font-serif text-lg italic text-forest">
                  {destination.editorialLead}
                </p>
              </div>
              <div className="flex flex-col items-start sm:items-end">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
                  <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  {destination.country}
                </span>
                <span className="mt-1 text-xs text-charcoal-muted">
                  {destination.coordinates}
                </span>
              </div>
            </div>

            {/* Metadata Strip */}
            <div className="grid grid-cols-1 gap-5 border-b border-charcoal/12 py-6 sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted">
                  <Calendar className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  Best Season
                </p>
                <p className="mt-1.5 text-sm font-medium text-charcoal">
                  {destination.bestSeason}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted">
                  <Clock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  Ideal Pace
                </p>
                <p className="mt-1.5 text-sm font-medium text-charcoal">
                  {destination.idealPace}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted">
                  <Sparkles className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  Sensory Note
                </p>
                <p className="mt-1.5 text-sm text-charcoal-muted">
                  {destination.sensoryNote}
                </p>
              </div>
            </div>

            {/* Narrative + Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                  THE SETTING
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  {destination.description}
                </p>
              </div>

              <div className="lg:col-span-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                  CURATED MOMENTS
                </h2>
                <ul className="mt-3 space-y-3">
                  {destination.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                    >
                      <Compass
                        className="mt-0.5 h-4 w-4 shrink-0 text-coral"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/12 pt-6">
              <button
                type="button"
                onClick={() => {
                  const category = destination.category;
                  onClose();
                  onExploreCategory(category);
                }}
                className="inline-flex items-center gap-2 border border-charcoal/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-forest hover:text-forest cursor-pointer"
              >
                <span>More {destination.category} places</span>
              </button>

              {pairedStory ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenStory(pairedStory);
                  }}
                  className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
                >
                  <span>Read journal story</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-dark cursor-pointer"
                >
                  <span>Back to discovery</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
