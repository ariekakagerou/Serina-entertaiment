import Hero from "@/components/home/Hero";
import TalentGrid from "@/components/talents/TalentGrid";
import CTASection from "@/components/shared/CTASection";
import StatsSection from "@/components/shared/StatsSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero />
      <section className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">Elite Talents</h2>
          <p className="text-muted-foreground max-w-2xl">
            Representing the finest models and actresses in the industry with a commitment to excellence.
          </p>
        </div>
        <TalentGrid featuredOnly />
      </section>
      
      <StatsSection />
      <CTASection />
    </div>
  );
}
