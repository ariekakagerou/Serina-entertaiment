'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '@/types';

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Serina Entertainment operates with an unmistakable Ginza precision. From casting slate delivery to on-set professionalism in Shibuya and Paris, Aoi Tanaka elevated every single frame of our autumn flagship film.',
    author: 'Haruka Nishimura',
    role: 'Executive Creative Producer',
    company: 'Dentsu Luxury Division',
    project: 'Shiseido Ginza Radiance Campaign',
  },
  {
    id: 't2',
    quote:
      'When casting a lead actress capable of holding long, quiet dramatic beats without dialogue, Mina Sato was effortless. Her preparation and agency support made our entire festival schedule seamless.',
    author: 'Takeshi Morimoto',
    role: 'Film Director',
    company: 'Toho Pictures Collaboration',
    project: 'Midnight in Roppongi',
  },
  {
    id: 't3',
    quote:
      'Rarely do you find a boutique Japanese agency whose talent transitions so naturally between Hakone architectural editorials and Milanese couture fittings.',
    author: 'Claire Laurent',
    role: 'Senior Fashion Editor',
    company: 'International Editorial Partner',
    project: 'Autumn / Winter Couture Story',
  },
];

export default function TestimonialsSection({
  testimonials = DEFAULT_TESTIMONIALS,
}: {
  testimonials?: Testimonial[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex] ?? DEFAULT_TESTIMONIALS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="container mx-auto px-4">
      <div className="border-y border-border py-10 sm:py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne block">
              Industry Perspectives · 評価
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold leading-tight">
              Trusted by Creative Directors
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Long-term production partnerships built on punctuality, rights clarity, and screen presence.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 sm:w-9 sm:h-9 border border-border hover:border-foreground flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 sm:w-9 sm:h-9 border border-border hover:border-foreground flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-muted-foreground ml-2">
                0{activeIndex + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-10 lg:border-l border-border space-y-5 sm:space-y-6">
            <blockquote className="text-lg sm:text-xl md:text-2xl font-heading leading-relaxed text-foreground">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-sm text-foreground">{current.author}</p>
                <p className="text-xs text-muted-foreground">
                  {current.role} · {current.company}
                </p>
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-champagne">
                {current.project}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
