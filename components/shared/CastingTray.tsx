'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Briefcase, Trash2, ArrowRight } from 'lucide-react';
import { useTalentStore } from '@/store/useTalentStore';
import { Button } from '@/components/ui/button';
import { useIsMounted } from '@/hooks/useIsMounted';

export default function CastingTray() {
  const { shortlist, removeFromShortlist, clearShortlist, isDrawerOpen, setDrawerOpen } =
    useTalentStore();
  const mounted = useIsMounted();

  if (!mounted || (shortlist.length === 0 && !isDrawerOpen)) {
    return null;
  }

  const bookingQuery = shortlist.map((t) => t.name).join(', ');

  return (
    <div className="no-print">
      {/* Floating Shortlist Pill when Drawer is Closed */}
      {!isDrawerOpen && shortlist.length > 0 && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5 sm:gap-3 rounded-full bg-card/95 backdrop-blur-md border border-primary/40 px-4 py-2.5 sm:px-5 sm:py-3 shadow-2xl hover:border-primary transition-all cursor-pointer group"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
          </span>
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-foreground">
            Shortlist
          </span>
          <span className="rounded-full bg-primary text-primary-foreground text-xs font-mono px-2 py-0.5 sm:px-2.5">
            {shortlist.length}
          </span>
        </button>
      )}

      {/* Slide-over Casting Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-md bg-card border-l border-border h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-champagne font-semibold">
                  Casting Dispatch Tray
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold mt-1">
                  Shortlisted Talents ({shortlist.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close casting shortlist"
                className="p-2 rounded-full border border-border hover:border-primary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
              {shortlist.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <Briefcase className="w-10 h-10 text-muted-foreground/40 mx-auto" />
                  <p className="font-heading text-xl font-semibold">Your Shortlist is Empty</p>
                  <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
                    Browse the roster and click &ldquo;+ Shortlist&rdquo; on any talent card to prepare a multi-talent casting inquiry.
                  </p>
                  <Link href="/talents" onClick={() => setDrawerOpen(false)}>
                    <Button variant="outline" size="sm" className="mt-2">
                      Explore Roster
                    </Button>
                  </Link>
                </div>
              ) : (
                shortlist.map((talent) => (
                  <div
                    key={talent.id}
                    className="flex items-center gap-4 p-3 rounded-xl border border-border bg-background/70 hover:border-primary/40 transition-colors"
                  >
                    <Link
                      href={`/talents/${talent.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className="relative w-16 h-20 rounded-lg overflow-hidden shrink-0 bg-secondary"
                    >
                      <Image
                        src={talent.mainImage}
                        alt={talent.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] uppercase tracking-widest text-primary font-semibold">
                        {talent.category}
                      </p>
                      <Link
                        href={`/talents/${talent.id}`}
                        onClick={() => setDrawerOpen(false)}
                        className="font-heading font-bold text-base truncate block hover:text-primary transition-colors"
                      >
                        {talent.name}
                      </Link>
                      <p className="text-xs text-muted-foreground font-mono">
                        {talent.stats.height} · {talent.stats.bust}/{talent.stats.waist}/{talent.stats.hips}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromShortlist(talent.id)}
                      aria-label={`Remove ${talent.name} from shortlist`}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {shortlist.length > 0 && (
              <div className="p-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-border bg-background/60 space-y-3">
                <Link
                  href={`/booking?talents=${encodeURIComponent(bookingQuery)}`}
                  onClick={() => setDrawerOpen(false)}
                  className="block"
                >
                  <Button className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 cursor-pointer">
                    Proceed to Casting Booking <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <button
                  type="button"
                  onClick={clearShortlist}
                  className="w-full py-2 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  Clear Shortlist
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
