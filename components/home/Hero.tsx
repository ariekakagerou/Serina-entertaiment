'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Box, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Talent } from '@/types';
import { BRAND_JP } from '@/constants';

const ToriiEmblem3D = dynamic(() => import('@/components/3d/ToriiEmblem3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-border border-t-primary animate-spin" />
    </div>
  ),
});

interface HeroProps {
  featuredTalents?: Talent[];
}

const BLOB_PATH_NORM =
  'M 0.52 0.05 C 0.76 0.03, 0.94 0.16, 0.94 0.38 C 0.94 0.52, 0.87 0.58, 0.89 0.72 C 0.91 0.88, 0.74 0.96, 0.48 0.95 C 0.22 0.94, 0.07 0.82, 0.07 0.60 C 0.07 0.38, 0.16 0.10, 0.52 0.05 Z';

const BLOB_PATH_100 =
  'M 52 5 C 76 3, 94 16, 94 38 C 94 52, 87 58, 89 72 C 91 88, 74 96, 48 95 C 22 94, 7 82, 7 60 C 7 38, 16 10, 52 5 Z';

export default function Hero({ featuredTalents = [] }: HeroProps) {
  const [stageMode, setStageMode] = useState<'spotlight' | '3d'>('spotlight');
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const visibleTalents = featuredTalents.slice(0, 4);
  const activeTalent = visibleTalents[spotlightIndex];
  const showing3D = stageMode === '3d' || !activeTalent;

  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden bg-background border-b border-border flex items-center">
      {/* Ambient Editorial Radial Glow & Decorative Geometric Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,color-mix(in_srgb,var(--champagne)_13%,transparent),transparent_58%),radial-gradient(circle_at_18%_75%,color-mix(in_srgb,var(--primary)_7%,transparent),transparent_52%)]"
      />

      {/* Top-Left Minimalist Striped Square Motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex items-center justify-center absolute top-8 left-6 lg:left-12 w-14 h-14 opacity-45"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, color-mix(in srgb, var(--champagne) 45%, transparent) 0px, color-mix(in srgb, var(--champagne) 45%, transparent) 2px, transparent 2px, transparent 6px)',
        }}
      >
        <span className="font-serif text-lg font-bold tracking-[0.2em] text-foreground/70">
          SE
        </span>
      </div>

      {/* Bottom-Left Striped Circle Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-12 left-8 lg:left-16 w-20 h-20 rounded-full opacity-45"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, color-mix(in srgb, var(--border) 95%, transparent) 0px, color-mix(in srgb, var(--border) 95%, transparent) 3px, transparent 3px, transparent 8px)',
        }}
      />

      {/* Floating Minimalist Dots & Rings Across the Canvas */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-20 left-[30%] w-3 h-3 rounded-full border border-foreground/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-32 left-[42%] w-1.5 h-1.5 rounded-full bg-champagne/75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-24 left-[46%] w-4 h-4 rounded-full bg-primary/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-[46%] left-[51%] w-2.5 h-2.5 rounded-full border border-champagne/60 bg-background"
      />

      {/* Vertical Japanese Typography Rail (Desktop) */}
      <div className="hidden xl:flex flex-col items-center gap-6 absolute right-6 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none">
        <div className="w-px h-16 bg-border" />
        <span className="writing-vertical-rl font-jp text-xs tracking-[0.45em] text-muted-foreground">
          {BRAND_JP} · 銀座東京
        </span>
        <div className="w-px h-16 bg-border" />
      </div>

      {/* Main Hero Grid */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-8 items-center">
          {/* Left Column: Airy Editorial Brand & CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 animate-fade-in lg:pr-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-champagne" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-muted-foreground">
                Tokyo · Paris · Milan
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-[36px] sm:text-6xl xl:text-7xl font-heading font-bold text-foreground leading-[1.08] sm:leading-[1.05] tracking-tight">
                Defining{' '}
                <span className="text-primary italic font-normal">Elegance</span>{' '}
                in Motion.
              </h1>
              <p className="font-jp text-xs sm:text-sm tracking-[0.22em] sm:tracking-[0.24em] text-champagne">
                洗練された才能を、世界の舞台へ。
              </p>
            </div>

            <p className="text-muted-foreground text-sm sm:text-lg max-w-lg leading-relaxed font-light">
              Serina Entertainment is a boutique agency in Ginza, Tokyo dedicated to representing elite female models and dramatic actresses with Japanese discipline and international reach.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
              <Link href="/talents" className="col-span-2 sm:col-span-1">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-6 sm:px-8 h-11 sm:h-12 rounded-none text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-semibold cursor-pointer"
                >
                  Explore Roster <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/booking">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-foreground/30 hover:border-primary px-4 sm:px-8 h-11 sm:h-12 rounded-none text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] font-semibold cursor-pointer"
                >
                  Book Talent
                </Button>
              </Link>
              <Link href="/join">
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto border border-border sm:border-transparent text-muted-foreground hover:text-foreground px-4 sm:px-5 h-11 sm:h-12 rounded-none text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] cursor-pointer"
                >
                  Audition
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Organic Blob Portrait + Floating Mini Card + Circular PICK UP! Badge */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-2 pb-4 sm:py-0">
            {/* Hidden SVG ClipPath definition */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="serina-hero-blob" clipPathUnits="objectBoundingBox">
                  <path d={BLOB_PATH_NORM} />
                </clipPath>
              </defs>
            </svg>

            <div className="relative w-full max-w-[330px] sm:max-w-[490px] aspect-square mx-auto">
              {/* Soft glow halo behind the blob */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-champagne/12 blur-2xl"
              />

              {/* Upper-Right Striped Circle + Champagne Dot Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 sm:right-1 top-6 sm:top-14 z-20"
              >
                <span className="absolute -right-1.5 -top-1.5 sm:-right-2 sm:-top-2 w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-champagne/55" />
                <div
                  className="relative w-11 h-11 sm:w-16 sm:h-16 rounded-full"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, var(--primary) 0px, var(--primary) 3px, transparent 3px, transparent 7px)',
                  }}
                />
              </div>

              {/* Organic Blob Visual Viewport */}
              <div
                className="relative w-full h-full bg-card/60"
                style={{ clipPath: 'url(#serina-hero-blob)' }}
              >
                {showing3D ? (
                  <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--champagne)_12%,transparent),transparent_70%)]">
                    <ToriiEmblem3D />
                  </div>
                ) : (
                  <div className="relative w-full h-full group">
                    <Image
                      key={activeTalent.id}
                      src={activeTalent.mainImage}
                      alt={activeTalent.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 490px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                )}
              </div>

              {/* Double Organic Contour Overlay (Solid Champagne + Dotted Rim) */}
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
              >
                <path
                  d={BLOB_PATH_100}
                  fill="none"
                  stroke="var(--champagne)"
                  strokeWidth="0.7"
                  opacity="0.85"
                />
                <path
                  d={BLOB_PATH_100}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.45"
                  strokeDasharray="1.1 2.1"
                  opacity="0.45"
                  transform="translate(50 50) scale(1.028) translate(-50 -50)"
                />
              </svg>

              {/* Floating Bottom-Left Mini Card (Toggles Spotlight <-> Interactive 3D Crest) */}
              {activeTalent && (
                <button
                  type="button"
                  onClick={() =>
                    setStageMode((prev) =>
                      prev === 'spotlight' ? '3d' : 'spotlight'
                    )
                  }
                  aria-label={
                    showing3D
                      ? `Switch to ${activeTalent.name} portrait`
                      : 'Switch to interactive 3D Crest'
                  }
                  className="group absolute left-0 sm:-left-4 bottom-8 sm:bottom-12 z-20 w-28 sm:w-40 rounded-xl border border-champagne/60 bg-card/95 backdrop-blur-md shadow-xl overflow-hidden text-left hover:border-primary transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div
                    className="px-2 sm:px-2.5 py-1 sm:py-1.5 text-center border-b border-border/70"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(to bottom, color-mix(in srgb, var(--champagne) 16%, transparent) 0px, color-mix(in srgb, var(--champagne) 16%, transparent) 2px, transparent 2px, transparent 5px)',
                    }}
                  >
                    <p className="font-serif text-[9px] sm:text-[10px] font-bold tracking-[0.18em] sm:tracking-[0.2em] text-foreground uppercase">
                      SERINA
                    </p>
                    <p className="text-[8px] sm:text-[9px] font-medium text-muted-foreground truncate">
                      {showing3D ? 'Spotlight' : '3D Crest'}
                    </p>
                  </div>

                  <div className="relative h-16 sm:h-24 w-full bg-background/80 flex items-center justify-center overflow-hidden">
                    {showing3D ? (
                      <Image
                        src={activeTalent.mainImage}
                        alt={activeTalent.name}
                        fill
                        sizes="160px"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="relative w-11 h-11 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:scale-110">
                        <Image
                          src="/logo-icon.png"
                          alt="Serina 3D Crest"
                          fill
                          sizes="56px"
                          className="object-contain drop-shadow-[0_2px_10px_rgba(166,48,91,0.35)]"
                        />
                      </div>
                    )}
                    <span className="absolute bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 inline-flex items-center gap-1 rounded-full bg-background/90 border border-border px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] font-mono uppercase tracking-wider text-foreground">
                      {showing3D ? (
                        <>
                          <Camera className="w-2.5 h-2.5 text-primary" /> Photo
                        </>
                      ) : (
                        <>
                          <Box className="w-2.5 h-2.5 text-primary" /> 3D
                        </>
                      )}
                    </span>
                  </div>
                </button>
              )}

              {/* Floating Bottom-Right Circular PICK UP! Badge */}
              {activeTalent && (
                <div className="absolute right-0 sm:-right-2 -bottom-2 sm:bottom-3 z-20 w-36 h-36 sm:w-48 sm:h-48 rounded-full border border-border bg-card/95 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center px-3 py-2 sm:px-4 sm:py-3 text-center">
                  <span className="text-[9px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-champagne mb-1 sm:mb-2">
                    PICK UP!
                  </span>

                  {/* Swallowtail Ribbon Tag with crisp full SVG border */}
                  <Link
                    href={`/talents/${activeTalent.id}`}
                    className="group relative w-full max-w-[126px] sm:max-w-[154px] block py-1 sm:py-1.5 px-2.5 sm:px-3"
                  >
                    <svg
                      viewBox="0 0 160 44"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                    >
                      <polygon
                        points="1,1 158,1 147,22 158,43 1,43"
                        className="fill-primary/10 stroke-primary/50 group-hover:fill-primary/20 transition-colors"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="relative z-10 pr-2">
                      <p className="font-heading text-[11px] sm:text-sm font-bold text-foreground truncate">
                        {activeTalent.name}
                      </p>
                      <p className="text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-muted-foreground">
                        {activeTalent.category}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={`/talents/${activeTalent.id}`}
                    className="mt-1.5 sm:mt-2.5 inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-foreground hover:text-primary transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>Profile</span>
                  </Link>

                  {/* Minimalist Roster Index Switcher Dots */}
                  {visibleTalents.length > 1 && (
                    <div
                      className="mt-1.5 sm:mt-2.5 flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Featured talent spotlight switcher"
                    >
                      {visibleTalents.map((talent, idx) => {
                        const isSelected = idx === spotlightIndex;
                        return (
                          <button
                            key={talent.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            aria-label={`Select ${talent.name}`}
                            onClick={() => {
                              setSpotlightIndex(idx);
                              setStageMode('spotlight');
                            }}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              isSelected
                                ? 'w-5 bg-primary'
                                : 'w-1.5 bg-border hover:bg-champagne'
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
