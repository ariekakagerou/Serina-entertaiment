'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Briefcase,
  Calendar,
  DollarSign,
  Mail,
  Phone,
  User,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
  Building2,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';
import { api } from '@/services/api';

const ROSTER_NAMES = [
  'Aoi Tanaka',
  'Mina Sato',
  'Yuki Koyama',
  'Rina Suzuki',
  'Kaori Hayashi',
  'Shiori Takahashi',
];

function BookingForm() {
  const searchParams = useSearchParams();
  const singleTalent = searchParams.get('talent') || '';
  const multiTalentsParam = searchParams.get('talents') || '';
  const { shortlist } = useTalentStore();
  const mounted = useIsMounted();

  const [customSelection, setCustomSelection] = useState<string[] | null>(null);
  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'Commercial Campaign',
    date: '',
    budget: '¥1,000,000 - ¥3,000,000',
    usageRights: 'Japan & Digital Online (1 Year)',
    brief: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const defaultSelected = useMemo(() => {
    const initial = new Set<string>();
    if (singleTalent) initial.add(singleTalent);
    if (multiTalentsParam) {
      multiTalentsParam
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((name) => initial.add(name));
    }
    if (initial.size === 0 && mounted && shortlist.length > 0) {
      shortlist.forEach((t) => initial.add(t.name));
    }
    return Array.from(initial);
  }, [singleTalent, multiTalentsParam, mounted, shortlist]);

  const selectedTalents = customSelection ?? defaultSelected;

  const toggleTalent = (name: string) => {
    const base = customSelection ?? defaultSelected;
    setCustomSelection(
      base.includes(name) ? base.filter((item) => item !== name) : [...base, name]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await api.inquiries.create({
      type: 'booking',
      senderName: formData.clientName,
      senderEmail: formData.email,
      company: formData.company,
      phone: formData.phone,
      subject: `${formData.projectType} - ${selectedTalents.join(', ') || 'Open Roster'}`,
      message: formData.brief,
      budget: formData.budget,
      dates: formData.date,
    });
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const talentSummary =
    selectedTalents.length > 0 ? selectedTalents.join(', ') : 'Open Roster Recommendation';

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-in">
        <span className="text-champagne font-semibold tracking-[0.25em] uppercase text-xs mb-3 block">
          Professional Talent Dispatch &amp; Casting
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tight">
          Booking &amp; Casting Inquiry
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
          Partner with Japan&apos;s elite actresses and high-fashion models. Submit your project brief for tailored casting schedules, rate cards, and rights clearance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Agency Guarantees & Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-card border border-border p-8 rounded-xl shadow-sm space-y-6">
            <h3 className="font-heading text-2xl font-bold">The Serina Commitment</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We manage all bookings through structured, corporate-grade agreements guaranteeing talent punctuality, professional decorum, and strict adherence to brand guidelines.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Rapid Response SLA</h4>
                  <p className="text-xs text-muted-foreground">
                    Official response &amp; talent availability confirmation within 24 business hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-champagne/15 text-champagne mt-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Full Rights Clearance</h4>
                  <p className="text-xs text-muted-foreground">
                    Transparent buyout and licensing terms across broadcast, print, and global digital media.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">On-Set Management</h4>
                  <p className="text-xs text-muted-foreground">
                    Dedicated agency supervisor accompanying talent for all major shoots and productions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-xl bg-card border border-border space-y-4">
            <h4 className="font-heading text-lg font-bold">Direct Booking Desk</h4>
            <p className="text-xs text-muted-foreground">
              For urgent same-week casting requests or executive brand partnerships, contact our Tokyo headquarters directly.
            </p>
            <div className="text-sm space-y-2 pt-2">
              <p className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-champagne" />
                <span className="font-mono text-foreground">booking@serina-ent.jp</span>
              </p>
              <p className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-champagne" />
                <span className="font-mono text-foreground">+81 3-5555-0199 (Tokyo)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: The Booking Form */}
        <div className="lg:col-span-7">
          <div className="bg-card border border-border rounded-xl p-8 md:p-10 shadow-lg">
            {isSuccess ? (
              <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-heading font-bold">Inquiry Received</h3>
                <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-foreground">{formData.clientName}</span>. Your booking inquiry for{' '}
                  <span className="font-semibold text-primary">{talentSummary}</span> has been assigned to our senior casting director.
                </p>
                <div className="bg-secondary p-4 rounded-xl text-xs text-muted-foreground max-w-md mx-auto">
                  A confirmation email has been dispatched to{' '}
                  <span className="font-mono text-foreground">{formData.email}</span>. You will receive a formal quotation and talent availability statement within 24 hours.
                </div>
                <div className="pt-4 flex flex-wrap justify-center gap-4">
                  <Button
                    variant="outline"
                    className="rounded-full cursor-pointer"
                    onClick={() => {
                      setIsSuccess(false);
                      setCustomSelection([]);
                      setFormData({
                        clientName: '',
                        company: '',
                        email: '',
                        phone: '',
                        projectType: 'Commercial Campaign',
                        date: '',
                        budget: '¥1,000,000 - ¥3,000,000',
                        usageRights: 'Japan & Digital Online (1 Year)',
                        brief: '',
                      });
                    }}
                  >
                    Submit Another Inquiry
                  </Button>
                  <Link href="/talents">
                    <Button className="bg-primary text-primary-foreground rounded-full cursor-pointer">
                      Browse More Talents
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-border pb-4 mb-6">
                  <h3 className="text-xl font-heading font-bold mb-1">
                    Production &amp; Client Details
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Select one or more talents below or leave open for curated casting recommendations.
                  </p>
                </div>

                {/* Multi-talent Interactive Pills */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-champagne" /> Requested Talents
                    </label>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {selectedTalents.length === 0
                        ? 'Open Roster Mode'
                        : `${selectedTalents.length} Selected`}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ROSTER_NAMES.map((name) => {
                      const active = selectedTalents.includes(name);
                      return (
                        <button
                          key={name}
                          type="button"
                          onClick={() => toggleTalent(name)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            active
                              ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                              : 'bg-background text-muted-foreground border-border hover:border-champagne/60 hover:text-foreground'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                          {name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-primary" /> Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Kenji Takahashi"
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-primary" /> Company / Agency *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Dentsu / Shiseido Media"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-primary" /> Corporate Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="client@agency.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-primary" /> Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+81 90-1234-5678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="border-t border-border pt-6 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-primary" /> Engagement Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    >
                      <option value="Commercial Campaign">Commercial Campaign</option>
                      <option value="Fashion Editorial">Fashion Editorial</option>
                      <option value="Cinema & Drama">Feature Film / Drama</option>
                      <option value="Runway Show">Runway Showcase</option>
                      <option value="Brand Ambassador">Brand Ambassadorship</option>
                      <option value="Event Appearance">Private Gala / Press</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" /> Target Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-primary" /> Budget Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    >
                      <option value="¥500,000 - ¥1,000,000">¥500K - ¥1M</option>
                      <option value="¥1,000,000 - ¥3,000,000">¥1M - ¥3M</option>
                      <option value="¥3,000,000 - ¥6,000,000">¥3M - ¥6M</option>
                      <option value="¥6,000,000+">¥6M+ (Global)</option>
                      <option value="To be discussed">Discuss with Agency</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Project Brief &amp; Scope of Usage *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your production concept, location, expected shoot hours, and licensing terms (e.g. 1 year online, Japan & APAC territory)."
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-13 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs uppercase tracking-[0.2em] rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting Inquiry to Dispatch...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Booking Inquiry</span>
                    </>
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By submitting, your company agrees to Serina Entertainment&apos;s professional representation and non-disclosure standards.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Loading Booking Portal...</p>
        </div>
      }
    >
      <BookingForm />
    </Suspense>
  );
}
