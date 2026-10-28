import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
          Legal & Governance
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-bold">
          Terms of Service & Representation
        </h1>
        <p className="text-sm text-muted-foreground">
          Last revised: October 2026 | Serina Entertainment Co., Ltd.
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-muted-foreground space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">1. Representation Scope</h2>
          <p>
            Serina Entertainment operates as the sole and exclusive worldwide management and dispatch agency for talents designated under our active roster, unless explicitly stated in multi-territory co-representation agreements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">2. Booking Confirmations & Cancellation</h2>
          <p>
            A booking request submitted through our website constitutes an invitation to negotiate. Formal engagement occurs only upon the countersigning of the Standard Agency Dispatch Agreement and receipt of deposit or purchase order.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">3. Intellectual Property and Likeness Rights</h2>
          <p>
            Any usage of talent image, voice, name, or likeness beyond agreed campaign limits (territory, duration, and media format) incurs standard industry buyout penalties and breach fees.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-foreground">4. Governing Law & Jurisdiction</h2>
          <p>
            These terms and all contractual relationships executed with Serina Entertainment are governed exclusively by the laws of Japan. Any disputes arising shall be subject to the exclusive primary jurisdiction of the Tokyo District Court.
          </p>
        </section>
      </div>
    </div>
  );
}
