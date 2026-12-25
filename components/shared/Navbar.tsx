'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, BRAND_NAME } from '@/constants';
import { Button } from '@/components/ui/button';
import { Menu, X, Briefcase } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useTalentStore } from '@/store/useTalentStore';
import { useIsMounted } from '@/hooks/useIsMounted';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const mounted = useIsMounted();
  const pathname = usePathname();
  const { shortlist, setDrawerOpen } = useTalentStore();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-2 sm:gap-4">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0"
            >
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105 shrink-0">
                <Image
                  src="/logo-icon.png"
                  alt={BRAND_NAME}
                  fill
                  sizes="40px"
                  className="object-contain drop-shadow-[0_2px_10px_rgba(166,48,91,0.35)]"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-serif text-base sm:text-xl font-bold tracking-[0.16em] sm:tracking-[0.18em] leading-none text-foreground group-hover:text-primary transition-colors">
                  SERINA
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.22em] sm:tracking-[0.32em] font-medium text-champagne uppercase leading-tight mt-0.5 sm:mt-1 truncate">
                  ENTERTAINMENT · 東京
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7">
              <div className="flex items-center gap-4 xl:gap-6 2xl:gap-7">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`relative py-1 whitespace-nowrap font-sans text-xs xl:text-[13px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.12em] transition-colors ${
                        active
                          ? 'text-foreground'
                          : 'text-foreground/90 hover:text-primary'
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-primary rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5 xl:gap-3 pl-4 xl:pl-5 border-l border-border shrink-0">
                {mounted && shortlist.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border hover:border-primary text-xs font-medium transition-colors cursor-pointer"
                    aria-label="Open casting shortlist"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-primary" />
                    <span className="font-mono">{shortlist.length}</span>
                  </button>
                )}
                <ThemeToggle />
                <Link href="/booking">
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer text-xs uppercase tracking-widest px-4 xl:px-5"
                  >
                    Book Talent
                  </Button>
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              {mounted && shortlist.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setDrawerOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-primary/40 text-xs font-mono"
                  aria-label="Open casting shortlist"
                >
                  <Briefcase className="w-3.5 h-3.5 text-primary" />
                  {shortlist.length}
                </button>
              )}
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
                className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary cursor-pointer"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-Screen Centered Mobile Overlay (Sibling of <nav> so fixed inset-0 isn't clipped by backdrop-blur) */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          className="fixed inset-0 top-16 sm:top-20 z-[45] lg:hidden bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
            className="min-h-full flex flex-col items-center justify-center px-6 pt-8 pb-24 space-y-6"
          >
            <ul className="flex flex-col items-center space-y-5 sm:space-y-6 w-full">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href} className="text-center">
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`inline-block text-lg font-bold uppercase tracking-[0.26em] transition-colors ${
                        active ? 'text-champagne' : 'text-white hover:text-champagne'
                      }`}
                    >
                      {link.label}
                    </Link>
                    {active && (
                      <span className="block w-8 h-0.5 bg-champagne mx-auto mt-1.5" />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="pt-4 flex flex-col items-center gap-3 w-full max-w-[230px]">
              <Link
                href="/booking"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 px-6 border-2 border-white text-white text-center text-sm font-bold uppercase tracking-[0.22em] hover:bg-white hover:text-black transition-all"
              >
                Book Talent
              </Link>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 px-6 border border-white/40 text-white/90 text-center text-xs font-semibold uppercase tracking-[0.22em] hover:border-white hover:text-white transition-all"
              >
                Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
