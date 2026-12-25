'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('director@serina-ent.jp');
  const [password, setPassword] = useState('••••••••••••');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    router.push('/dashboard');
  };

  return (
    <div className="min-h-[75vh] sm:min-h-[80vh] flex items-center justify-center px-4 py-10 sm:py-16 relative overflow-hidden">
      <div className="absolute inset-0 editorial-grid-bg opacity-35 pointer-events-none" />
      <div className="w-full max-w-md relative z-10 rounded-xl border border-border bg-card p-6 sm:p-10 shadow-2xl space-y-6 sm:space-y-8">
        <div className="text-center space-y-3">
          <div className="relative w-12 h-12 mx-auto">
            <Image
              src="/logo-icon.png"
              alt="Serina Entertainment"
              fill
              sizes="48px"
              className="object-contain"
            />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-champagne block">
            Executive &amp; Talent Access
          </span>
          <h1 className="font-heading text-3xl font-bold">Serina Portal</h1>
          <p className="text-xs text-muted-foreground">
            Private access for represented talents, managers, and verified casting partners.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-champagne" /> Agency Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-champagne" /> Passkey
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-widest font-semibold cursor-pointer"
          >
            {loading ? 'Authenticating...' : 'Enter Agency Dashboard'}
            {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </form>

        <div className="pt-4 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-champagne" /> Ginza Encrypted
          </span>
          <Link href="/contact" className="text-primary hover:underline">
            Request Access
          </Link>
        </div>
      </div>
    </div>
  );
}
