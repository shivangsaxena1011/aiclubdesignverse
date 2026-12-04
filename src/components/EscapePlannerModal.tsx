import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Compass, MapPin, X } from 'lucide-react';
import {
  Destination,
  DESTINATIONS,
  EXPERIENCE_THEMES,
  ExperienceTheme,
} from '../data/wanderlyData';
import { useEditorialDialog } from '../hooks/useEditorialDialog';
import { EditorialImage } from './EditorialImage';

interface EscapePlannerModalProps {
  isOpen: boolean;
  initialThemeId?: string;
  onClose: () => void;
  onSelectDestination: (destination: Destination) => void;
}

export const EscapePlannerModal: React.FC<EscapePlannerModalProps> = ({
  isOpen,
  initialThemeId,
  onClose,
  onSelectDestination,
}) => {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    initialThemeId ?? EXPERIENCE_THEMES[0].id
  );
  const dialogRef = useEditorialDialog(isOpen, onClose);

  useEffect(() => {
    if (isOpen && initialThemeId) {
      setSelectedThemeId(initialThemeId);
    }
  }, [isOpen, initialThemeId]);

  const selectedTheme: ExperienceTheme =
    EXPERIENCE_THEMES.find((t) => t.id === selectedThemeId) ??
    EXPERIENCE_THEMES[0];

  const matchedDestinations = DESTINATIONS.filter((dest) =>
    selectedTheme.matchingDestinationIds.includes(dest.id)
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="escape-planner-title"
      closedby="any"
      className="editorial-dialog m-auto max-h-[90dvh] w-[min(94dvw,820px)] overflow-y-auto border border-charcoal/20 bg-ivory p-0 text-charcoal shadow-2xl"
    >
      <div>
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-charcoal/12 bg-ivory/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
            <Compass className="h-4 w-4 text-coral" aria-hidden="true" />
            <span>WANDERLY ESCAPE FINDER</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close escape planner"
            className="inline-flex h-9 w-9 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-ivory cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-9">
          <h1
            id="escape-planner-title"
            className="font-serif text-3xl font-medium text-charcoal sm:text-4xl"
          >
            Find the place that feels like you.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-muted sm:text-base">
            Select how you want your next journey to feel, and we will pair you with our curated destinations.
          </p>

          {/* Mood Selector */}
          <div
            role="radiogroup"
            aria-label="Choose your travel mood"
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {EXPERIENCE_THEMES.map((theme) => {
              const active = theme.id === selectedThemeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedThemeId(theme.id)}
                  className={`border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-charcoal/18 bg-ivory-deep/50 text-charcoal hover:border-forest'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                        active ? 'text-coral' : 'text-forest'
                      }`}
                    >
                      CHAPTER {theme.index}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-[0.14em] ${
                        active ? 'text-ivory/85' : 'text-charcoal-muted'
                      }`}
                    >
                      {theme.categoryFilter}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-xl font-medium">
                    {theme.title}
                  </p>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? 'text-ivory/90' : 'text-charcoal-muted'
                    }`}
                  >
                    {theme.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Matched Results */}
          <div className="mt-8 border-t border-charcoal/12 pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-coral-dark">
              CURATED MATCHES FOR “{selectedTheme.title.toUpperCase()}”
            </p>

            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {matchedDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="group flex flex-col justify-between border border-charcoal/15 bg-ivory-deep/65"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-sand/40">
                      <EditorialImage
                        src={dest.image}
                        fallbackSrc={dest.fallbackImage}
                        alt={dest.imageAlt}
                        objectPosition={dest.objectPosition}
                        width={700}
                        height={440}
                        className="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-serif text-2xl font-medium text-charcoal">
                          {dest.name}
                        </h2>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
                          <MapPin className="h-3 w-3 text-coral" aria-hidden="true" />
                          {dest.country}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                        {dest.experience}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-charcoal/10 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectDestination(dest);
                      }}
                      className="inline-flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:text-coral-dark cursor-pointer"
                    >
                      <span>Open destination dossier</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};
