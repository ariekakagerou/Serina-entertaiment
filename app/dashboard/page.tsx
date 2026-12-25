import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, CheckCircle2, ArrowUpRight, Users } from 'lucide-react';
import { api } from '@/services/api';
import { AGENCY_STATS } from '@/constants';
import { Button } from '@/components/ui/button';

export default async function DashboardPage() {
  const [talents, works] = await Promise.all([api.talents.getAll(), api.works.getAll()]);

  return (
    <div className="container mx-auto px-4 py-10 sm:py-14 max-w-7xl space-y-8 sm:space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6 sm:pb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-champagne block mb-2">
            Serina Executive Console · Preview
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold">Roster &amp; Dispatch Overview</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Real-time representation status, physical comp card verification, and active campaigns.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/booking">
            <Button className="rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-widest cursor-pointer">
              New Booking Dispatch
            </Button>
          </Link>
          <Link href="/talents">
            <Button variant="outline" className="rounded-full text-xs uppercase tracking-widest cursor-pointer">
              Public Roster
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {AGENCY_STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-4 sm:p-6 space-y-1"
          >
            <p className="text-[10px] font-mono uppercase tracking-widest text-champagne truncate">
              {stat.detail}
            </p>
            <p className="font-heading text-2xl sm:text-3xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Roster Status Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" /> Active Talent Matrix
          </h2>
          <span className="text-xs font-mono text-muted-foreground">
            {talents.length} Exclusive Talents
          </span>
        </div>

        <div className="divide-y divide-border">
          {talents.map((talent) => (
            <div
              key={talent.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-secondary/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-secondary shrink-0">
                  <Image
                    src={talent.mainImage}
                    alt={talent.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading font-bold text-lg">{talent.name}</p>
                    {talent.jpName && (
                      <span className="font-jp text-xs text-muted-foreground">
                        {talent.jpName}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-muted-foreground">
                    {talent.category.toUpperCase()} · {talent.stats.height} ·{' '}
                    {talent.location || 'Tokyo'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {talent.availability || 'Available'}
                </span>
                <Link
                  href={`/talents/${talent.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  3D Comp Card <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Campaigns Summary */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-champagne" /> Recent Production Schedule
          </h2>
          <Link href="/works" className="text-xs text-primary hover:underline">
            Open 3D Exhibition →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {works.slice(0, 3).map((w) => (
            <div key={w.id} className="rounded-2xl border border-border bg-background/60 p-4 space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-widest text-champagne">
                {w.client} · {w.year}
              </p>
              <p className="font-heading font-bold text-base">{w.title}</p>
              <p className="text-xs text-muted-foreground">Lead: {w.talentName}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
