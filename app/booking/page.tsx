'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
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
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function BookingForm() {
  const searchParams = useSearchParams();
  const preselectedTalent = searchParams.get('talent') || '';

  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'Commercial Campaign',
    talent: preselectedTalent,
    date: '',
    budget: '¥1,000,000 - ¥3,000,000',
    usageRights: 'Japan & Digital Online (1 Year)',
    brief: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preselectedTalent) {
      setFormData((prev) => ({ ...prev, talent: preselectedTalent }));
    }
  }, [preselectedTalent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 inline-flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Professional Talent Dispatch & Casting
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tight">
          Booking & Casting Inquiry
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
          Partner with Japan's elite actresses and high-fashion models. Submit your project brief for tailored casting schedules, rate cards, and rights clearance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Agency Guarantees & Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-6">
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
                  <p className="text-xs text-muted-foreground">Official response & talent availability confirmation within 24 business hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Full Rights Clearance</h4>
                  <p className="text-xs text-muted-foreground">Transparent buyout and licensing terms across broadcast, print, and global digital media.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">On-Set Management</h4>
                  <p className="text-xs text-muted-foreground">Dedicated agency supervisor accompanying talent for all major shoots and productions.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-secondary/10 border border-border space-y-4">
            <h4 className="font-heading text-lg font-bold">Direct Booking Desk</h4>
            <p className="text-xs text-muted-foreground">
              For urgent same-week casting requests or executive brand partnerships, contact our Tokyo headquarters directly.
            </p>
            <div className="text-sm space-y-2 pt-2">
              <p className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span className="font-mono text-foreground">booking@serina-ent.jp</span>
              </p>
              <p className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span className="font-mono text-foreground">+81 3-5555-0199 (Tokyo)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: The Booking Form */}
        <div className="lg:col-span-7">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-lg">
            {isSuccess ? (
              <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-heading font-bold">Inquiry Received</h3>
                <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-foreground">{formData.clientName}</span>. Your booking inquiry for <span className="font-semibold text-primary">{formData.talent || 'our talent roster'}</span> has been assigned to our senior casting director.
                </p>
                <div className="bg-secondary/20 p-4 rounded-xl text-xs text-muted-foreground max-w-md mx-auto">
                  A confirmation email has been dispatched to <span className="font-mono text-foreground">{formData.email}</span>. You will receive a formal quotation and talent availability statement within 24 hours.
                </div>
                <div className="pt-4 flex justify-center gap-4">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        clientName: '',
                        company: '',
                        email: '',
                        phone: '',
                        projectType: 'Commercial Campaign',
                        talent: '',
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
                    <Button className="bg-primary text-white">
                      Browse More Talents
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-border pb-4 mb-6">
                  <h3 className="text-xl font-heading font-bold mb-1">Production & Client Details</h3>
                  <p className="text-xs text-muted-foreground">Please provide details regarding your brand and production scope.</p>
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
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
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
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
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
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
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
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="border-t border-border pt-6 mt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-primary" /> Requested Talent
                      </label>
                      <select
                        value={formData.talent}
                        onChange={(e) => setFormData({ ...formData, talent: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      >
                        <option value="">-- Open Roster / Casting Recommendation --</option>
                        <option value="Aoi Tanaka">Aoi Tanaka (Model)</option>
                        <option value="Mina Sato">Mina Sato (Actress)</option>
                        <option value="Yuki Koyama">Yuki Koyama (Model)</option>
                        <option value="Rina Suzuki">Rina Suzuki (Actress)</option>
                        <option value="Kaori Hayashi">Kaori Hayashi (Model/Actress)</option>
                        <option value="Shiori Takahashi">Shiori Takahashi (Model)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-primary" /> Engagement Type
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      >
                        <option value="Commercial Campaign">Commercial Advertisement (TV & Web)</option>
                        <option value="Fashion Editorial">Fashion Editorial & Lookbook</option>
                        <option value="Cinema & Drama">Feature Film / TV Drama Casting</option>
                        <option value="Runway Show">Runway / Fashion Week Showcase</option>
                        <option value="Brand Ambassador">Annual Brand Ambassadorship</option>
                        <option value="Event Appearance">Private Brand Gala / Press Appearance</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" /> Target Production Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-primary" /> Estimated Budget Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    >
                      <option value="¥500,000 - ¥1,000,000">¥500,000 - ¥1,000,000</option>
                      <option value="¥1,000,000 - ¥3,000,000">¥1,000,000 - ¥3,000,000</option>
                      <option value="¥3,000,000 - ¥6,000,000">¥3,000,000 - ¥6,000,000</option>
                      <option value="¥6,000,000+">¥6,000,000+ (High-Scale Production)</option>
                      <option value="To be discussed">Discuss with Agency</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Project Brief & Scope of Usage *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your production concept, location, expected shoot hours, and licensing terms (e.g. 1 year online, Japan & APAC territory)."
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-medium text-base rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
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
                  By submitting, your company agrees to Serina Entertainment's professional representation and non-disclosure standards.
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
    <Suspense fallback={
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground text-sm">Loading Booking Portal...</p>
      </div>
    }>
      <BookingForm />
    </Suspense>
  );
}
