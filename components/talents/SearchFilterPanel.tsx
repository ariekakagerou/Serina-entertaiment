'use client';

import React from 'react';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';

export type CategoryFilter = 'all' | 'model' | 'actress';
export type HeightFilter = 'all' | 'tall' | 'petite';

interface SearchFilterPanelProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  heightFilter: HeightFilter;
  onHeightFilterChange: (height: HeightFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  counts: {
    all: number;
    model: number;
    actress: number;
  };
  onReset: () => void;
}

export default function SearchFilterPanel({
  activeCategory,
  onCategoryChange,
  heightFilter,
  onHeightFilterChange,
  searchQuery,
  onSearchChange,
  counts,
  onReset,
}: SearchFilterPanelProps) {
  const hasFilters =
    activeCategory !== 'all' || heightFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="bg-card/85 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-border shadow-sm space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            All Talents ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => onCategoryChange('model')}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'model'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            Models ({counts.model})
          </button>
          <button
            type="button"
            onClick={() => onCategoryChange('actress')}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'actress'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            Actresses ({counts.actress})
          </button>
        </div>

        {/* Right Controls: Height & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-champagne shrink-0 hidden sm:block" />
            <select
              aria-label="Filter by height range"
              value={heightFilter}
              onChange={(e) => onHeightFilterChange(e.target.value as HeightFilter)}
              className="px-3.5 py-2 text-xs rounded-full border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="all">All Heights</option>
              <option value="tall">Runway / 170cm+</option>
              <option value="petite">Under 170cm</option>
            </select>
          </div>

          <div className="relative w-full sm:w-auto sm:min-w-[230px]">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search name, JP name, skill..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-full border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
