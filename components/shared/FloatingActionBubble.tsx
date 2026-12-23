'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, X, ArrowUpRight } from 'lucide-react';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

export default function FloatingActionBubble() {
  const [open, setOpen] = useState(false);
  const { shortlist, isDrawerOpen } = useTalentStore();
  const mounted = useIsMounted();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!mounted || isDrawerOpen) return null;

  const hasShortlistPill = shortlist.length > 0;

  return (
    <div
      className={`no-print fixed right-6 z-40 flex flex-col items-end gap-2.5 transition-all duration-300 ${
        hasShortlistPill ? 'bottom-22' : 'bottom-6'
      }`}
    >
      {/* Minimal Editorial Quick-Action Menu */}
      {open && (
        <div className="w-64 border border-border bg-background/95 backdrop-blur-md shadow-xl divide-y divide-border animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="px-4 py-2.5 flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-muted-foreground">
              Quick Actions · 窓口
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick action menu"
              className="text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <Link
            href="/join"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between px-4 py-3 hover:bg-secondary/60 transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Audition Entry
              </p>
              <p className="font-jp text-[11px] text-muted-foreground">
                新人・モデル・女優募集
              </p>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-primary shrink-0" />
          </Link>

          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between px-4 py-3 hover:bg-secondary/60 transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Book Talent
              </p>
              <p className="text-[11px] text-muted-foreground">
                Casting &amp; Commercial Desk
              </p>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          </Link>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between px-4 py-3 hover:bg-secondary/60 transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Tokyo HQ
              </p>
              <p className="text-[11px] text-muted-foreground">
                Ginza Inquiries &amp; Press
              </p>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          </Link>
        </div>
      )}

      {/* Understated Capsule Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open quick action menu"
        className="inline-flex items-center gap-2.5 rounded-full border border-foreground/25 bg-foreground text-background px-4 py-2.5 shadow-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-pointer"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
          Audition / Book
        </span>
        {open ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
