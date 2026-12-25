'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Work } from '@/types';
import { ChevronLeft, ChevronRight, Eye, Rotate3d } from 'lucide-react';

interface WorksExhibition3DProps {
  works: Work[];
  onSelectWork: (work: Work) => void;
}

export default function WorksExhibition3D({ works, onSelectWork }: WorksExhibition3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  if (works.length === 0) return null;

  const total = works.length;
  const safeActive = Math.min(activeIndex, total - 1);

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (diff > 45) prev();
    else if (diff < -45) next();
    dragStartX.current = null;
  };

  const currentWork = works[safeActive];

  return (
    <div className="space-y-8">
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') prev();
          if (e.key === 'ArrowRight') next();
        }}
        aria-label="3D Interactive Works Exhibition Carousel"
        className="relative h-[380px] sm:h-[490px] w-full overflow-hidden rounded-xl border border-border bg-card/60 backdrop-blur-sm flex items-center justify-center select-none cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {/* Subtle Radial Floor Lighting */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[radial-gradient(ellipse_at_bottom,rgba(166,48,91,0.22),transparent_70%)]" />

        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ perspective: '1500px' }}
        >
          {works.map((work, idx) => {
            // Shortest circular offset
            let offset = idx - safeActive;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = absOffset <= 2;

            const translateX = offset * 255;
            const translateZ = -absOffset * 185;
            const rotateY = -offset * 24;
            const scale = isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.14);
            const opacity = visible ? (isCenter ? 1 : Math.max(0.35, 1 - absOffset * 0.3)) : 0;

            return (
              <div
                key={work.id}
                onClick={() => {
                  if (isCenter) onSelectWork(work);
                  else setActiveIndex(idx);
                }}
                style={{
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 20 - absOffset,
                  pointerEvents: visible ? 'auto' : 'none',
                  transition: 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`absolute w-[244px] sm:w-[400px] rounded-2xl overflow-hidden border bg-card shadow-2xl cursor-pointer ${
                  isCenter
                    ? 'border-champagne/60 shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                    : 'border-border/60'
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-secondary overflow-hidden">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="420px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-champagne border border-white/15">
                    {work.category} · {work.year}
                  </div>
                  {isCenter && (
                    <div className="absolute top-3 right-3 bg-primary/90 text-white px-2.5 py-1 rounded-full text-[10px] font-medium flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Case Study
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-champagne mb-1">
                    {work.client}
                  </p>
                  <h3 className="font-heading text-lg sm:text-xl font-bold truncate">
                    {work.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                    {work.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous campaign in 3D stage"
          className="absolute left-1.5 sm:left-6 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-background/85 backdrop-blur-md border border-border hover:border-primary flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next campaign in 3D stage"
          className="absolute right-1.5 sm:right-6 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-background/85 backdrop-blur-md border border-border hover:border-primary flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2 rounded-full bg-background/85 backdrop-blur-md border border-border px-3 sm:px-3.5 py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-muted-foreground whitespace-nowrap">
          <Rotate3d className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-champagne shrink-0" />
          <span className="hidden sm:inline">Drag or Click Side Cards · </span>
          <span>0{safeActive + 1} / 0{total}</span>
        </div>
      </div>

      {/* Active Stage Footer Caption */}
      {currentWork && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-champagne">
              Now Exhibiting · {currentWork.client}
            </p>
            <p className="font-heading text-xl font-bold">{currentWork.title}</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectWork(currentWork)}
            className="text-xs font-semibold uppercase tracking-widest text-primary hover:underline cursor-pointer self-start sm:self-auto"
          >
            Inspect Full Campaign Brief →
          </button>
        </div>
      )}
    </div>
  );
}
