'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Upload, 
  User, 
  Mail, 
  Phone, 
  Ruler, 
  Camera, 
  ShieldCheck, 
  Award,
  Globe,
  Send
} from 'lucide-react';
import { InstagramIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function JoinPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    romajiName: '',
    age: '',
    email: '',
    phone: '',
    location: '',
    category: 'High-Fashion Model',
    height: '',
    bust: '',
    waist: '',
    hips: '',
    shoes: '',
    instagram: '',
    portfolioUrl: '',
    experience: '',
    motivation: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16 animate-in fade-in duration-700">
        <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-3 inline-flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Official Scouting & Auditions
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tight">
          Join the Serina Roster
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
          We are continuously scouting exceptional new faces and experienced female models and actresses ready to break into international campaigns and cinema.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Left Side: Agency Advantages & Scouting Criteria */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-6">
            <h3 className="font-heading text-2xl font-bold">Why Represented by Serina?</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Unlike mass-roster talent mills, Serina accepts a strictly limited number of talents to ensure dedicated manager focus, personalized career roadmaps, and high-value bookings.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">International Placement</h4>
                  <p className="text-xs text-muted-foreground">Direct placement opportunities in Tokyo, Paris, and Milan fashion weeks and international co-productions.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Professional Development</h4>
                  <p className="text-xs text-muted-foreground">Comprehensive training in high-fashion runway, camera slating, script analysis, and media decorum.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary mt-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Legal & Welfare Protection</h4>
                  <p className="text-xs text-muted-foreground">Clear contract terms, strict non-disclosure protections, and comprehensive on-set safety protocols.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary/15 border border-border p-8 rounded-2xl space-y-4">
            <h4 className="font-heading text-lg font-bold flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" /> Audition Photo Guidelines
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Please ensure your portfolio photos follow these scouting standards:
            </p>
            <ul className="text-xs space-y-2 text-muted-foreground list-disc list-inside">
              <li>Natural daylight photography with minimal or no makeup.</li>
              <li>Include at least 1 clear close-up portrait and 1 full-body profile.</li>
              <li>Fitted clothing (simple black/white tank top and fitted denim/leggings).</li>
              <li><strong className="text-foreground">No beauty filters, heavy retouching, or sunglasses.</strong></li>
            </ul>
          </div>
        </div>

        {/* Right Side: Audition Application Form */}
        <div className="lg:col-span-7">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-lg">
            {isSuccess ? (
              <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-heading font-bold">Application Submitted</h3>
                <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-foreground">{formData.fullName}</span>. Your scouting profile has been submitted directly to the Serina Executive Scouting Board.
                </p>
                <div className="bg-secondary/20 p-4 rounded-xl text-xs text-muted-foreground max-w-md mx-auto">
                  Our scouts review submissions weekly. If your profile matches our active client briefs, our team will invite you for a formal agency meeting at our Tokyo headquarters.
                </div>
                <div className="pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        fullName: '',
                        romajiName: '',
                        age: '',
                        email: '',
                        phone: '',
                        location: '',
                        category: 'High-Fashion Model',
                        height: '',
                        bust: '',
                        waist: '',
                        hips: '',
                        shoes: '',
                        instagram: '',
                        portfolioUrl: '',
                        experience: '',
                        motivation: '',
                      });
                    }}
                  >
                    Submit Another Profile
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-1">Talent Application Form</h3>
                  <p className="text-xs text-muted-foreground">All details remain strictly confidential under agency privacy policy.</p>
                </div>

                {/* Section 1: Personal Info */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Full Name (Kanji / Native) *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. 田中 葵 / Aoi Tanaka"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Age *
                      </label>
                      <input
                        required
                        type="number"
                        min="16"
                        max="35"
                        placeholder="e.g. 21"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="you@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+81 90-xxxx-xxxx"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Current City & Prefecture *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Tokyo, Shibuya-ku"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Representation Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="High-Fashion Model">High-Fashion / Editorial Model</option>
                        <option value="Commercial & Beauty Model">Commercial & Beauty Model</option>
                        <option value="Dramatic Actress">Dramatic Actress (Cinema & TV)</option>
                        <option value="Both Model & Actress">Dual Representation (Model & Actress)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 2: Physical Specs (Industry Essential) */}
                <div className="border-t border-border pt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-primary" /> Physical Measurements (cm)
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] text-muted-foreground">Height *</label>
                      <input
                        required
                        type="text"
                        placeholder="172cm"
                        value={formData.height}
                        onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-muted-foreground">Bust *</label>
                      <input
                        required
                        type="text"
                        placeholder="82cm"
                        value={formData.bust}
                        onChange={(e) => setFormData({ ...formData, bust: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-muted-foreground">Waist *</label>
                      <input
                        required
                        type="text"
                        placeholder="58cm"
                        value={formData.waist}
                        onChange={(e) => setFormData({ ...formData, waist: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-muted-foreground">Hips *</label>
                      <input
                        required
                        type="text"
                        placeholder="86cm"
                        value={formData.hips}
                        onChange={(e) => setFormData({ ...formData, hips: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-1 col-span-2 sm:col-span-1">
                      <label className="text-[11px] text-muted-foreground">Shoe (cm) *</label>
                      <input
                        required
                        type="text"
                        placeholder="24.5cm"
                        value={formData.shoes}
                        onChange={(e) => setFormData({ ...formData, shoes: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 3: Digital Presence & Photos */}
                <div className="border-t border-border pt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <InstagramIcon className="w-3.5 h-3.5 text-primary" /> Instagram Handle
                      </label>
                      <input
                        type="text"
                        placeholder="@yourhandle"
                        value={formData.instagram}
                        onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Portfolio / Cloud Link (Google Drive, Dropbox) *
                      </label>
                      <input
                        required
                        type="url"
                        placeholder="https://drive.google.com/..."
                        value={formData.portfolioUrl}
                        onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Prior Experience & Career Goals *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share your modeling/acting background, language proficiencies, and what you aspire to achieve with Serina Entertainment."
                      value={formData.motivation}
                      onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>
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
                      <span>Submit Audition Application</span>
                    </>
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Submissions are confidential. Candidates under 18 must have parental/guardian consent prior to formal signing.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
