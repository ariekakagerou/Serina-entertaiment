'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, ArrowRight, Film, Camera, Sparkle, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WorkItem {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  talentName: string;
  talentId: string;
  description: string;
}

const WORKS_DATA: WorkItem[] = [
  {
    id: 'w1',
    title: 'The Radiance Season Campaign',
    client: 'Shiseido Ginza',
    category: 'Commercial',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop',
    talentName: 'Aoi Tanaka',
    talentId: '1',
    description: 'National multi-channel campaign covering billboards across Shibuya, Ginza flagship store displays, and digital commercial spots.'
  },
  {
    id: 'w2',
    title: 'Midnight in Roppongi (Feature Film)',
    client: 'Toho Pictures & Shochiku',
    category: 'Film & Drama',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop',
    talentName: 'Mina Sato',
    talentId: '2',
    description: 'Lead protagonist role in the critically acclaimed mystery drama, premiering at Tokyo International Film Festival.'
  },
  {
    id: 'w3',
    title: 'Autumn / Winter Editorial Story',
    client: 'Vogue Japan',
    category: 'Editorial',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    talentName: 'Yuki Koyama',
    talentId: '3',
    description: 'Twelve-page high fashion editorial spread shot on location in Hakone, celebrating modern architectural couture.'
  },
  {
    id: 'w4',
    title: 'Tokyo Fashion Week Headline Runway',
    client: 'Rakuten Fashion Week Tokyo',
    category: 'Runway',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    talentName: 'Kaori Hayashi',
    talentId: '5',
    description: 'Opened and closed three showcase runway presentations for leading contemporary Japanese designers.'
  },
  {
    id: 'w5',
    title: 'Acoustic Soul - Global Audio Campaign',
    client: 'Sony Audio Japan',
    category: 'Commercial',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2069&auto=format&fit=crop',
    talentName: 'Rina Suzuki',
    talentId: '4',
    description: 'Global promotional video and key visual campaign for flagship noise-cancelling lifestyle headphones.'
  },
  {
    id: 'w6',
    title: 'Minimalist Glow Beauty Cover',
    client: "Harper's BAZAAR",
    category: 'Editorial',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop',
    talentName: 'Shiori Takahashi',
    talentId: '6',
    description: 'Special edition cover story and interior visual spread highlighting clean skincare aesthetics.'
  }
];

const CATEGORIES = ['All', 'Commercial', 'Editorial', 'Runway', 'Film & Drama'];

export default function WorksPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredWorks = activeCategory === 'All'
    ? WORKS_DATA
    : WORKS_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      {/* Header */}
      <div className="text-center mb-16 animate-in fade-in duration-700">
        <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 inline-flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Agency Selected Works & Campaigns
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tight">
          Client Works & Highlights
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
          A curated exhibition of commercial campaigns, fashion editorials, cinematic releases, and runway appearances featuring Serina Entertainment talents.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-14">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-md'
                : 'bg-secondary/10 text-muted-foreground hover:bg-secondary/20 hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {filteredWorks.map((work) => (
          <div
            key={work.id}
            className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all hover:shadow-xl flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
              <Image
                src={work.image}
                alt={work.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-primary border border-border">
                {work.category}
              </div>
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-mono text-muted-foreground border border-border">
                {work.year}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase font-mono tracking-widest text-primary mb-1">
                  {work.client}
                </p>
                <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {work.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed mb-4">
                  {work.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted-foreground block">Featuring Talent:</span>
                  <Link
                    href={`/talents/${work.talentId}`}
                    className="text-sm font-semibold hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {work.talentName} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <Link href={`/booking?talent=${encodeURIComponent(work.talentName)}`}>
                  <Button size="sm" variant="outline" className="text-xs border-primary text-primary hover:bg-primary hover:text-white">
                    Book Talent
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Brand Partner CTA Banner */}
      <div className="bg-secondary/15 border border-border rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">
          Planning an Upcoming Brand Campaign or Film Production?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-base">
          Our casting directors work closely with advertising agencies and production houses to match the ideal persona to your creative storyboard.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link href="/booking">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
              Initiate Casting Request
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="px-8">
              Contact Creative Directors
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
