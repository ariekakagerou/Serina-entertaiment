'use client';

import React, { useMemo, useState } from 'react';
import { Talent } from '@/types';
import TalentCard from './TalentCard';
import SearchFilterPanel, { CategoryFilter, HeightFilter } from './SearchFilterPanel';

interface TalentDirectoryProps {
  initialTalents: Talent[];
}

function parseHeightCm(heightStr: string): number {
  const num = parseInt(heightStr.replace(/[^0-9]/g, ''), 10);
  return Number.isNaN(num) ? 0 : num;
}

export default function TalentDirectory({ initialTalents }: TalentDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [heightFilter, setHeightFilter] = useState<HeightFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(
    () => ({
      all: initialTalents.length,
      model: initialTalents.filter((t) => t.category === 'model' || t.category === 'both').length,
      actress: initialTalents.filter((t) => t.category === 'actress' || t.category === 'both')
        .length,
    }),
    [initialTalents]
  );

  const filteredTalents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return initialTalents.filter((talent) => {
      const matchesCategory =
        activeCategory === 'all' ||
        talent.category === activeCategory ||
        talent.category === 'both';

      const heightCm = parseHeightCm(talent.stats.height);
      const matchesHeight =
        heightFilter === 'all' ||
        (heightFilter === 'tall' && heightCm >= 170) ||
        (heightFilter === 'petite' && heightCm > 0 && heightCm < 170);

      const matchesSearch =
        query.length === 0 ||
        talent.name.toLowerCase().includes(query) ||
        (talent.jpName && talent.jpName.includes(searchQuery.trim())) ||
        talent.biography.toLowerCase().includes(query) ||
        (talent.specialties &&
          talent.specialties.some((s) => s.toLowerCase().includes(query)));

      return matchesCategory && matchesHeight && matchesSearch;
    });
  }, [initialTalents, activeCategory, heightFilter, searchQuery]);

  const handleReset = () => {
    setActiveCategory('all');
    setHeightFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-10">
      <SearchFilterPanel
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        heightFilter={heightFilter}
        onHeightFilterChange={setHeightFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        counts={counts}
        onReset={handleReset}
      />

      {filteredTalents.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-8">
          {filteredTalents.map((talent) => (
            <TalentCard key={talent.id} talent={talent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card border border-border rounded-2xl space-y-3">
          <p className="text-xl font-heading font-bold">No Talents Found</p>
          <p className="text-muted-foreground text-sm">
            Try adjusting your category, height range, or search keyword.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold uppercase tracking-widest text-primary hover:underline cursor-pointer pt-2"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
