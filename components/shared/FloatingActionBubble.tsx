'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronsRight, Plus, X } from 'lucide-react';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

function SparkleIcon({
  fill,
  className,
}: {
  fill: string;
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
        d="M16 2 C17.5 11.5 20.5 14.5 30 16 C20.5 17.5 17.5 20.5 16 30 C14.5 20.5 11.5 17.5 2 16 C11.5 14.5 14.5 11.5 16 2 Z"
        fill={fill}
        stroke="#454348"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloudPuffIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M11 23 C6.5 23 3.5 19.8 3.5 15.8 C3.5 12.7 5.5 10.2 8.2 9.4 C9.1 5.6 12.5 3 16.5 3 C20.9 3 24.4 6.1 25 10.2 C28.8 10.7 31.8 13.8 31.8 17.6 C31.8 20.8 29.2 23 25.8 23 Z"
        fill="#FFFFFF"
        stroke="#454348"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatBubbleBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M18 3 C9.2 3 2 8.7 2 15.7 C2 19.7 4.3 23.2 8 25.6 L6.8 30 L12 27.6 C13.9 28.2 15.9 28.4 18 28.4 C26.8 28.4 34 22.7 34 15.7 C34 8.7 26.8 3 18 3 Z"
        fill="#FFFFFF"
      />
      <text
        x="18"
        y="18.2"
        textAnchor="middle"
        fill="#06C755"
        fontSize="8.2"
        fontWeight="900"
        fontFamily="var(--font-sans), system-ui, sans-serif"
        letterSpacing="0.3"
      >
        BOOK
      </text>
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
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black text-white px-4 py-2.5 shadow-[0_8px_22px_rgba(0,0,0,0.4)] hover:border-primary transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#06C755] shrink-0" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em]">
            WANTED · Audition
          </span>
          <Plus className="w-3.5 h-3.5 text-white/80" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`no-print fixed right-3 sm:right-6 z-40 w-[328px] sm:w-[372px] max-w-[calc(100vw-1.5rem)] flex flex-col items-center gap-2.5 animate-in fade-in slide-in-from-bottom-3 duration-200 ${bottomPosition}`}
    >
      {/* Top WANTED Dual-Action Box */}
      <div className="relative w-full bg-black text-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/20">
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize scouting & casting widget"
          className="absolute right-1.5 top-1.5 p-1 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="py-1 px-6 text-center">
          <span className="font-sans text-sm sm:text-base font-extrabold uppercase tracking-[0.16em] text-white">
            WANTED
          </span>
        </div>

        <div className="bg-white p-[2px] grid grid-cols-2 gap-[2px]">
          {/* Left Action: Talent Audition */}
          <Link
            href="/join"
            className="group bg-black hover:bg-neutral-900 text-white px-2.5 py-2 flex items-center justify-between gap-1.5 transition-colors"
          >
            <div className="min-w-0 leading-tight">
              <p className="font-sans text-[10px] sm:text-[11px] font-bold text-white truncate">
                New Face &amp;
              </p>
              <p className="font-sans text-[10px] sm:text-[11px] font-bold text-white truncate">
                Talent Audition
              </p>
            </div>
            <ChevronsRight className="w-3.5 h-3.5 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Right Action: Book Talent / Casting */}
          <Link
            href="/booking"
            className="group bg-[#06C755] hover:bg-[#05b34c] text-white px-2.5 py-2 flex items-center justify-between gap-1.5 transition-colors"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <ChatBubbleBadgeIcon className="w-6 h-5 sm:w-7 sm:h-6 shrink-0" />
              <div className="min-w-0 leading-tight">
                <p className="font-sans text-[10px] sm:text-[11px] font-bold text-white truncate">
                  Book Talent
                </p>
                <p className="font-sans text-[10px] sm:text-[11px] font-bold text-white truncate">
                  Casting Desk
                </p>
              </div>
            </div>
            <ChevronsRight className="w-3.5 h-3.5 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Bottom Pastel Rainbow-Bordered Capsule Bubble */}
      <Link
        href="/join"
        className="group relative w-full block focus:outline-none"
      >
        {/* Top-left sparkles & cloud */}
        <SparkleIcon
          fill="#baf3ff"
          className="pointer-events-none absolute -top-3.5 left-4 z-20 w-7 h-7 sm:w-8 sm:h-8 drop-shadow-sm"
        />
        <SparkleIcon
          fill="#fef9c3"
          className="pointer-events-none absolute -top-1 left-10 z-20 w-4 h-4 sm:w-5 sm:h-5"
        />
        <CloudPuffIcon className="pointer-events-none absolute top-3 -left-2 z-20 w-6 h-5 sm:w-7 sm:h-5" />

        {/* Bottom-right sparkles & cloud */}
        <CloudPuffIcon className="pointer-events-none absolute bottom-4 -right-2 z-20 w-6 h-5 sm:w-7 sm:h-5" />
        <SparkleIcon
          fill="#fef9c3"
          className="pointer-events-none absolute -bottom-2 right-11 z-20 w-6 h-6 sm:w-7 sm:h-7"
        />
        <SparkleIcon
          fill="#baf3ff"
          className="pointer-events-none absolute -bottom-3.5 right-4 z-20 w-7 h-7 sm:w-8 sm:h-8 drop-shadow-sm"
        />

        {/* Outer dark stroke -> pastel rainbow band -> inner dark stroke -> white capsule */}
        <div className="rounded-full bg-[#454348] p-[2px] shadow-[0_8px_22px_rgba(0,0,0,0.3)] transition-transform duration-200 group-hover:scale-[1.02]">
          <div
            className="rounded-full p-[5px] sm:p-[6px]"
            style={{
              background:
                'linear-gradient(90deg, #98e5f7 0%, #c6b8f5 28%, #f8c1d8 52%, #fdf0b3 76%, #9ae8f6 100%)',
            }}
          >
            <div className="rounded-full bg-[#4b494e] p-[1.5px]">
              <div className="rounded-full bg-white px-4 py-2 sm:px-5 sm:py-2.5 text-center">
                <svg
                  viewBox="0 0 340 28"
                  className="w-full h-6 sm:h-7 overflow-visible"
                  role="img"
                  aria-label="New Model and Actress Auditions"
                >
                  <defs>
                    <linearGradient
                      id="serina-pastel-text"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#93dcf7" />
                      <stop offset="28%" stopColor="#ccb7f7" />
                      <stop offset="54%" stopColor="#f8bdd4" />
                      <stop offset="78%" stopColor="#fbe9aa" />
                      <stop offset="100%" stopColor="#9ce8f5" />
                    </linearGradient>
                  </defs>
                  <text
                    x="170"
                    y="19.5"
                    textAnchor="middle"
                    fill="url(#serina-pastel-text)"
                    stroke="#3b393e"
                    strokeWidth="3.6"
                    paintOrder="stroke fill"
                    strokeLinejoin="round"
                    fontSize="14"
                    fontWeight="900"
                    fontFamily="var(--font-sans), system-ui, sans-serif"
                    letterSpacing="0.3"
                  >
                    NEW! MODEL &amp; ACTRESS AUDITIONS
                  </text>
                </svg>

                <p className="mt-0.5 flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-[#4a484c] tracking-wide">
                  <span>Apply online! Details &amp; Entry Here</span>
                  <span aria-hidden="true" className="text-[9px] text-[#3b393e]">
                    ▶
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
