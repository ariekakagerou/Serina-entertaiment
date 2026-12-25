import { AGENCY_STATS } from '@/constants';

export default function StatsSection() {
  return (
    <section className="border-y border-border bg-card py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-border">
          {AGENCY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center md:text-left py-2 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-1.5 sm:mb-2">
                {stat.value}
              </p>
              <p className="text-foreground/90 text-xs uppercase tracking-[0.18em] font-semibold">
                {stat.label}
              </p>
              <p className="text-[11px] font-mono text-muted-foreground mt-1">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
