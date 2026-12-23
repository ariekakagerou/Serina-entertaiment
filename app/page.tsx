import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import ScoutingActionBanner from "@/components/home/ScoutingActionBanner";
import TalentGrid from "@/components/talents/TalentGrid";
import CTASection from "@/components/shared/CTASection";
import StatsSection from "@/components/shared/StatsSection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import { api } from "@/services/api";
import { CLIENT_PARTNERS } from "@/constants";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const [talents, works, testimonials] = await Promise.all([
    api.talents.getAll(),
    api.works.getAll(),
    api.testimonials.getAll(),
  ]);

  const featuredTalents = talents.filter((t) => t.isFeatured);
  const highlightedWorks = works.slice(0, 3);

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero featuredTalents={featuredTalents} />

      {/* Client Partners Marquee */}
      <section className="border-y border-border bg-card/40 py-5 overflow-hidden -mt-20">
        <div className="animate-marquee items-center gap-12 whitespace-nowrap">
          {[...CLIENT_PARTNERS, ...CLIENT_PARTNERS].map((brand, idx) => (
            <div key={idx} className="inline-flex items-center gap-12 px-4">
              <span className="font-serif text-xs sm:text-sm tracking-[0.35em] text-muted-foreground hover:text-foreground transition-colors">
                {brand}
              </span>
              <span className="w-1 h-1 rounded-full bg-border" />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Roster */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-8 border-b border-border">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne block mb-2">
              Exclusive Representation · 専属タレント
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold uppercase tracking-[0.14em]">
              Elite Talents
            </h2>
            <p className="text-muted-foreground max-w-xl mt-3 text-sm sm:text-base font-light">
              Curated models and dramatic actresses embodying poised sophistication for luxury campaigns and international cinema.
            </p>
          </div>
          <Link href="/talents" className="shrink-0">
            <Button variant="outline" className="rounded-none border-foreground/30 hover:border-primary text-xs uppercase tracking-[0.2em] px-6 cursor-pointer">
              View Full Roster <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Button>
          </Link>
        </div>

        <TalentGrid featuredOnly />
      </section>

      <ScoutingActionBanner />

      {/* Selected Campaigns Preview */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-8 border-b border-border">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne block mb-2">
              Selected Productions · 実績アーカイブ
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold uppercase tracking-[0.12em]">
              Recent Client Works
            </h2>
          </div>
          <Link href="/works" className="shrink-0">
            <Button variant="ghost" className="text-primary hover:text-primary text-xs uppercase tracking-[0.2em] cursor-pointer px-0">
              Enter 3D Works Exhibition <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlightedWorks.map((work) => (
            <Link
              key={work.id}
              href="/works"
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pt-4 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
                  <span className="text-primary">{work.client}</span>
                  <span>
                    {work.category} · {work.year}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold group-hover:text-primary transition-colors">
                  {work.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {work.description}
                </p>
                <p className="text-[11px] font-mono text-muted-foreground pt-1">
                  Featuring {work.talentName}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <StatsSection />

      <TestimonialsSection testimonials={testimonials} />

      <CTASection />
    </div>
  );
}
