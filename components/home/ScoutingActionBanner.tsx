import Link from 'next/link';
import { ArrowRight, ChevronsRight } from 'lucide-react';

export default function ScoutingActionBanner() {
  return (
    <section className="container mx-auto px-4">
      <div className="border-y border-border py-12 sm:py-16">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-7">
          {/* 1. Crisp Editorial Dual-Action Bar (WANTED / SCOUTING) */}
          <div className="w-full border border-foreground/20 bg-charcoal text-white">
            <div className="py-2 px-4 text-center border-b border-white/15">
              <span className="text-[11px] font-bold uppercase tracking-[0.38em] text-white">
                WANTED · SCOUTING &amp; CASTING
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
              {/* Left Action: Talent Audition */}
              <Link
                href="/join"
                className="group flex items-center justify-between gap-4 px-5 py-4 bg-charcoal hover:bg-white/5 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-jp text-sm font-semibold text-white truncate">
                    新人・所属の応募はコチラ
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 mt-0.5">
                    Official Audition Entry
                  </p>
                </div>
                <ChevronsRight className="w-4 h-4 text-champagne shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Right Action: Client Booking */}
              <Link
                href="/booking"
                className="group flex items-center justify-between gap-4 px-5 py-4 bg-primary hover:bg-primary/90 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-jp text-sm font-semibold text-white truncate">
                    出演依頼・キャスティング
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/80 mt-0.5">
                    Book Talent · Ginza Desk
                  </p>
                </div>
                <ChevronsRight className="w-4 h-4 text-white shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* 2. Clean Tactile Capsule Bubble Action Button */}
          <Link
            href="/join"
            className="group w-full max-w-xl rounded-full border-2 border-foreground bg-background px-7 py-4 sm:px-10 sm:py-5 text-center shadow-[0_6px_0_0_var(--border)] hover:shadow-[0_3px_0_0_var(--primary)] hover:border-primary hover:translate-y-[2px] transition-all"
          >
            <span className="block text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-1">
              2026 – 2027 New Face Scouting · 新規募集
            </span>
            <span className="block text-base sm:text-xl font-heading font-bold text-foreground group-hover:text-primary transition-colors">
              Model &amp; Actress Auditions
            </span>
            <span className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <span className="font-jp">応募詳細・エントリーはコチラから</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
