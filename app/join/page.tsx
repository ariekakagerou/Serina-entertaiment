import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clapperboard,
  Gem,
  Globe,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ShowcaseHero from '@/components/shared/ShowcaseHero';
import ShowcaseFeatureGrid from '@/components/shared/ShowcaseFeatureGrid';

const REPRESENTATION_PILLARS = [
  {
    icon: Globe,
    title: 'International Placement',
    description: 'Global opportunities in Tokyo, Paris, and Milan.',
  },
  {
    icon: Gem,
    title: 'Personalized Management',
    description: 'Dedicated support and roadmaps for your career.',
  },
  {
    icon: Clapperboard,
    title: 'High-Value Bookings',
    description: 'Work with top-tier luxury brands & productions.',
  },
];

const SCOUTING_DIVISIONS = [
  {
    icon: Sparkles,
    title: 'High-Fashion & Runway',
    badge: 'Tokyo · Paris · Milan',
    description:
      'Editorial models ready for luxury couture runways, magazine spreads, and international showroom representation.',
  },
  {
    icon: Camera,
    title: 'Beauty & Luxury Commercial',
    badge: 'Print · TVC · OOH',
    description:
      'Expressive campaign faces for flagship skincare houses, fine jewelry, and Shibuya/Ginza billboard debuts.',
  },
  {
    icon: Clapperboard,
    title: 'Cinema & Dramatic Acting',
    badge: 'Film · Streaming · Stage',
    description:
      'Poised dramatic talent for feature motion pictures, prime-time television series, and prestigious film festivals.',
  },
  {
    icon: Star,
    title: 'New Face Development',
    badge: 'Ages 16–28 · All Levels',
    description:
      'Zero prior agency experience required. Selected newcomers receive complete runway, slating, and media coaching.',
  },
];

const SELECTION_STEPS = [
  {
    step: '01',
    title: 'Portfolio Screening',
    detail: 'Share natural-light photos and a brief profile—reviewed weekly by our Tokyo scouts.',
  },
  {
    step: '02',
    title: 'Ginza Private Audition',
    detail: 'Shortlisted finalists are invited for studio polaroids, camera slating & career consultation.',
  },
  {
    step: '03',
    title: 'Roster Signing & Debut',
    detail: 'Receive custom 3D Comp Card production, bespoke coaching, and global client introductions.',
  },
];

const PHOTO_GUIDELINES = [
  'Natural daylight photography with minimal or no makeup.',
  'Include at least 1 clear close-up portrait and 1 full-body profile.',
  'Simple fitted silhouette (tank top & fitted denim or leggings).',
  'No beauty filters, heavy retouching, or sunglasses.',
];

