'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  readTime: string;
  thumbnail: string;
  content: string;
}

const NEWS_DATA: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Mina Sato Wins Best New Actress at the 48th Japan Film Awards',
    slug: 'mina-sato-wins-japan-film-awards',
    date: 'OCT 12, 2026',
    category: 'Talent News',
    readTime: '3 min read',
    thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
    content: 'We are exceptionally thrilled to announce that Mina Sato has been honored with the Best New Actress trophy for her spellbinding performance in "Midnight in Roppongi". The entire Serina Entertainment team congratulates Mina on this milestone achievement.'
  },
  {
    id: 'n2',
    title: 'Aoi Tanaka Fronts Shiseido Ginza 2026 Global Autumn Campaign',
    slug: 'aoi-tanaka-shiseido-campaign',
    date: 'SEP 28, 2026',
    category: 'Campaign Debut',
    readTime: '2 min read',
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    content: 'Aoi Tanaka has officially been announced as the face of the new luxury skincare line by Shiseido. The campaign launches globally across print, digital, and prominent retail installations.'
  },
  {
    id: 'n3',
    title: 'Serina Entertainment Announces Annual Winter Talent Auditions',
    slug: 'winter-talent-auditions-2026',
    date: 'AUG 15, 2026',
    category: 'Auditions',
    readTime: '4 min read',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    content: 'Our scouting department is opening digital and in-person auditions for aspiring female models and dramatic actresses. Candidates from both Japan and internationally are invited to apply via our new portal.'
  },
  {
    id: 'n4',
    title: 'Strategic Partnership with European Fashion Management Announced',
    slug: 'european-partnership-expansion',
    date: 'JUL 04, 2026',
    category: 'Agency Announcement',
    readTime: '3 min read',
    thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    content: 'Serina Entertainment has formalized a bilateral agency exchange agreement with premier modeling agencies in Paris and Milan, opening direct opportunities for our roster in European Fashion Weeks.'
  }
];

const CATEGORIES = ['All', 'Talent News', 'Campaign Debut', 'Auditions', 'Agency Announcement'];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredNews = activeCategory === 'All'
    ? NEWS_DATA
    : NEWS_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16 animate-in fade-in duration-700">
        <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 inline-flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Official Press & Media Releases
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tight">
          News & Agency Journal
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
          Stay updated on casting breakthroughs, prestigious film awards, brand campaign debuts, and corporate developments at Serina Entertainment.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-14">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-md'
                : 'bg-secondary/10 text-muted-foreground hover:bg-secondary/20 hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {filteredNews.map((news) => (
          <article
            key={news.id}
            className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all hover:shadow-xl flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
              <Image
                src={news.thumbnail}
                alt={news.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-primary border border-border">
                {news.category}
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> {news.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-primary" /> {news.readTime}
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-4 leading-snug group-hover:text-primary transition-colors">
                  {news.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {news.content}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                  Press Statement
                </span>
                <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Full Story <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Press Inquiry Box */}
      <div className="bg-secondary/15 border border-border rounded-2xl p-8 text-center max-w-2xl mx-auto space-y-4">
        <h3 className="font-heading text-2xl font-bold">Media & Editorial Inquiries</h3>
        <p className="text-xs text-muted-foreground">
          Journalists, publications, and broadcast networks seeking high-resolution press stills or interview access may contact our PR office directly.
        </p>
        <div className="pt-2">
          <Link href="/contact">
            <Button variant="outline" className="text-sm">
              Contact Media Relations Desk
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
