'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Box,
  LayoutGrid,
  X,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { Work } from '@/types';
import { Button } from '@/components/ui/button';
import WorksExhibition3D from '@/components/3d/WorksExhibition3D';

const CATEGORIES = ['All', 'Commercial', 'Editorial', 'Runway', 'Film & Drama'] as const;

export default function WorksClient({ works }: { works: Work[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  const filteredWorks = useMemo(
    () =>
      activeCategory === 'All'
        ? works
        : works.filter((item) => item.category === activeCategory),
    [works, activeCategory]
  );

  return (
    <div className="container mx-auto px-4 py-10 sm:py-16 max-w-7xl">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <span className="text-champagne font-semibold tracking-[0.25em] uppercase text-[11px] sm:text-xs mb-3 block">
          Agency Selected Works &amp; Campaigns
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-3 sm:mb-4 tracking-tight">
          Client Works &amp; Highlights
        </h1>
        <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto font-light">
          Explore commercial campaigns, fashion editorials, cinematic releases, and runway showcases in our interactive 3D exhibition or editorial grid.
        </p>
      </div>

      {/* Category Tabs & 3D / Grid Switcher */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 sm:mb-12 pb-6 border-b border-border">
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-full border border-border bg-card p-1">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              viewMode === '3d'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Box className="w-3.5 h-3.5" /> 3D Stage
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> Grid View
          </button>
        </div>
      </div>

      {/* Portfolio Display */}
      <div className="mb-20">
        {viewMode === '3d' ? (
          <WorksExhibition3D works={filteredWorks} onSelectWork={setSelectedWork} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWorks.map((work) => (
              <div
                key={work.id}
                onClick={() => setSelectedWork(work)}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-champagne/60 transition-all hover:shadow-xl flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-champagne border border-white/15">
                    {work.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono text-white/80 border border-white/15">
                    {work.year}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-mono tracking-[0.22em] text-primary mb-1">
                      {work.client}
                    </p>
                    <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {work.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed mb-4">
                      {work.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-muted-foreground block">Featuring:</span>
                      <Link
                        href={`/talents/${work.talentId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sm font-semibold hover:text-primary transition-colors inline-flex items-center gap-1"
                      >
                        {work.talentName} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="text-xs rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                    >
                      Inspect
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Brand Partner CTA Banner */}
      <div className="bg-card border border-border rounded-xl p-10 md:p-14 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">
          Planning an Upcoming Brand Campaign or Film Production?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-base font-light">
          Our casting directors collaborate closely with advertising agencies and production houses to match the ideal persona to your creative storyboard.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link href="/booking">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 cursor-pointer">
              Initiate Casting Request
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="rounded-full px-8 cursor-pointer">
              Contact Creative Directors
            </Button>
          </Link>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={() => setSelectedWork(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl my-auto rounded-xl border border-border bg-card overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-secondary">
              <Image
                src={selectedWork.image}
                alt={selectedWork.title}
                fill
                sizes="800px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-champagne">
                  {selectedWork.client} · {selectedWork.year}
                </span>
                {selectedWork.location && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> {selectedWork.location}
                  </span>
                )}
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold">
                {selectedWork.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {selectedWork.description}
              </p>

              {selectedWork.deliverables && (
                <div className="space-y-2 pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Campaign Deliverables
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedWork.deliverables.map((d) => (
                      <span
                        key={d}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs border border-border"
                      >
                        <CheckCircle2 className="w-3 h-3 text-champagne" /> {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/talents/${selectedWork.talentId}`}
                  className="text-sm font-semibold hover:text-primary transition-colors flex items-center gap-1.5"
                >
                  View Talent Profile: {selectedWork.talentName}{' '}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href={`/booking?talent=${encodeURIComponent(selectedWork.talentName)}`}>
                  <Button className="bg-primary text-primary-foreground rounded-full px-6 text-xs uppercase tracking-widest cursor-pointer">
                    Book {selectedWork.talentName}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
