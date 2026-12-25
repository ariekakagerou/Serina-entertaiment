'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ShowcaseHeroProps {
  eyebrow: string;
  jpLabel?: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaLabel: string;
  ctaIcon?: React.ReactNode;
  targetId: string;
  focusInputId?: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export default function ShowcaseHero({
  eyebrow,
  jpLabel,
  titlePrefix,
  titleHighlight,
  description,
  ctaLabel,
  ctaIcon,
  targetId,
  focusInputId,
  backgroundImage,
  backgroundAlt,
}: ShowcaseHeroProps) {
  const handleCtaClick = () => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusInputId) {
      window.setTimeout(() => {
        const input = document.getElementById(focusInputId);
        input?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <section className="relative w-full overflow-hidden border-b border-border bg-[#0b0a0b] text-white">
      {/* Editorial Atmospheric Backdrop */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt={backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_28%] md:object-center opacity-85"
        />
        {/* Contrast Scrim: vertical-friendly on mobile, left-to-right editorial on desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b0a0b] via-[#0b0a0b]/75 to-[#0b0a0b]/35 md:bg-gradient-to-r md:from-[#0b0a0b] md:via-[#0b0a0b]/82 md:to-[#0b0a0b]/30"
        />
        {/* Wine & Champagne Volumetric Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_76%_40%,rgba(166,48,91,0.24),transparent_54%),radial-gradient(circle_at_64%_18%,rgba(200,169,126,0.14),transparent_48%)]"
        />
      </div>

      {/* Subtle Serina Torii-S Crest Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute right-[4%] lg:right-[6%] top-1/2 -translate-y-[58%] w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 opacity-[0.14] z-0"
      >
        <Image
          src="/logo-icon.png"
          alt=""
          fill
          sizes="320px"
          className="object-contain"
        />
      </div>

      {/* Architectural Diagonal Accent Ribbons (Top-Left & Bottom-Right) */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-6 -left-8 z-0 flex gap-3 rotate-[-38deg] opacity-65">
        <span className="w-32 h-2.5 bg-primary/50" />
        <span className="w-20 h-1 bg-champagne/40 mt-1" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-16 -right-8 z-0 flex flex-col gap-2.5 rotate-[-38deg] opacity-55">
        <span className="w-40 h-3 bg-primary/45" />
        <span className="w-32 h-1 bg-champagne/40 ml-4" />
      </div>

      {/* Vertical Japanese Hairline Accent on Far Right */}
      {jpLabel && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:flex flex-col items-center gap-4 absolute right-6 top-1/2 -translate-y-[55%] z-10 select-none"
        >
          <span className="w-px h-10 bg-white/20" />
          <span className="writing-vertical-rl font-jp text-[11px] tracking-[0.42em] text-champagne/80">
            {jpLabel}
          </span>
          <span className="w-px h-10 bg-white/20" />
        </div>
      )}

      {/* Main Hero Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl pt-12 pb-24 sm:pt-16 sm:pb-32 md:pt-20 md:pb-40">
        <div className="max-w-2xl space-y-4 sm:space-y-5 animate-fade-in">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block w-4 h-[2px] -rotate-[52deg] bg-primary"
            />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.26em] text-champagne">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-heading text-[34px] sm:text-5xl md:text-[56px] lg:text-[62px] font-bold leading-[1.08] sm:leading-[1.06] tracking-tight text-white">
            {titlePrefix}{' '}
            <span className="text-[#d65c87] italic font-normal">
              {titleHighlight}
            </span>
          </h1>

          <p className="text-white/80 text-sm sm:text-lg max-w-xl leading-relaxed font-light">
            {description}
          </p>

          <div className="pt-2">
            <Button
              type="button"
              onClick={handleCtaClick}
              size="lg"
              className="h-12 px-7 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-lg shadow-primary/25 transition-all hover:translate-y-[-1px] cursor-pointer inline-flex items-center gap-2"
            >
              {ctaIcon}
              <span>{ctaLabel}</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Smooth Transition Gradient into Page Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/60 to-transparent z-10"
      />
    </section>
  );
}
