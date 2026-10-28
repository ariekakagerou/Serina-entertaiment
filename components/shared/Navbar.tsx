'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NAV_LINKS, BRAND_NAME } from '@/constants';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo-icon.png"
                  alt={BRAND_NAME}
                  fill
                  sizes="40px"
                  className="object-contain drop-shadow-[0_2px_8px_rgba(220,38,38,0.25)]"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider leading-none text-foreground group-hover:text-primary transition-colors">
                  SERINA
                </span>
                <span className="text-[9px] tracking-[0.28em] font-medium text-muted-foreground uppercase leading-tight mt-1">
                  ENTERTAINMENT
                </span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 ml-4">
                <ThemeToggle />
                <Link href="/booking">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                    Book Talent
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur border-b border-border animate-in fade-in slide-in-from-top-2">
          <div className="px-4 pt-3 pb-6 space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-base font-medium rounded-md hover:bg-secondary/20 hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link href="/booking" onClick={() => setIsOpen(false)} className="block">
                <Button className="w-full bg-primary text-white hover:bg-primary/90">
                  Book Talent
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
