import { api } from "@/services/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  Share2, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2,
  Calendar
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";

export default async function TalentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const talent = await api.talents.getById(id);

  if (!talent) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Back Button Breadcrumb */}
      <div className="mb-8 flex items-center justify-between">
        <Link 
          href="/talents" 
          className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Talents Directory
        </Link>
        <span className="text-xs uppercase font-mono tracking-widest text-muted-foreground">
          Serina Exclusive Representation
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Left Side - Main Portfolio Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-2xl bg-secondary">
            <Image
              src={talent.mainImage}
              alt={talent.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-primary border border-border">
              {talent.category}
            </div>
          </div>
        </div>

        {/* Right Side - Talent Stats & Agency Details */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="mb-6">
            <span className="text-primary font-semibold tracking-widest uppercase text-xs mb-2 block">
              Official Profile & Comp Card
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-1">
              {talent.name}
            </h1>
            {talent.jpName && (
              <p className="text-2xl text-muted-foreground font-serif italic mb-6">
                {talent.jpName}
              </p>
            )}
            <div className="w-20 h-1 bg-primary mb-6" />
            <p className="text-muted-foreground text-base leading-relaxed mb-6 font-light">
              {talent.biography}
            </p>
          </div>

          {/* Sedcard Measurements Table */}
          <div className="mb-8 bg-card p-6 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Physical Specifications (Comp Card)
              </span>
              <span className="text-xs text-primary font-mono">Agency Verified</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-6">
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Height</p>
                <p className="text-lg font-bold font-mono">{talent.stats.height}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Bust</p>
                <p className="text-lg font-bold font-mono">{talent.stats.bust}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Waist</p>
                <p className="text-lg font-bold font-mono">{talent.stats.waist}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Hips</p>
                <p className="text-lg font-bold font-mono">{talent.stats.hips}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Shoe Size</p>
                <p className="text-lg font-bold font-mono">{talent.stats.shoes}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Agency Status</p>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Available</p>
              </div>
            </div>
          </div>

          {/* Socials & Handles */}
          <div className="flex flex-wrap items-center gap-4 mb-8 text-sm">
            {talent.socials.instagram && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/15 text-muted-foreground text-xs font-mono">
                <InstagramIcon className="w-3.5 h-3.5 text-primary" /> {talent.socials.instagram}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              <ShieldCheck className="w-4 h-4 text-primary" /> Exclusive Rights Cleared
            </span>
          </div>

          {/* Direct Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href={`/booking?talent=${encodeURIComponent(talent.name)}`}
              className="flex-1"
            >
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white h-13 text-base">
                <Calendar className="w-4 h-4 mr-2" /> Booking Inquiry
              </Button>
            </Link>
            
            <Link 
              href="/contact" 
              className="sm:w-auto"
            >
              <Button size="lg" variant="outline" className="w-full h-13 text-base border-border">
                Request Media Kit
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Editorial & Portfolio Gallery */}
      {talent.gallery && talent.gallery.length > 0 && (
        <section className="border-t border-border pt-16 mb-20">
          <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-primary font-semibold tracking-widest uppercase text-xs mb-1 block">
                Visual Portfolio
              </span>
              <h2 className="text-3xl font-heading font-bold">
                Editorial & Campaign Tearsheets
              </h2>
            </div>
            <p className="text-xs text-muted-foreground font-mono">
              High-resolution casting selects
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {talent.gallery.map((imgUrl, index) => (
              <div 
                key={index}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-secondary border border-border shadow-sm hover:shadow-lg transition-all"
              >
                <Image
                  src={imgUrl}
                  alt={`${talent.name} portfolio look ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-semibold px-3 py-1 bg-black/60 rounded-full backdrop-blur-sm">
                    View High-Res
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Direct Casting Callout */}
      <div className="bg-secondary/15 border border-border rounded-2xl p-8 text-center max-w-3xl mx-auto space-y-4">
        <h3 className="font-heading text-2xl font-bold">Require Customized Casting Options?</h3>
        <p className="text-xs text-muted-foreground max-w-lg mx-auto">
          Our team can arrange closed auditions, slate video tests, and availability options tailored to your production dates and territory rights.
        </p>
        <Link href={`/booking?talent=${encodeURIComponent(talent.name)}`}>
          <Button className="bg-primary text-white text-xs mt-2">
            Schedule Casting Discussion
          </Button>
        </Link>
      </div>
    </div>
  );
}
