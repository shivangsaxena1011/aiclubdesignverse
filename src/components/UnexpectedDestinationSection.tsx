import React from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

const SOCOTRA_PRIMARY_IMAGE = {
  src: 'https://images.pexels.com/photos/33476952/pexels-photo-33476952.jpeg?auto=compress&cs=tinysrgb&w=1600',
  fallback:
    'https://images.pexels.com/photos/16565430/pexels-photo-16565430.jpeg?auto=compress&cs=tinysrgb&w=1400',
  alt: 'Ancient umbrella-shaped Dragon Blood Trees (Dracaena cinnabari) across the limestone plateau of Socotra Island, Yemen',
};

const SOCOTRA_LAGOON_IMAGE = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Detwah_lagoon_%286408178947%29.jpg',
  fallback:
    'https://images.pexels.com/photos/16565430/pexels-photo-16565430.jpeg?auto=compress&cs=tinysrgb&w=1000',
  alt: 'Turquoise waters and white sandbar curve of Detwah Lagoon on the northwest coast of Socotra',
};

export const UnexpectedDestinationSection: React.FC = () => {
  return (
    <section
      id="socotra"
      aria-labelledby="socotra-headline"
      className="relative overflow-hidden border-b border-[#E8D8BD]/15 bg-[#202B27] py-20 text-[#F7F4EC] sm:py-28 lg:py-32"
    >
      {/* Subtle Volcanic & Lagoon Ambient Framing Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#64B5AA]/40 to-transparent"
      />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT / PRIMARY VISUAL: Dragon Blood Trees + Supporting Detwah Lagoon */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Top Photographic Coordinates Strip */}
              <div className="reveal-item mb-3 flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8D8BD]/80">
                <span className="inline-flex items-center gap-2 text-[#64B5AA]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>DIKSAM PLATEAU · SOCOTRA</span>
                </span>
                <span className="hidden sm:inline">12.4634° N, 53.8237° E</span>
              </div>

              {/* Dominant Dragon Blood Trees Frame */}
              <div className="group reveal-clip relative overflow-hidden border border-[#E8D8BD]/20 bg-[#161F1C] aspect-[4/4.2] sm:aspect-[16/11] lg:aspect-[13/12]">
                <EditorialImage
                  src={SOCOTRA_PRIMARY_IMAGE.src}
                  fallbackSrc={SOCOTRA_PRIMARY_IMAGE.fallback}
                  alt={SOCOTRA_PRIMARY_IMAGE.alt}
                  width={1400}
                  height={1200}
                  objectPosition="center center"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202B27]/80 via-transparent to-[#202B27]/20"
                />

                {/* Bottom-Left Ecological Caption */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
                  <span className="inline-block border border-[#64B5AA]/40 bg-[#202B27]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64B5AA] backdrop-blur-xs">
                    DRACAENA CINNABARI
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F4EC]/85">
                    Endemic dragon blood trees rooted in ancient limestone highlands.
                  </p>
                </div>
              </div>

              {/* Supporting Photograph: Detwah Lagoon Inset */}
              <div
                className="reveal-item mt-5 border border-[#E8D8BD]/25 bg-[#202B27] p-3 sm:mt-0 sm:ml-auto sm:-mt-20 sm:mr-6 sm:w-[290px] sm:relative sm:z-10 sm:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.65)]"
                style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
              >
                <div className="group relative aspect-[16/10] overflow-hidden bg-[#161F1C]">
                  <EditorialImage
                    src={SOCOTRA_LAGOON_IMAGE.src}
                    fallbackSrc={SOCOTRA_LAGOON_IMAGE.fallback}
                    alt={SOCOTRA_LAGOON_IMAGE.alt}
                    width={900}
                    height={560}
                    objectPosition="center center"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em]">
                  <span className="text-[#64B5AA]">DETWAH LAGOON</span>
                  <span className="text-[#E8D8BD]/75">TURQUOISE SHORE</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / EDITORIAL CONTENT */}
          <div className="lg:col-span-5">
            <div
              className="reveal-item flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64B5AA]"
              style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            >
              <span className="inline-block h-[1px] w-8 bg-[#B86F4D]" aria-hidden="true" />
              <span>THE UNEXPECTED DESTINATION · 06</span>
            </div>

            {/* Destination Name & Country */}
            <div
              className="reveal-item mt-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E8D8BD]/20 pb-4"
              style={{ '--reveal-delay': '110ms' } as React.CSSProperties}
            >
              <span className="font-serif text-2xl font-medium tracking-[0.12em] text-[#E8D8BD] sm:text-3xl">
                SOCOTRA
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B86F4D]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>YEMEN</span>
              </span>
            </div>

            {/* Main Headline */}
            <h2
              id="socotra-headline"
              className="reveal-item mt-6 font-serif font-medium tracking-[-0.02em] text-[#F7F4EC]"
              style={
                {
                  fontSize: 'clamp(2.2rem, 1.5rem + 2.4vw, 3.65rem)',
                  lineHeight: 1.06,
                  '--reveal-delay': '160ms',
                } as React.CSSProperties
              }
            >
              The Island That{' '}
              <span className="italic font-normal text-[#E8D8BD]">
                Doesn&apos;t Feel Real.
              </span>
            </h2>

            {/* Supporting Copy */}
            <div
              className="reveal-item mt-6 space-y-4 text-base leading-relaxed text-[#E8D8BD]/85"
              style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            >
              <p>
                Somewhere beyond the familiar lies an island of impossible landscapes, ancient dragon blood trees and turquoise shores.
              </p>
              <p>
                Welcome to Socotra — a destination that feels like another world, yet exists right here on Earth.
              </p>
            </div>

            {/* Two Editorial Highlights */}
            <div
              className="reveal-item mt-8 grid grid-cols-1 gap-5 border-t border-[#E8D8BD]/20 pt-6 sm:grid-cols-2"
              style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
            >
              <div className="border-l-2 border-[#B86F4D] pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8D8BD]">
                  01 — OTHERWORLDLY LANDSCAPES
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#E8D8BD]/80 sm:text-sm">
                  Dragon blood trees and extraordinary limestone formations.
                </p>
              </div>

              <div className="border-l-2 border-[#64B5AA] pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8D8BD]">
                  02 — TURQUOISE ESCAPES
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#E8D8BD]/80 sm:text-sm">
                  White-sand beaches, clear lagoons and remote shores.
                </p>
              </div>
            </div>

            {/* Prominent CTA */}
            <div
              className="reveal-item mt-9"
              style={{ '--reveal-delay': '340ms' } as React.CSSProperties}
            >
              <a
                href="#experiences"
                className="group inline-flex whitespace-nowrap items-center gap-3 bg-[#64B5AA] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#202B27] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8D8BD]"
              >
                <span>Discover Socotra</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
