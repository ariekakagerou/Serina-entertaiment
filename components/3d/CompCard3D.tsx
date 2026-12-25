'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Talent } from '@/types';
import { RotateCw, Printer, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompCard3DProps {
  talent: Talent;
}

export default function CompCard3D({ talent }: CompCard3DProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 14;
    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const backGallery = (talent.gallery && talent.gallery.length > 0
    ? talent.gallery
    : [talent.mainImage]
  ).slice(0, 4);

  return (
    <div className="space-y-4">
      <div
        className="perspective-1400 w-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          onClick={() => setIsFlipped((prev) => !prev)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFlipped((prev) => !prev);
            }
          }}
          aria-label={`Interactive 3D Comp Card for ${talent.name}. Click to flip between portrait front and measurements back.`}
          style={{
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${
              tilt.rotateY + (isFlipped ? 180 : 0)
            }deg)`,
            transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="preserve-3d relative min-h-[430px] sm:min-h-0 aspect-[3/4] w-full cursor-pointer select-none"
        >
          {/* FRONT FACE: Editorial Portrait */}
          <div className="backface-hidden absolute inset-0 rounded-2xl overflow-hidden border border-border/80 bg-card shadow-2xl">
            <Image
              src={talent.mainImage}
              alt={talent.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />

            {/* Specular 3D Foil Glare */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45 mix-blend-soft-light transition-opacity"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.65), transparent 55%)`,
              }}
            />

            {/* Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />

            {/* Top Seal */}
            <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
              <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white border border-white/15">
                {talent.category}
              </span>
              <span className="bg-black/60 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider sm:tracking-widest text-champagne border border-white/15">
                Click to Flip 3D
              </span>
            </div>

            {/* Bottom Nameplate */}
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex items-end justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] sm:tracking-[0.28em] text-champagne mb-1">
                  Serina Entertainment · Tokyo
                </p>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white leading-none truncate">
                  {talent.name}
                </h2>
                {talent.jpName && (
                  <p className="font-jp text-xs sm:text-sm text-white/80 mt-1.5 tracking-widest">
                    {talent.jpName}
                  </p>
                )}
              </div>
              <div className="text-right font-mono text-xs text-white/80 shrink-0">
                <p>{talent.stats.height}</p>
                <p className="text-[10px] text-white/60">
                  {talent.stats.bust}/{talent.stats.waist}/{talent.stats.hips}
                </p>
              </div>
            </div>
          </div>

          {/* BACK FACE: Official Physical Comp Card / Sedcard */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl overflow-hidden border border-champagne/40 bg-card text-card-foreground shadow-2xl p-4 sm:p-6 flex flex-col justify-between">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border pb-2.5 sm:pb-3 gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.28em] text-champagne">
                  Official Comp Card · Sedcard
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-bold mt-0.5 truncate">{talent.name}</h3>
              </div>
              <div className="text-right shrink-0">
                <p className="font-serif text-xs font-bold tracking-[0.2em]">SERINA</p>
                <p className="text-[9px] font-mono text-muted-foreground">
                  CARD-00{talent.id}
                </p>
              </div>
            </div>

            {/* 2x2 Tearsheet Mosaic */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5 my-2.5 sm:my-3 flex-1">
              {backGallery.map((img, i) => (
                <div
                  key={i}
                  className="relative rounded-lg overflow-hidden bg-secondary border border-border/60"
                >
                  <Image
                    src={img}
                    alt={`${talent.name} pose ${i + 1}`}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Verified Specs Strip */}
            <div className="border-t border-border pt-2.5 sm:pt-3 space-y-2 sm:space-y-2.5">
              <div className="grid grid-cols-5 gap-1 sm:gap-2 text-center">
                {[
                  { label: 'HT', val: talent.stats.height },
                  { label: 'B', val: talent.stats.bust },
                  { label: 'W', val: talent.stats.waist },
                  { label: 'H', val: talent.stats.hips },
                  { label: 'SHOE', val: talent.stats.shoes },
                ].map((spec) => (
                  <div key={spec.label} className="rounded-lg bg-secondary/70 py-1 sm:py-1.5 px-0.5 sm:px-1 min-w-0">
                    <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-muted-foreground">
                      {spec.label}
                    </p>
                    <p className="text-[10px] sm:text-xs font-mono font-bold truncate">{spec.val}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] sm:text-[10px] text-muted-foreground font-mono">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary shrink-0" /> Ginza HQ Verified
                </span>
                <span>booking@serina-ent.jp</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls below 3D Card */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setIsFlipped((prev) => !prev)}
          className="text-xs uppercase tracking-wider cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5 mr-2 text-primary" />
          {isFlipped ? 'Show Portrait Front' : 'Flip to Comp Card Back'}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => window.print()}
          className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5 mr-2 text-champagne" />
          Print / Save PDF
        </Button>
      </div>
    </div>
  );
}
