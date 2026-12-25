'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  Link2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  InstagramIcon,
  TwitterXIcon,
  YoutubeIcon,
} from '@/components/ui/icons';
import { FormField, INPUT_BASE_CLASS } from '@/components/shared/FormField';
import { api } from '@/services/api';

const CAREERS_GALLERY = [
  {
    src: '/serina_careers_stage.jpg',
    alt: 'Serina Entertainment backstage runway showcase production',
  },
  {
    src: '/serina_careers_location.jpg',
    alt: 'Serina Entertainment outdoor coastal editorial production crew',
  },
  {
    src: '/serina_careers_studio.jpg',
    alt: 'Serina Entertainment Tokyo studio behind-the-scenes set',
  },
];

const RECRUITMENT_SPECS = [
  {
    icon: Briefcase,
    title: 'Employment Type',
    jpTitle: '雇用形態',
    detail: 'Full-Time Staff, Contract Specialist, Part-Time Assistant, Internship',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    jpTitle: '勤務時間',
    detail:
      '10:00 – 19:00 JST (8h working · 1h break) *Varies by position & shoot schedule',
  },
  {
    icon: MapPin,
    title: 'Work Location',
    jpTitle: '勤務地',
    detail:
      'Ginza, Chuo-ku, Tokyo (Headquarters) & Greater Tokyo Production Sets',
  },
  {
    icon: ClipboardList,
    title: 'Eligibility',
    jpTitle: '応募資格',
    detail:
      '18 years or older, with a passion for fashion, cinema, and talent management',
  },
];

const INITIAL_CAREER_FORM = {
  fullName: '',
  email: '',
  phone: '',
  employmentType: 'Full-Time Staff',
  role: 'Talent Manager',
  resumeUrl: '',
  motivation: '',
};

