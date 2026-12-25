'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'General Partnership Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketRef, setTicketRef] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setTicketRef(`SERINA-MSG-${Math.floor(100000 + Math.random() * 900000)}`);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="container mx-auto px-4 py-10 sm:py-16 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-10 sm:mb-16 animate-in fade-in duration-700">
        <span className="text-champagne font-semibold tracking-[0.25em] uppercase text-[11px] sm:text-xs mb-3 block">
          Global Headquarters &amp; Liaison
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-3 sm:mb-4 tracking-tight">
          Connect with Serina
        </h1>
        <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto font-light">
          Whether you are exploring brand alignments, media interviews, or bespoke creative campaigns, our management team is at your disposal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start mb-14 sm:mb-20">
        {/* Contact Information & Offices */}
        <div className="lg:col-span-5 space-y-6 sm:space-y-8">
          <div className="bg-card border border-border p-5 sm:p-8 rounded-2xl shadow-sm space-y-5 sm:space-y-6">
            <h3 className="font-heading text-2xl font-bold">Tokyo Headquarters</h3>
            
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-full bg-primary/10 text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Address</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Serina Tower Ginza, 5-7-10 Ginza, Chuo-ku,<br />
                    Tokyo 104-0061, Japan
                  </p>
                  <p className="text-xs text-primary mt-1 font-medium">3 mins from Ginza Station (Exit A3)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-full bg-primary/10 text-primary shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Business Hours</h4>
                  <p className="text-muted-foreground">Monday – Friday: 10:00 – 19:00 JST</p>
                  <p className="text-xs text-muted-foreground">Emergency talent dispatch on call 24/7</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-full bg-primary/10 text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Telephone</h4>
                  <p className="text-muted-foreground font-mono">+81 3-5555-0100 (Switchboard)</p>
                  <p className="text-muted-foreground font-mono">+81 3-5555-0199 (Booking Urgent)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Department Directory */}
          <div className="bg-secondary/15 border border-border p-5 sm:p-8 rounded-2xl space-y-4">
            <h4 className="font-heading text-xl font-bold">Department Desks</h4>
            <div className="space-y-3 text-sm divide-y divide-border/50">
              <div className="pt-2">
                <p className="font-medium text-foreground">Talent Booking & Commercials</p>
                <p className="text-xs text-primary font-mono">booking@serina-ent.jp</p>
              </div>
              <div className="pt-2">
                <p className="font-medium text-foreground">Press, Editorial & Media PR</p>
                <p className="text-xs text-primary font-mono">press@serina-ent.jp</p>
              </div>
              <div className="pt-2">
                <p className="font-medium text-foreground">Scouting & Talent Auditions</p>
                <p className="text-xs text-primary font-mono">auditions@serina-ent.jp</p>
              </div>
              <div className="pt-2">
                <p className="font-medium text-foreground">Legal & Contract Management</p>
                <p className="text-xs text-primary font-mono">legal@serina-ent.jp</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-card border border-border rounded-2xl p-5 sm:p-8 md:p-10 shadow-lg">
            {isSuccess ? (
              <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-heading font-bold">Message Transmitted</h3>
                <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                  Thank you for contacting Serina Entertainment. Your message has been routed to our corporate relations office.
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  Ticket Reference: {ticketRef}
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      subject: 'General Partnership Inquiry',
                      message: '',
                    });
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-1">Send a Message</h3>
                  <p className="text-xs text-muted-foreground">
                    For direct talent booking requests, we recommend utilizing our dedicated{' '}
                    <Link href="/booking" className="text-primary underline font-medium">
                      Booking Portal
                    </Link>.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="your.email@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Organization / Agency
                    </label>
                    <input
                      type="text"
                      placeholder="Brand or publication name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    >
                      <option value="General Partnership Inquiry">General Partnership Inquiry</option>
                      <option value="Press & Media Interview">Press & Media Interview</option>
                      <option value="Sponsorship & Brand Collaboration">Sponsorship & Brand Collaboration</option>
                      <option value="Talent Scouting & Representation">Talent Scouting & Representation</option>
                      <option value="Legal & IP Clearance">Legal & IP Clearance</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can Serina Entertainment assist you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-medium text-base rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Message</span>
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── Maps & Location Block ── */}
      <div className="mb-20 space-y-6">
        {/* Section Label */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-primary font-semibold tracking-widest uppercase text-xs mb-1 block">
              Find Us in Person
            </span>
            <h2 className="font-heading text-3xl font-bold">Tokyo HQ Location</h2>
          </div>
          <a
            href="https://maps.google.com/?q=Ginza,+Chuo-ku,+Tokyo,+Japan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open in Google Maps
          </a>
        </div>

        {/* Map embed */}
        <div className="relative w-full h-[280px] sm:h-[380px] md:h-[420px] rounded-2xl overflow-hidden border border-border shadow-lg">
          {/* Decorative accent border */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent z-10" />

          <iframe
            title="Serina Entertainment Tokyo HQ — Ginza, Chuo-ku"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.623948497296!2d139.76329031525882!3d35.671612680196966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188be7cc3c9fb3%3A0x97e0f013d7aaa82f!2sGinza%2C%20Chuo%20City%2C%20Tokyo%2C%20Japan!5e0!3m2!1sen!2sid!4v1698000000000!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(15%) contrast(1.05)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Address cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
            <div className="p-2.5 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Address</p>
              <p className="text-sm font-medium leading-snug">
                Serina Tower Ginza<br />
                5-7-10 Ginza, Chuo-ku<br />
                Tokyo 104-0061, Japan
              </p>
              <p className="text-[11px] text-primary mt-1.5 font-medium">
                3 min walk from Ginza Stn. (Exit A3)
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
            <div className="p-2.5 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Business Hours</p>
              <p className="text-sm font-medium">Mon – Fri: 10:00 – 19:00 JST</p>
              <p className="text-[11px] text-muted-foreground mt-1">
                Sat: By appointment only<br />
                Emergency dispatch: 24/7
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
            <div className="p-2.5 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Nearest Access</p>
              <div className="space-y-1 text-sm">
                <p className="font-medium text-foreground">🚇 Tokyo Metro Ginza Line</p>
                <p className="text-muted-foreground text-xs">Ginza Station — Exit A3 (3 min)</p>
                <p className="font-medium text-foreground mt-1.5">🚇 JR Yamanote Line</p>
                <p className="text-muted-foreground text-xs">Yurakucho Station (7 min walk)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Inquiries */}
      <div className="border-t border-border pt-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold mb-3">Frequently Inquired</h2>
          <p className="text-muted-foreground text-sm">Quick answers for corporate brand managers and producers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-card border border-border rounded-xl">
            <h4 className="font-heading font-bold text-lg mb-2">Can we book talent for overseas shoots?</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Yes. All our exclusive talents possess active international travel documentation and can be dispatched for campaigns in Paris, Milan, New York, or anywhere worldwide.
            </p>
          </div>

          <div className="p-6 bg-card border border-border rounded-xl">
            <h4 className="font-heading font-bold text-lg mb-2">How are exclusivity and buyouts calculated?</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Standard commercial buyouts are calculated based on duration (6 or 12 months), media channels (Broadcast TV, Web, OOH/Billboards), and competitive category locks.
            </p>
          </div>

          <div className="p-6 bg-card border border-border rounded-xl">
            <h4 className="font-heading font-bold text-lg mb-2">Are casting tapes or self-tapes available?</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Yes. Upon receiving a qualified production brief via our booking desk, our directors can provide customized video self-tapes, slate recordings, and comp cards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
