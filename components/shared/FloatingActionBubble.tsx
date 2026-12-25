'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, ChevronRight, ChevronsRight, Plus, X } from 'lucide-react';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

function EditorialStar({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M16 2 C17.2 12 20 14.8 30 16 C20 17.2 17.2 20 16 30 C14.8 20 12 17.2 2 16 C12 14.8 14.8 12 16 2 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function FloatingActionBubble() {
  const [minimized, setMinimized] = useState(false);
  const pathname = usePathname();
  const { shortlist, isDrawerOpen } = useTalentStore();
  const mounted = useIsMounted();

  if (!mounted || pathname !== '/' || isDrawerOpen) return null;

  const hasShortlistPill = shortlist.length > 0;
  const bottomPosition = hasShortlistPill ? 'bottom-22' : 'bottom-5';

  if (minimized) {
    return (
      <div className={`no-print fixed right-4 sm:right-6 z-40 ${bottomPosition}`}>
        <button
          type="button"
          onClick={() => setMinimized(false)}
          aria-label="Open WANTED scouting & casting bubble"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/95 backdrop-blur-xl text-foreground px-4 py-2.5 shadow-2xl hover:border-primary transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
            WANTED · Audition
          </span>
          <Plus className="w-3.5 h-3.5 text-champagne" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`no-print fixed right-3 sm:right-6 z-40 w-[328px] sm:w-[376px] max-w-[calc(100vw-1.5rem)] flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200 ${bottomPosition}`}
    >
      {/* Top WANTED Dual-Action Card */}
      <div className="relative w-full rounded-2xl border border-border bg-card/95 backdrop-blur-xl text-card-foreground p-2.5 shadow-2xl">
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize scouting & casting widget"
          className="absolute right-2.5 top-2.5 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="py-1 px-6 flex items-center justify-center gap-2.5">
          <span className="w-4 h-px bg-champagne/60" />
          <span className="font-heading text-sm sm:text-base font-bold uppercase tracking-[0.24em] text-foreground">
            WANTED
          </span>
          <span className="w-4 h-px bg-champagne/60" />
        </div>

        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {/* Left Action: Talent Audition */}
          <Link
            href="/join"
            className="group rounded-xl border border-border bg-secondary/75 hover:bg-secondary hover:border-champagne/70 text-foreground px-3 py-2.5 flex items-center justify-between gap-1.5 transition-all"
          >
            <div className="min-w-0 leading-tight">
              <p className="font-sans text-[10px] sm:text-[11px] font-bold text-foreground truncate">
                New Face &amp;
              </p>
              <p className="font-sans text-[10px] sm:text-[11px] font-bold text-champagne truncate">
                Talent Audition
              </p>
            </div>
            <ChevronsRight className="w-3.5 h-3.5 text-champagne shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Right Action: Book Talent / Casting */}
          <Link
            href="/booking"
            className="group rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-2.5 flex items-center justify-between gap-1.5 transition-all shadow-sm"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-6 h-6 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <Briefcase className="w-3.5 h-3.5 text-primary-foreground" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="font-sans text-[10px] sm:text-[11px] font-bold text-primary-foreground truncate">
                  Book Talent
                </p>
                <p className="font-sans text-[10px] sm:text-[11px] font-medium text-primary-foreground/85 truncate">
                  Casting Desk
                </p>
              </div>
            </div>
            <ChevronsRight className="w-3.5 h-3.5 text-primary-foreground shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Bottom Luxury Wine & Champagne Capsule Banner */}
      <Link
        href="/join"
        className="group relative w-full block focus:outline-none"
      >
        {/* Subtle Champagne & Wine 4-Point Editorial Stars */}
        <EditorialStar className="pointer-events-none absolute -top-2.5 left-5 z-20 w-5 h-5 text-champagne drop-shadow-sm" />
        <EditorialStar className="pointer-events-none absolute -top-1 left-10 z-20 w-3 h-3 text-primary" />
        <EditorialStar className="pointer-events-none absolute -bottom-1.5 right-10 z-20 w-3.5 h-3.5 text-primary" />
        <EditorialStar className="pointer-events-none absolute -bottom-2.5 right-5 z-20 w-5 h-5 text-champagne drop-shadow-sm" />

        {/* Wine-to-Champagne Gradient Rim matching Serina Theme */}
        <div
          className="rounded-full p-[1.5px] shadow-2xl transition-transform duration-200 group-hover:scale-[1.015]"
          style={{
            background:
              'linear-gradient(110deg, var(--primary) 0%, var(--champagne) 50%, var(--primary) 100%)',
          }}
        >
          <div className="rounded-full bg-card/95 backdrop-blur-xl px-5 py-2.5 text-center border border-border/40">
            <p className="font-sans text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] text-foreground leading-tight">
              <span className="text-primary">NEW!</span> MODEL &amp; ACTRESS AUDITIONS
            </p>
            <p className="mt-0.5 inline-flex items-center justify-center gap-1 text-[10px] sm:text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors tracking-wide">
              <span>Explore Audition Details &amp; Info</span>
              <ChevronRight className="w-3 h-3 text-champagne group-hover:translate-x-0.5 transition-transform" />
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
