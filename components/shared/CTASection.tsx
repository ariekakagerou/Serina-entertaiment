import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-primary py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
          Ready to Elevate Your Career?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          We are always looking for new faces to join the Serina family. If you have the passion and the drive, we want to hear from you.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/join">
            <Button size="lg" className="bg-white text-primary hover:bg-platinum">
              Apply to Join
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
