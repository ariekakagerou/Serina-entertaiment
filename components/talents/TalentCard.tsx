'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Check } from 'lucide-react';
import { Talent } from '@/types';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

interface TalentCardProps {
  talent: Talent;
}

export default function TalentCard({ talent }: TalentCardProps) {
  const { shortlist, toggleShortlist } = useTalentStore();
  const mounted = useIsMounted();

  const isShortlisted = mounted && shortlist.some((item) => item.id === talent.id);

  const handleToggleShortlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleShortlist(talent);
  };

  return (
    <article className="group flex flex-col">
      <Link href={`/talents/${talent.id}`} className="block">
        {/* Sharp-edged portrait without overlapping badges */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary">
          <Image
            src={talent.mainImage}
            alt={talent.name}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Subtle Editorial Hover Measurements Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-champagne">
              Comp Card · {talent.stats.height}
            </p>
            <p className="text-[11px] font-mono text-white/90 mt-0.5">
              B {talent.stats.bust} · W {talent.stats.waist} · H {talent.stats.hips}
            </p>
            <span className="inline-block text-[10px] uppercase tracking-widest text-white/75 pt-1.5">
              Inspect 3D Comp Card →
            </span>
          </div>
        </div>
      </Link>

      {/* Clean Japanese Editorial Footer Below Photo */}
      <div className="pt-3 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/talents/${talent.id}`} className="min-w-0 flex-1">
            {talent.jpName ? (
              <h3 className="font-jp text-base sm:text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors truncate">
                {talent.jpName}
              </h3>
            ) : (
              <h3 className="font-heading text-base sm:text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors truncate">
                {talent.name}
              </h3>
            )}
          </Link>

          <button
            type="button"
            onClick={handleToggleShortlist}
            aria-label={
              isShortlisted
                ? `Remove ${talent.name} from casting shortlist`
                : `Add ${talent.name} to casting shortlist`
            }
            className={`inline-flex items-center justify-center gap-1 min-h-[28px] min-w-[28px] sm:min-h-0 sm:min-w-0 px-2 py-1 sm:py-0.5 text-[10px] font-semibold uppercase tracking-wider border transition-all cursor-pointer shrink-0 mt-0.5 ${
              isShortlisted
                ? 'bg-primary text-primary-foreground border-primary'
                : 'border-border text-muted-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {isShortlisted ? (
              <>
                <Check className="w-2.5 h-2.5" />
                <span className="hidden sm:inline">Shortlisted</span>
              </>
            ) : (
              <>
                <Plus className="w-2.5 h-2.5" />
                <span className="hidden sm:inline">Shortlist</span>
              </>
            )}
          </button>
        </div>

        <Link href={`/talents/${talent.id}`} className="block space-y-0.5">
          {talent.jpName && (
            <p className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors truncate">
              {talent.name}
            </p>
          )}
          <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-muted-foreground/80 truncate">
            {talent.category === 'both' ? 'Model · Actress' : talent.category} ·{' '}
            {talent.location || 'Tokyo'} · {talent.stats.height}
          </p>
        </Link>
      </div>
    </article>
  );
}