export default function JoinPage() {
  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* Editorial Hero Banner */}
      <ShowcaseHero
        eyebrow="Official Scouting & Auditions"
        jpLabel="新人オーディション · 東京"
        titlePrefix="Join the"
        titleHighlight="Serina Roster"
        description="Step onto Tokyo, Paris, and Milan stages. We are continuously scouting exceptional new faces and experienced female models and actresses ready for global campaigns and cinema."
        ctaLabel="Explore Audition Call"
        targetId="audition-showcase"
        backgroundImage="/serina_audition_hero.jpg"
        backgroundAlt="Serina Entertainment Official Scouting & Auditions"
      />

      {/* Overlapping Two-Column Showcase Layout */}
      <section className="container relative z-20 mx-auto px-4 sm:px-6 max-w-6xl -mt-14 sm:-mt-20 md:-mt-24 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Left Column: Agency Advantage & Eligibility Standards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Card 1: Why Represented by Serina */}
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
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h2 className="font-heading text-2xl sm:text-[26px] font-bold leading-tight">
                    Why Represented by Serina?
                  </h2>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Unlike mass-roster talent mills, Serina accepts a strictly limited number of talents to ensure dedicated manager focus, personalized career roadmaps, and high-value bookings.
                </p>

                <div className="border-t border-border/80 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {REPRESENTATION_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div key={pillar.title} className="space-y-2">
                        <div className="w-9 h-9 rounded-full bg-primary/12 border border-primary/25 text-primary flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-semibold text-xs sm:text-[13px] leading-snug text-foreground">
                          {pillar.title}
                        </h3>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Card 2: Preparation & Legal Protection */}
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <Camera className="w-5 h-5 text-primary shrink-0" />
                <h3 className="font-heading text-lg font-bold">
                  Audition Preparation Standards
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Before attending an audition or sending your scouting portfolio, keep these studio standards in mind:
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {PHOTO_GUIDELINES.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                        idx === PHOTO_GUIDELINES.length - 1
                          ? 'bg-primary'
                          : 'bg-champagne'
                      }`}
                    />
                    <span
                      className={
                        idx === PHOTO_GUIDELINES.length - 1
                          ? 'font-semibold text-foreground'
                          : ''
                      }
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border/70 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-champagne mt-0.5 shrink-0" />
                <div className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground block mb-0.5">
                    Zero Upfront Fees &amp; Welfare Protection
                  </span>
                  All coaching, comp cards, and contract terms operate transparently with full NDA and on-set chaperone safeguards.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Promotional Audition Campaign Showcase */}
          <div id="audition-showcase" className="lg:col-span-7 scroll-mt-24">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-5 sm:p-9 shadow-2xl space-y-6 sm:space-y-7">
              {/* Ambient Luxury Spotlight Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
              />

              {/* Campaign Header */}
              <div className="relative z-10 space-y-3 border-b border-border/80 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/12 border border-primary/25 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    2026–2027 Open Audition Call
                  </span>
                  <span className="font-jp text-xs tracking-[0.2em] text-champagne">
                    専属モデル・女優募集
                  </span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-bold leading-tight">
                  Your Debut on Global Runways &amp; Silver Screens
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every iconic career starts with a single moment of discovery. Join Serina Entertainment&apos;s boutique roster for direct access to luxury fashion houses, international film directors, and dedicated Tokyo management.
                </p>
              </div>

              {/* Divisions Actively Scouting */}
              <ShowcaseFeatureGrid
                label="Divisions Actively Scouting"
                trailingLabel="Tokyo · Paris · Milan"
                items={SCOUTING_DIVISIONS.map((division) => {
                  const Icon = division.icon;
                  return {
                    icon: <Icon className="w-4 h-4" />,
                    title: division.title,
                    badge: division.badge,
                    description: division.description,
                  };
                })}
              />

              {/* 3-Step Journey */}
              <div className="relative z-10 border-t border-border/80 pt-6 space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground block">
                  How the Audition Journey Works
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {SELECTION_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl border border-border/80 bg-secondary/35 p-4 space-y-1.5"
                    >
                      <span className="font-mono text-xs font-bold text-primary">
                        STEP {item.step}
                      </span>
                      <h4 className="font-semibold text-sm text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perks Banner + Promotional CTAs */}
              <div className="relative z-10 border-t border-border/80 pt-6 space-y-5">
                <div className="rounded-xl border border-champagne/35 bg-champagne/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
                    Full Coaching, Studio Polaroids &amp; 3D Comp Card Provided
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> Ginza HQ, Tokyo
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="flex-1">
                    <Button className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span>Contact Scouting Desk</span>
                    </Button>
                  </Link>
                  <Link href="/talents" className="flex-1">
                    <Button
                      variant="outline"
                      className="w-full h-12 rounded-full border-border hover:border-primary text-xs sm:text-sm uppercase tracking-wider font-semibold cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Meet Current Roster</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>

                <p className="text-center text-xs text-muted-foreground">
                  Direct Scouting Desk:{' '}
                  <span className="font-mono text-foreground">
                    auditions@serina-ent.jp
                  </span>{' '}
                  · Candidates under 18 require guardian consent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