export default function CareersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_CAREER_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await api.inquiries.create({
      type: 'contact',
      senderName: formData.fullName,
      senderEmail: formData.email,
      phone: formData.phone,
      subject: `Careers Application - ${formData.role} (${formData.employmentType})`,
      message: `${formData.motivation}\n\nResume / Portfolio: ${formData.resumeUrl}`,
    });
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (isSuccess) {
      setIsSuccess(false);
      setFormData(INITIAL_CAREER_FORM);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-20 max-w-6xl">
      {/* Header matching minimalist agency layout */}
      <header className="border-b border-foreground pb-4 mb-8 sm:mb-10 animate-fade-in">
        <span className="text-champagne font-semibold tracking-[0.25em] uppercase text-[11px] mb-2 block">
          Agency Recruitment · 東京本社採用
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            Careers
          </h1>
          <span className="font-jp text-base sm:text-xl tracking-[0.25em] text-muted-foreground">
            採用情報
          </span>
        </div>
      </header>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
        {/* Left Column: 1+2 Collage on Mobile, 3 Stacked Production Photos on Desktop */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 lg:block lg:space-y-3">
          {CAREERS_GALLERY.map((photo, index) => (
            <div
              key={photo.src}
              className={`group relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-secondary shadow-sm ${
                index === 0 ? 'col-span-2 lg:col-span-1' : ''
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {/* Right Column: Recruitment Info, Requirements, CTA & Official Channels */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          {/* Intro Copy */}
          <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed font-light">
            <p>
              At Serina Entertainment Co., Ltd., we are seeking dedicated professionals to help shape the future of luxury talent management, fashion production, and cinema representation.
            </p>
            <p>
              We welcome applications across internships, full-time roles, contract specialists, and part-time production support at our Tokyo headquarters.
            </p>
          </div>

          {/* Section 1: Recruitment Requirements */}
          <section className="space-y-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block w-3.5 h-[2.5px] -rotate-[55deg] bg-primary shrink-0"
              />
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                Recruitment Requirements
              </h2>
              <span className="font-jp text-xs tracking-[0.18em] text-champagne">
                募集要項
              </span>
            </div>

            <div className="space-y-5 pt-1">
              {RECRUITMENT_SPECS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <span className="font-jp text-[11px] text-muted-foreground">
                          {item.jpTitle}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Section 2: How to Apply */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block w-3.5 h-[2.5px] -rotate-[55deg] bg-primary shrink-0"
              />
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                How to Apply
              </h2>
              <span className="font-jp text-xs tracking-[0.18em] text-champagne">
                応募方法
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Submit your profile and role preferences directly through our recruitment entry portal below.
            </p>

            <div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-primary/70 bg-transparent px-6 sm:px-7 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Recruitment Entry Form</span>
              </button>
            </div>
          </section>

          {/* Bottom Utility & Social Channels Row */}
          <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="flex items-start sm:items-center gap-2 text-xs text-muted-foreground leading-relaxed">
              <AlertCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5 sm:mt-0" />
              <span>
                For press, partnerships, or general inquiries, please contact us via our{' '}
                <Link
                  href="/contact"
                  className="text-primary font-medium hover:underline"
                >
                  official channels
                </Link>
                .
              </span>
            </p>

            <div className="flex items-center justify-center sm:justify-end gap-2.5 shrink-0">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Serina Entertainment on X"
                className="w-10 h-10 rounded-lg border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary flex items-center justify-center transition-all"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Serina Entertainment on YouTube"
                className="w-10 h-10 rounded-lg border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary flex items-center justify-center transition-all"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Serina Entertainment on Instagram"
                className="w-10 h-10 rounded-lg border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary flex items-center justify-center transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                aria-label="Direct Contact Desk"
                className="w-10 h-10 rounded-lg border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary flex items-center justify-center transition-all"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recruitment Entry Form Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Recruitment Entry Form"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={handleCloseModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-border bg-card p-5 sm:p-9 shadow-2xl animate-in zoom-in-95 duration-200 my-auto"
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close recruitment entry form"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-border bg-background/80 text-muted-foreground hover:text-foreground hover:border-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {isSuccess ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 bg-primary/12 border border-primary/25 text-primary rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-heading text-3xl font-bold">
                  Entry Received
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Thank you,{' '}
                  <span className="font-semibold text-foreground">
                    {formData.fullName}
                  </span>
                  . Your application for{' '}
                  <span className="font-semibold text-primary">
                    {formData.role} ({formData.employmentType})
                  </span>{' '}
                  has been routed to our Tokyo HR &amp; Management Desk.
                </p>
                <div className="pt-2">
                  <Button
                    type="button"
                    onClick={handleCloseModal}
                    className="rounded-full bg-primary text-primary-foreground px-8 cursor-pointer"
                  >
                    Return to Careers
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="pb-4 border-b border-border/80 pr-10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne block mb-1">
                    Serina Tokyo HQ · 採用エントリー
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                    Recruitment Entry Form
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    label="Full Name"
                    required
                    htmlFor="career-fullname"
                    leadingIcon={<User className="w-4 h-4" />}
                  >
                    <input
                      id="career-fullname"
                      required
                      type="text"
                      placeholder="e.g. Haruto Nakamura"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className={`${INPUT_BASE_CLASS} pl-10 pr-4 py-3`}
                    />
                  </FormField>

                  <FormField
                    label="Email Address"
                    required
                    htmlFor="career-email"
                    leadingIcon={<Mail className="w-4 h-4" />}
                  >
                    <input
                      id="career-email"
                      required
                      type="email"
                      placeholder="you@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={`${INPUT_BASE_CLASS} pl-10 pr-4 py-3`}
                    />
                  </FormField>

                  <FormField
                    label="Phone Number"
                    required
                    htmlFor="career-phone"
                    leadingIcon={<Phone className="w-4 h-4" />}
                  >
                    <input
                      id="career-phone"
                      required
                      type="tel"
                      placeholder="+81 90-xxxx-xxxx"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className={`${INPUT_BASE_CLASS} pl-10 pr-4 py-3`}
                    />
                  </FormField>

                  <FormField
                    label="Employment Type"
                    required
                    htmlFor="career-type"
                    leadingIcon={<Briefcase className="w-4 h-4" />}
                  >
                    <select
                      id="career-type"
                      value={formData.employmentType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          employmentType: e.target.value,
                        })
                      }
                      className={`${INPUT_BASE_CLASS} pl-10 pr-4 py-3`}
                    >
                      <option value="Full-Time Staff">Full-Time Staff</option>
                      <option value="Contract Specialist">Contract Specialist</option>
                      <option value="Part-Time Assistant">Part-Time Assistant</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    label="Desired Role"
                    required
                    htmlFor="career-role"
                    leadingIcon={<ClipboardList className="w-4 h-4" />}
                  >
                    <select
                      id="career-role"
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      className={`${INPUT_BASE_CLASS} pl-10 pr-4 py-3`}
                    >
                      <option value="Talent Manager">Talent Manager</option>
                      <option value="Casting Coordinator">Casting Coordinator</option>
                      <option value="Production Assistant">Production Assistant</option>
                      <option value="PR & Brand Partnerships">
                        PR &amp; Brand Partnerships
                      </option>
                      <option value="Editorial / Creative Intern">
                        Editorial / Creative Intern
                      </option>
                    </select>
                  </FormField>

                  <FormField
                    label="Resume / Portfolio Link"
                    required
                    htmlFor="career-resume"
                    leadingIcon={<Link2 className="w-4 h-4" />}
                  >
                    <input
                      id="career-resume"
                      required
                      type="url"
                      placeholder="https://drive.google.com/..."
                      value={formData.resumeUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, resumeUrl: e.target.value })
                      }
                      className={`${INPUT_BASE_CLASS} pl-10 pr-4 py-3`}
                    />
                  </FormField>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="career-motivation"
                    className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    <span>Experience &amp; Motivation</span>
                    <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="career-motivation"
                    required
                    rows={3}
                    placeholder="Share your background in agency management, fashion production, or PR, and why you wish to join Serina Entertainment."
                    value={formData.motivation}
                    onChange={(e) =>
                      setFormData({ ...formData, motivation: e.target.value })
                    }
                    className={`${INPUT_BASE_CLASS} px-4 py-3 resize-none`}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Submitting Entry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Career Application</span>
                    </>
                  )}
                </Button>

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                  <Lock className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span>
                    All applicant records are handled confidentially under APPI privacy standards.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
