import Link from 'next/link';
import Image from 'next/image';
import { BRAND_NAME, BRAND_JP, FOOTER_LINKS, NAV_LINKS } from '@/constants';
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
    <footer className="bg-background border-t border-border relative overflow-hidden">
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-0">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-10 lg:gap-16 pb-12 sm:pb-14 border-b border-border/60">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 space-y-5 sm:space-y-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5 group">
                <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/logo-icon.png"
                    alt={BRAND_NAME}
                    fill
                    sizes="48px"
                    className="object-contain drop-shadow-[0_4px_12px_rgba(166,48,91,0.35)]"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold tracking-[0.2em] leading-none text-foreground group-hover:text-primary transition-colors">
                    SERINA
                  </span>
                  <span className="text-[10px] tracking-[0.32em] font-medium text-champagne uppercase mt-1">
                    ENTERTAINMENT
                  </span>
                </div>
              </Link>
              <p className="font-jp text-xs text-muted-foreground mt-2 tracking-widest">
                {BRAND_JP}
              </p>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              A boutique luxury talent agency representing elite female models and actresses with Japanese‑inspired precision and global reach.
            </p>

            {/* Contact Snippet */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-champagne mt-0.5 shrink-0" />
                <span>
                  Serina Tower Ginza, 5-7-10 Ginza,
                  <br />
                  Chuo-ku, Tokyo 104-0061, Japan
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Phone className="w-3.5 h-3.5 text-champagne shrink-0" />
                <span className="font-mono">+81 3-5555-0100</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Mail className="w-3.5 h-3.5 text-champagne shrink-0" />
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
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Serina Entertainment on X"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Serina Entertainment on TikTok"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all hover:bg-primary/5"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-champagne mb-4 sm:mb-5">
              Explore
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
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

          {/* Services Column */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-champagne mb-4 sm:mb-5">
              Services
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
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

          {/* Company Column */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-champagne mb-4 sm:mb-5">
              Company
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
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

          {/* Booking CTA Column */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-champagne mb-4 sm:mb-5">
              Quick Access
            </h4>
            <div className="space-y-2.5 sm:space-y-3">
              <Link
                href="/booking"
                className="block w-full text-center text-xs font-semibold uppercase tracking-wider py-2.5 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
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

        {/* Bottom Bar */}
        <div className="pt-6 pb-20 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
          <p className="text-xs text-muted-foreground font-light">
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-foreground">{BRAND_NAME}</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-mono tracking-widest uppercase text-[10px]">
              Tokyo · Paris · Milan
            </span>
            <span className="text-border">|</span>
            <span className="text-champagne text-[10px] uppercase tracking-widest font-semibold">
              Serina Entertainment Co., Ltd.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
