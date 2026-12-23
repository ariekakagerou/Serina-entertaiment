import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="container mx-auto px-4">
      <div className="bg-primary px-6 py-16 md:py-20 text-center border border-primary">
        <div className="max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.3em] text-platinum/85 font-semibold block mb-4">
            Representation &amp; Casting · ご案内
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-5 leading-tight">
            Ready to Elevate Your Next Campaign or Career?
          </h2>
          <p className="text-white/85 text-base md:text-lg mb-9 max-w-2xl mx-auto font-light">
            Whether commissioning commercial casting or auditioning to join the Serina family, our Ginza desk responds within 24 business hours.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-white text-charcoal hover:bg-platinum px-8 h-12 rounded-none font-semibold text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Book Talent <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/join">
              <Button
                size="lg"
                variant="outline"
                className="border-white/75 bg-transparent text-white hover:bg-white/10 hover:text-white px-8 h-12 rounded-none text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Apply to Join
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="ghost"
                className="text-white/90 hover:bg-white/10 hover:text-white px-6 h-12 rounded-none text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Contact HQ
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
