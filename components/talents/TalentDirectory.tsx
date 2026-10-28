'use client';

import React, { useState } from 'react';
import { Talent } from '@/types';
import TalentCard from './TalentCard';
import { Search, SlidersHorizontal } from 'lucide-react';

interface TalentDirectoryProps {
  initialTalents: Talent[];
}

export default function TalentDirectory({ initialTalents }: TalentDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'model' | 'actress'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTalents = initialTalents.filter((talent) => {
    const matchesCategory =
      activeCategory === 'all' ||
      talent.category === activeCategory ||
      talent.category === 'both';

    const matchesSearch =
      talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (talent.jpName && talent.jpName.includes(searchQuery)) ||
      talent.biography.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-card p-4 rounded-2xl border border-border">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-secondary/10 text-muted-foreground hover:bg-secondary/20 hover:text-foreground'
            }`}
          >
            All Talents ({initialTalents.length})
          </button>
          <button
            onClick={() => setActiveCategory('model')}
            className={`px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'model'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-secondary/10 text-muted-foreground hover:bg-secondary/20 hover:text-foreground'
            }`}
          >
            Models ({initialTalents.filter(t => t.category === 'model' || t.category === 'both').length})
          </button>
          <button
            onClick={() => setActiveCategory('actress')}
            className={`px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'actress'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-secondary/10 text-muted-foreground hover:bg-secondary/20 hover:text-foreground'
            }`}
          >
            Actresses ({initialTalents.filter(t => t.category === 'actress' || t.category === 'both').length})
          </button>
        </div>

        {/* Search input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
        </div>
      </div>

      {/* Talent Grid */}
      {filteredTalents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredTalents.map((talent) => (
            <TalentCard key={talent.id} talent={talent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card border border-border rounded-2xl">
          <p className="text-lg font-heading font-bold mb-2">No Talents Found</p>
          <p className="text-muted-foreground text-sm">
            Try adjusting your search criteria or reset filter.
          </p>
        </div>
      )}
    </div>
  );
}
