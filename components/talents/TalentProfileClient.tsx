'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  Maximize2,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Talent } from '@/types';
import { Button } from '@/components/ui/button';
import { InstagramIcon } from '@/components/ui/icons';
import CompCard3D from '@/components/3d/CompCard3D';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

interface TalentProfileClientProps {
  talent: Talent;
}

export default function TalentProfileClient({ talent }: TalentProfileClientProps) {
  const { shortlist, toggleShortlist } = useTalentStore();
  const mounted = useIsMounted();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isShortlisted = mounted && shortlist.some((item) => item.id === talent.id);
  const gallery = talent.gallery ?? [];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, gallery.length]);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-6xl">
      {/* Breadcrumb */}
      <div className="no-print mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/talents"
          className="text-xs uppercase tracking-widest font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Roster
        </Link>
        <span className="text-[11px] uppercase font-mono tracking-widest text-champagne">
          Serina Exclusive Representation
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Left: Interactive 3D Comp Card */}
        <div className="lg:col-span-5">
          <CompCard3D talent={talent} />
        </div>

        {/* Right: Talent Specs & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="mb-6">
            <span className="text-champagne font-semibold tracking-[0.25em] uppercase text-[11px] mb-2 block">
              Official Profile &amp; Interactive 3D Comp Card
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-1">
              {talent.name}
            </h1>
            {talent.jpName && (
              <p className="font-jp text-2xl text-muted-foreground mb-5 tracking-wider">
                {talent.jpName}
              </p>
            )}
            <div className="w-20 h-0.5 bg-champagne mb-6" />
            <p className="text-muted-foreground text-base leading-relaxed font-light">
              {talent.biography}
            </p>
          </div>

          {/* Specialties & Languages */}
          {(talent.specialties || talent.languages) && (
            <div className="flex flex-wrap gap-2 mb-7">
              {talent.specialties?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-[11px] font-medium bg-secondary text-foreground border border-border"
                >
                  {tag}
                </span>
              ))}
              {talent.languages && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono text-champagne border border-champagne/40 bg-champagne/5">
                  <Globe className="w-3 h-3" /> {talent.languages.join(' · ')}
                </span>
              )}
            </div>
          )}

          {/* Sedcard Measurements Table */}
          <div className="mb-8 bg-card p-6 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Physical Specifications
              </span>
              <span className="text-[11px] text-champagne font-mono">Agency Verified</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-6">
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Height</p>
                <p className="text-lg font-bold font-mono">{talent.stats.height}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Bust</p>
                <p className="text-lg font-bold font-mono">{talent.stats.bust}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Waist</p>
                <p className="text-lg font-bold font-mono">{talent.stats.waist}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Hips</p>
                <p className="text-lg font-bold font-mono">{talent.stats.hips}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Shoe Size</p>
                <p className="text-lg font-bold font-mono">{talent.stats.shoes}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
                  Availability
                </p>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  {talent.availability || 'Available'}
                </p>
              </div>
            </div>
          </div>

          {/* Socials & Clearance */}
          <div className="flex flex-wrap items-center gap-4 mb-8 text-sm">
            {talent.socials.instagram && (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-muted-foreground text-xs font-mono border border-border">
                <InstagramIcon className="w-3.5 h-3.5 text-primary" /> {talent.socials.instagram}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              <ShieldCheck className="w-4 h-4 text-champagne" /> Exclusive Rights Cleared
            </span>
          </div>

          {/* Direct Actions */}
          <div className="no-print flex flex-col sm:flex-row gap-3">
            <Link
              href={`/booking?talent=${encodeURIComponent(talent.name)}`}
              className="flex-1"
            >
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer"
              >
                <Calendar className="w-4 h-4 mr-2" /> Booking Inquiry
              </Button>
            </Link>

            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => toggleShortlist(talent)}
              className={`h-12 rounded-full text-xs uppercase tracking-widest cursor-pointer px-6 ${
                isShortlisted ? 'border-primary bg-primary/10 text-primary' : 'border-border'
              }`}
            >
              {isShortlisted ? (
                <>
                  <Check className="w-4 h-4 mr-2" /> Shortlisted
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" /> Add to Shortlist
                </>
              )}
            </Button>

            <Link href="/contact">
              <Button
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto h-12 rounded-full text-xs uppercase tracking-widest cursor-pointer"
              >
                Media Kit
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Editorial & Portfolio Gallery with Lightbox */}
      {gallery.length > 0 && (
        <section className="no-print border-t border-border pt-16 mb-20">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-champagne font-semibold tracking-[0.25em] uppercase text-[11px] mb-1 block">
                Visual Portfolio
              </span>
              <h2 className="text-3xl font-heading font-bold">
                Editorial &amp; Campaign Tearsheets
              </h2>
            </div>
            <p className="text-xs text-muted-foreground font-mono">
              Click any frame for full-screen lightbox
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {gallery.map((imgUrl, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-secondary border border-border shadow-sm hover:border-champagne/60 hover:shadow-xl transition-all cursor-pointer text-left"
              >
                <Image
                  src={imgUrl}
                  alt={`${talent.name} portfolio look ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 text-white text-xs font-semibold px-4 py-1.5 bg-black/75 rounded-full backdrop-blur-md border border-white/15">
                    <Maximize2 className="w-3.5 h-3.5 text-champagne" /> View High-Res
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Direct Casting Callout */}
      <div className="no-print bg-card border border-border rounded-xl p-8 sm:p-10 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="font-heading text-2xl font-bold">Require Customized Casting Options?</h3>
        <p className="text-sm text-muted-foreground max-w-lg mx-auto">
          Our casting directors arrange closed auditions, slate video tests, and availability holds tailored to your production dates and territory rights.
        </p>
        <Link href={`/booking?talent=${encodeURIComponent(talent.name)}`} className="inline-block">
          <Button className="bg-primary text-primary-foreground rounded-full px-8 text-xs uppercase tracking-widest mt-2 cursor-pointer">
            Schedule Casting Discussion
          </Button>
        </Link>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && gallery[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-3 right-3 sm:top-6 sm:right-6 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
                }}
                aria-label="Previous tearsheet"
                className="absolute left-2 sm:left-8 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % gallery.length);
                }}
                aria-label="Next tearsheet"
                className="absolute right-2 sm:right-8 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-2xl aspect-[3/4] max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={gallery[lightboxIndex]}
              alt={`${talent.name} high-resolution look ${lightboxIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-contain"
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-1 text-xs font-mono text-white/85 border border-white/15">
              {talent.name} · Frame 0{lightboxIndex + 1} / 0{gallery.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
