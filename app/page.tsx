import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import TalentGrid from "@/components/talents/TalentGrid";
import StatsSection from "@/components/shared/StatsSection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import FloatingActionBubble from "@/components/shared/FloatingActionBubble";
import { api } from "@/services/api";
import { CLIENT_PARTNERS } from "@/constants";
import { Button } from "@/components/ui/button";
import { formatDotDate } from "@/lib/utils";

export default async function Home() {
  const [talents, works, news, testimonials] = await Promise.all([
    api.talents.getAll(),
    api.works.getAll(),
    api.news.getAll(),
    api.testimonials.getAll(),
  ]);

  const featuredTalents = talents.filter((t) => t.isFeatured);
  const highlightedWorks = works.slice(0, 3);
  const latestNews = news.slice(0, 4);

  return (
    <>
      <div className="flex flex-col gap-14 sm:gap-20 pb-16 sm:pb-20">
        <Hero featuredTalents={featuredTalents} />

        {/* Client Partners Marquee */}
        <section className="border-y border-border bg-card/40 py-4 sm:py-5 overflow-hidden -mt-14 sm:-mt-20">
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

        {/* Works Showcase (Editorial Category-Badge Card Grid) */}
        <section className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 mb-8 sm:mb-10 border-b border-border">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne block mb-2">
                Selected Productions · 実績アーカイブ
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold uppercase tracking-[0.14em]">
                Works
              </h2>
            </div>
            <Link href="/works" className="shrink-0 w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full sm:w-auto rounded-none border-foreground/30 hover:border-primary text-xs uppercase tracking-[0.2em] px-6 cursor-pointer"
              >
                Enter 3D Works Exhibition <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {highlightedWorks.map((work) => (
              <Link
                key={work.id}
                href="/works"
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-card border border-border/70">
                  <div className="relative w-full h-full overflow-hidden bg-secondary">
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute -bottom-3 right-0 z-10 inline-block bg-foreground text-background px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] shadow-sm">
                    {work.category}
                  </span>
                </div>

                <div className="pt-6 space-y-1.5">
                  <p className="text-xs font-mono font-bold tracking-wider text-foreground">
                    {work.year} · <span className="text-primary">{work.client}</span>
                  </p>
                  <h3 className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-relaxed">
                    {work.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
                    <span>Featuring {work.talentName}</span>
                    <svg
                      viewBox="0 0 36 10"
                      aria-hidden="true"
                      className="w-9 h-2.5 text-foreground/70 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                      fill="none"
                    >
                      <path
                        d="M0 5H34M29 1L34 5L29 9"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Talent Roster */}
        <section className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 mb-6 sm:mb-8 border-b border-border">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne block mb-2">
                Exclusive Representation · 専属タレント
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold uppercase tracking-[0.14em]">
                Talent
              </h2>
              <p className="text-muted-foreground max-w-xl mt-2.5 sm:mt-3 text-sm sm:text-base font-light">
                Curated models and dramatic actresses embodying poised sophistication for luxury campaigns and international cinema.
              </p>
            </div>
            <Link href="/talents" className="shrink-0 w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full sm:w-auto rounded-none border-foreground/30 hover:border-primary text-xs uppercase tracking-[0.2em] px-6 cursor-pointer"
              >
                View Full Roster <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Button>
            </Link>
          </div>

          <TalentGrid featuredOnly />
        </section>

        {/* Latest News Dispatches */}
        <section className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-foreground">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne block mb-2">
                Latest Dispatches · お知らせ
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold uppercase tracking-[0.14em]">
                News
              </h2>
            </div>
            <Link href="/news" className="shrink-0 w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full sm:w-auto rounded-none border-foreground/30 hover:border-primary text-xs uppercase tracking-[0.2em] px-6 cursor-pointer"
              >
                View All News <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Button>
            </Link>
          </div>

          <ul className="divide-y divide-border border-b border-border">
            {latestNews.map((article) => (
              <li key={article.id}>
                <Link
                  href={`/news/${article.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 py-5 sm:py-6 px-1 hover:bg-secondary/35 transition-colors"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <time
                      dateTime={article.date}
                      className="inline-block bg-foreground text-background px-4 py-1 text-xs font-mono tracking-wider w-fit min-w-[116px] text-center"
                    >
                      {formatDotDate(article.date)}
                    </time>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-champagne">
                      {article.categoryLabel}
                    </span>
                  </div>
                  <span className="flex-1 text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-relaxed">
                    {article.title}
                  </span>
                  <ArrowRight className="hidden sm:block w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Agency Stats & Industry Perspectives before Footer */}
        <StatsSection />

        <TestimonialsSection testimonials={testimonials} />
      </div>
      <FloatingActionBubble />
    </>
  );
}
