'use client';

import React, { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  Clapperboard,
  Globe,
  Handshake,
  Mail,
  Megaphone,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ShowcaseHero from '@/components/shared/ShowcaseHero';
import ShowcaseFeatureGrid from '@/components/shared/ShowcaseFeatureGrid';
import { Talent } from '@/types';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

const COMMITMENT_ITEMS = [
  {
    icon: Zap,
    title: 'Rapid Response SLA',
    description:
      'Official response & talent availability confirmation within 24 business hours.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Management',
    description:
      'Dedicated on-set staff supervision and transparent global rights clearance.',
  },
  {
    icon: Globe,
    title: 'Trusted Partnership',
    description:
      'A reliable Tokyo, Paris, and Milan partner for your production needs.',
  },
];

const CASTING_FORMATS = [
  {
    icon: Megaphone,
    title: 'Commercial & OOH',
    tag: 'TVC · Digital · Shibuya',
    description:
      'Iconic campaign faces for national commercials, Ginza flagship displays, and global digital launches.',
  },
  {
    icon: Sparkles,
    title: 'Fashion Editorial & Runway',
    tag: 'Tokyo · Paris · Milan',
    description:
      'Runway walkers and couture specialists tailored for Fashion Week showcases and luxury magazine covers.',
  },
  {
    icon: Clapperboard,
    title: 'Feature Cinema & Drama',
    tag: 'Film · Series · Theatre',
    description:
      'Award-recognized dramatic actresses available for feature films, streaming originals, and festival tours.',
  },
  {
    icon: Award,
    title: 'Brand Ambassadorship',
    tag: 'Annual · Press · Gala',
    description:
      'Long-term skincare, fine jewelry, and luxury lifestyle muses with full PR and media appearance support.',
  },
];

const CASTING_HIGHLIGHTS = [
  { value: '24h', label: 'Rate Card & Availability SLA' },
  { value: '3D', label: 'Verified Interactive Comp Cards' },
  { value: 'Global', label: 'Japan, APAC & EU Buyouts' },
];

export default function CastingShowcaseClient({
  talents,
}: {
  talents: Talent[];
}) {
  const searchParams = useSearchParams();
  const singleTalent = searchParams.get('talent') || '';
  const multiTalentsParam = searchParams.get('talents') || '';
  const { shortlist } = useTalentStore();
  const mounted = useIsMounted();

  const highlightedNames = useMemo(() => {
    const names = new Set<string>();
    if (singleTalent) names.add(singleTalent);
    if (multiTalentsParam) {
      multiTalentsParam
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((n) => names.add(n));
    }
    if (names.size === 0 && mounted && shortlist.length > 0) {
      shortlist.forEach((t) => names.add(t.name));
    }
    return Array.from(names);
  }, [singleTalent, multiTalentsParam, mounted, shortlist]);

  const mailtoSubject =
    highlightedNames.length > 0
      ? `Casting Inquiry - ${highlightedNames.join(', ')}`
      : 'Casting & Brand Partnership Inquiry';

  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* Editorial Hero Banner */}
      <ShowcaseHero
        eyebrow="Professional Talent Dispatch & Casting"
        jpLabel="キャスティング・出演依頼"
        titlePrefix="Booking &"
        titleHighlight="Casting Showcase"
        description="Partner with Japan's elite actresses and high-fashion models. Discover bespoke casting capabilities, 24-hour availability holds, and seamless global rights clearance."
        ctaLabel="Explore Casting Options"
        ctaIcon={<Sparkles className="w-4 h-4" />}
        targetId="casting-showcase"
        backgroundImage="/serina_casting_hero.jpg"
        backgroundAlt="Serina Entertainment Professional Talent Dispatch & Casting"
      />

      {/* Overlapping Two-Column Showcase Layout */}
      <section className="container relative z-20 mx-auto px-4 sm:px-6 max-w-6xl -mt-14 sm:-mt-20 md:-mt-24 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Left Column: Agency Guarantees & Direct Desk */}
          <div className="lg:col-span-5 space-y-6">
            {/* Card 1: The Serina Commitment */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-5 sm:p-8 shadow-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-6 flex gap-2 rotate-[34deg] opacity-55"
              >
                <span className="w-24 h-2 bg-primary/20" />
                <span className="w-20 h-1 bg-champagne/25 mt-0.5" />
              </div>

              <div className="relative z-10 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                    <Handshake className="w-5 h-5" />
                  </div>
                  <h2 className="font-heading text-2xl sm:text-[26px] font-bold leading-tight">
                    The Serina Commitment
                  </h2>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  We manage all bookings through structured, corporate-grade agreements guaranteeing talent punctuality, professional decorum, and strict adherence to brand guidelines.
                </p>

                <div className="border-t border-border/80 pt-6 space-y-5">
                  {COMMITMENT_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <h3 className="font-semibold text-sm text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Card 2: Direct Booking Desk */}
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-sm space-y-4">
              <h3 className="font-heading text-lg font-bold">
                Direct Booking Desk
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                For urgent same-week casting requests, bespoke self-tapes, or executive brand partnerships, connect directly with our Tokyo headquarters.
              </p>
              <div className="text-sm space-y-2.5 pt-2 border-t border-border/70">
                <p className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-4 h-4 text-champagne shrink-0" />
                  <a
                    href={`mailto:booking@serina-ent.jp?subject=${encodeURIComponent(
                      mailtoSubject
                    )}`}
                    className="font-mono text-foreground text-xs sm:text-sm hover:text-primary transition-colors"
                  >
                    booking@serina-ent.jp
                  </a>
                </p>
                <p className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="w-4 h-4 text-champagne shrink-0" />
                  <span className="font-mono text-foreground text-xs sm:text-sm">
                    +81 3-5555-0199 (Tokyo)
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Promotional Casting & Roster Showcase */}
          <div id="casting-showcase" className="lg:col-span-7 scroll-mt-24">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-5 sm:p-9 shadow-2xl space-y-6 sm:space-y-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
              />

              {/* Optional Shortlist Highlight Banner when arriving from Roster/Shortlist */}
              {highlightedNames.length > 0 && (
                <div className="relative z-10 rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    Casting Spotlight Selected:{' '}
                    <strong className="text-primary">
                      {highlightedNames.join(', ')}
                    </strong>
                  </span>
                  <a
                    href={`mailto:booking@serina-ent.jp?subject=${encodeURIComponent(
                      mailtoSubject
                    )}`}
                    className="font-semibold text-primary hover:underline"
                  >
                    Request Rate Card →
                  </a>
                </div>
              )}

              {/* Showcase Header */}
              <div className="relative z-10 space-y-3 border-b border-border/80 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/12 border border-primary/25 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                    2026–2027 Commercial &amp; Cinema Dispatch
                  </span>
                  <span className="font-jp text-xs tracking-[0.2em] text-champagne">
                    企業・制作様向け案内
                  </span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-bold leading-tight">
                  Precision Casting for Iconic Brands &amp; Productions
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Whether staging a Tokyo Fashion Week runway, casting a bilingual commercial muse, or locking a dramatic lead for cinema, Serina Entertainment delivers curated shortlists, self-tapes, and transparent buyout licensing in record time.
                </p>
              </div>

              {/* Featured Exclusive Roster Strip */}
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Exclusive Roster Highlights
                  </span>
                  <Link
                    href="/talents"
                    className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Full Directory <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                  {talents.slice(0, 6).map((talent) => {
                    const isHighlighted = highlightedNames.includes(talent.name);
                    return (
                      <Link
                        key={talent.id}
                        href={`/talents/${talent.id}`}
                        className={`group flex items-center gap-3 rounded-xl border p-2.5 transition-all ${
                          isHighlighted
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-background/80 hover:border-primary/50'
                        }`}
                      >
                        <div className="relative w-11 h-14 rounded-lg overflow-hidden shrink-0 bg-secondary">
                          <Image
                            src={talent.mainImage}
                            alt={talent.name}
                            fill
                            sizes="44px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-heading text-xs sm:text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
                            {talent.name}
                          </p>
                          <p className="text-[10px] font-mono uppercase tracking-wider text-champagne truncate">
                            {talent.category === 'both'
                              ? 'Model · Actress'
                              : talent.category}
                          </p>
                          <p className="text-[10px] text-muted-foreground truncate">
                            {talent.stats.height} · {talent.location || 'Tokyo'}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* 4 Signature Casting Formats */}
              <div className="relative z-10 border-t border-border/80 pt-6">
                <ShowcaseFeatureGrid
                  label="Campaign & Production Capabilities"
                  items={CASTING_FORMATS.map((format) => {
                    const Icon = format.icon;
                    return {
                      icon: <Icon className="w-4 h-4" />,
                      title: format.title,
                      badge: format.tag,
                      description: format.description,
                    };
                  })}
                />
              </div>

              {/* Agency Casting Metrics Strip */}
              <div className="relative z-10 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-secondary/35 py-3 sm:py-3.5 text-center">
                {CASTING_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="px-1.5 sm:px-2">
                    <p className="font-heading text-lg sm:text-2xl font-bold text-primary">
                      {item.value}
                    </p>
                    <p className="text-[9px] sm:text-[11px] text-muted-foreground leading-tight mt-0.5">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Promotional CTAs */}
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 pt-1">
                <Link href="/talents" className="flex-1">
                  <Button className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center gap-2">
                    <span>Explore Talent Directory</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/contact" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full h-12 rounded-full border-border hover:border-primary text-xs sm:text-sm uppercase tracking-wider font-semibold cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contact Casting Desk</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
