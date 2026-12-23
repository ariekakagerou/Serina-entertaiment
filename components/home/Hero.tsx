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
    <div className="w-full h-full min-h-[360px] sm:min-h-[440px] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-border border-t-primary animate-spin" />
    </div>
  ),
});

interface HeroProps {
  featuredTalents?: Talent[];
}

export default function Hero({ featuredTalents = [] }: HeroProps) {
  const [stageMode, setStageMode] = useState<'3d' | 'spotlight'>('3d');
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const activeTalent = featuredTalents[spotlightIndex];

  return (
    <section className="relative min-h-[86vh] w-full overflow-hidden bg-background border-b border-border flex items-center">
      {/* Vertical Japanese Typography Rail (Desktop) */}
      <div className="hidden xl:flex flex-col items-center gap-6 absolute right-6 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none">
        <div className="w-px h-16 bg-border" />
        <span className="writing-vertical-rl font-jp text-xs tracking-[0.45em] text-muted-foreground">
          {BRAND_JP} · 銀座東京
        </span>
        <div className="w-px h-16 bg-border" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 space-y-7 animate-fade-in">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-champagne" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-muted-foreground">
                Tokyo · Paris · Milan
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-heading font-bold text-foreground leading-[1.06] tracking-tight">
                Defining{' '}
                <span className="text-primary italic font-normal">Elegance</span>{' '}
                in Motion.
              </h1>
              <p className="font-jp text-sm tracking-[0.24em] text-champagne">
                洗練された才能を、世界の舞台へ。
              </p>
            </div>

            <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed font-light">
              Serina Entertainment is a boutique agency in Ginza, Tokyo dedicated to representing elite female models and dramatic actresses with Japanese discipline and international reach.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/talents">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 rounded-none text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer"
                >
                  Explore Roster <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/booking">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-foreground/30 hover:border-primary px-8 h-12 rounded-none text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer"
                >
                  Book Talent
                </Button>
              </Link>
              <Link href="/join">
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground px-5 h-12 rounded-none text-xs uppercase tracking-[0.2em] cursor-pointer"
                >
                  Audition
                </Button>
              </Link>
            </div>

            {/* Featured Talent Quick Switcher */}
            {featuredTalents.length > 0 && (
              <div className="pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
                    Roster Index
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    Select to Preview
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {featuredTalents.slice(0, 4).map((talent, idx) => {
                    const isSelected = stageMode === 'spotlight' && spotlightIndex === idx;
                    return (
                      <button
                        key={talent.id}
                        type="button"
                        onClick={() => {
                          setSpotlightIndex(idx);
                          setStageMode('spotlight');
                        }}
                        className={`text-left p-2.5 border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-primary bg-primary/8'
                            : 'border-border bg-card/40 hover:border-foreground/40'
                        }`}
                      >
                        <p className="text-[10px] font-mono text-muted-foreground">0{idx + 1}</p>
                        <p className="font-heading text-sm font-semibold truncate">
                          {talent.name}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {talent.category}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive 3D Emblem Stage / Spotlight Frame */}
          <div className="lg:col-span-6">
            <div className="border border-border bg-card p-4 sm:p-5">
              {/* Stage Mode Switcher */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
                  {stageMode === '3d' ? 'Interactive 3D Crest' : 'Editorial Spotlight'}
                </span>
                <div className="inline-flex border border-border bg-background p-0.5">
                  <button
                    type="button"
                    onClick={() => setStageMode('3d')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      stageMode === '3d'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Box className="w-3 h-3" /> 3D Emblem
                  </button>
                  {activeTalent && (
                    <button
                      type="button"
                      onClick={() => setStageMode('spotlight')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        stageMode === 'spotlight'
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Camera className="w-3 h-3" /> Spotlight
                    </button>
                  )}
                </div>
              </div>

              {/* Stage Viewport */}
              {stageMode === '3d' || !activeTalent ? (
                <div className="relative h-[380px] sm:h-[460px] w-full flex items-center justify-center">
                  <ToriiEmblem3D />
                </div>
              ) : (
                <div className="relative h-[380px] sm:h-[460px] w-full mt-3 overflow-hidden group">
                  <Image
                    src={activeTalent.mainImage}
                    alt={activeTalent.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-champagne block mb-1">
                        {activeTalent.category} · {activeTalent.location || 'Tokyo'}
                      </span>
                      <h3 className="font-heading text-3xl font-bold text-white">
                        {activeTalent.name}
                      </h3>
                      {activeTalent.jpName && (
                        <p className="font-jp text-sm text-white/80 mt-0.5">
                          {activeTalent.jpName}
                        </p>
                      )}
                    </div>
                    <Link href={`/talents/${activeTalent.id}`}>
                      <Button
                        size="sm"
                        className="bg-white text-charcoal hover:bg-platinum rounded-none text-xs cursor-pointer"
                      >
                        3D Comp Card <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
