import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <Link 
        href="/" 
        className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <div className="space-y-4 mb-12">
        <span className="text-primary font-semibold tracking-widest uppercase text-xs">
          Legal & Privacy
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-bold">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Last revised: October 2026 | Serina Entertainment Co., Ltd.
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-muted-foreground space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">1. Commitment to Privacy</h2>
          <p>
            Serina Entertainment Co., Ltd. (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the Agency&rdquo;) is dedicated to protecting the privacy and personal data of our talents, prospective auditionees, corporate partners, and site visitors in accordance with Japan&apos;s Act on the Protection of Personal Information (APPI) and international standards.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">2. Collection of Information</h2>
          <p>
            We collect information provided directly through our Booking and Talent Scouting portals, including full name, corporate affiliation, contact numbers, email addresses, and physical measurement specifications for casting verification.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">3. Use of Personal Data</h2>
          <p>
            Information collected is strictly utilized for:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>Processing commercial casting inquiries and contract administration.</li>
            <li>Evaluating audition candidacies for representation agreements.</li>
            <li>Fulfilling legal and intellectual property clearance obligations.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">4. Protection of Talent Likeness and Portfolios</h2>
          <p>
            All photographic, cinematic, and comp card assets displayed on this domain are exclusive proprietary materials protected by international copyright laws. Unauthorized reproduction, automated scraping, or commercial dissemination is strictly prohibited without prior written consent from Serina Entertainment.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">5. Privacy Officer Contact</h2>
          <p>
            For inquiries regarding personal data records or rights requests, contact our Compliance & Legal Department at <span className="font-mono text-primary">legal@serina-ent.jp</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
