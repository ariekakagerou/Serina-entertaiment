import Link from 'next/link';
import Image from 'next/image';
import { BRAND_NAME, FOOTER_LINKS, NAV_LINKS } from '@/constants';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { InstagramIcon, TwitterXIcon } from '@/components/ui/icons';

const SERVICES_LINKS = [
  { label: 'Talent Booking', href: '/booking' },
  { label: 'Join as Talent', href: '/join' },
  { label: 'Client Works', href: '/works' },
  { label: 'News & Press', href: '/news' },
];

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/60 relative overflow-hidden">

      {/* Subtle background gradient accents */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/4 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

      {/* Top accent bar */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-0">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-14 border-b border-border/40">

          {/* ── Brand Column ── */}
          <div className="md:col-span-4 space-y-6">
            {/* Brand Logo */}
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5 group">
                <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/logo-icon.png"
                    alt={BRAND_NAME}
                    fill
                    sizes="48px"
                    className="object-contain drop-shadow-[0_4px_12px_rgba(220,38,38,0.35)]"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold tracking-widest leading-none text-foreground group-hover:text-primary transition-colors">
                    SERINA
                  </span>
                  <span className="text-[10px] tracking-[0.32em] font-medium text-muted-foreground uppercase mt-1">
                    ENTERTAINMENT
                  </span>
                </div>
              </Link>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              A boutique luxury talent agency representing elite female models and actresses with Japanese‑inspired precision and global reach.
            </p>

            {/* Contact Snippet */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                <span>Serina Tower Ginza, 5-7-10 Ginza,<br />Chuo-ku, Tokyo 104-0061, Japan</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="font-mono">+81 3-5555-0100</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="font-mono">booking@serina-ent.jp</span>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Serina Entertainment on Instagram"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border/60 text-muted-foreground hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Serina Entertainment on X"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border/60 text-muted-foreground hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Serina Entertainment on TikTok"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border/60 text-muted-foreground hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

          {/* ── Navigation Column ── */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors group flex items-center gap-1"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services Column ── */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {SERVICES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors group flex items-center gap-1"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Company Column ── */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors group flex items-center gap-1"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Booking CTA Column ── */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-5">
              Quick Access
            </h4>
            <div className="space-y-3">
              <Link
                href="/booking"
                className="block w-full text-center text-xs font-semibold uppercase tracking-wider py-2.5 px-4 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all"
              >
                Book Talent
              </Link>
              <Link
                href="/join"
                className="block w-full text-center text-xs font-semibold uppercase tracking-wider py-2.5 px-4 rounded-lg border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
              >
                Join Roster
              </Link>
              <Link
                href="/contact"
                className="block w-full text-center text-xs font-semibold uppercase tracking-wider py-2.5 px-4 rounded-lg border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/70 font-light">
            © {new Date().getFullYear()} <span className="font-semibold text-muted-foreground">{BRAND_NAME}</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-1 text-xs text-muted-foreground/50">
            <span className="font-mono tracking-widest uppercase text-[10px]">
              Tokyo · Paris · Milan
            </span>
            <span className="mx-2 text-border">|</span>
            <span className="text-primary/60 text-[10px] uppercase tracking-widest font-semibold">
              Serina Entertainment Co., Ltd.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
