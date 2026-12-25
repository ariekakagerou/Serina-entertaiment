import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Target,
  Globe,
  Briefcase,
  Award,
  ArrowRight,
  Layers,
  TrendingUp,
  Handshake,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AGENCY_STATS, BRAND_JP } from '@/constants';
import GlobalNetworkGlobe3D from '@/components/3d/GlobalNetworkGlobe3D';

export default function AboutPage() {
  const heroImage = '/serina_about_hero.png';

  const leadership = [
    {
      name: 'Serina Tanaka',
      jpName: '田中 セリナ',
      monogram: 'ST',
      role: 'Founder & Managing Director',
      bio: 'A visionary leader with over 15 years in international luxury management and talent development.',
      image: '/serina_founder.png',
    },
    {
      name: 'Kenji Sato',
      jpName: '佐藤 健司',
      monogram: 'KS',
      role: 'Talent Director',
      bio: 'Expert in scouting and developing the next generation of cinematic talent with a focus on global appeal.',
      image: null,
    },
    {
      name: 'Elena Rossi',
      jpName: 'エレナ・ロッシ',
      monogram: 'ER',
      role: 'Creative Partnerships Lead',
      bio: 'Bridging the gap between global European fashion houses and artistic storytelling through strategic collaborations.',
      image: null,
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-background text-foreground">
      {/* 1. Hero Section */}
      <section className="relative min-h-[64vh] sm:min-h-[75vh] py-20 flex items-center justify-center overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Serina Entertainment Ginza Headquarters"
            fill
            sizes="100vw"
            className="object-cover brightness-[0.42]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] sm:tracking-[0.3em] text-champagne block mb-4">
            About Serina Entertainment · 企業理念
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-5 sm:mb-6 tracking-tight animate-fade-in">
            Elegance in Motion. <br />
            <span className="text-champagne italic font-normal">
              Excellence in Representation.
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/85 max-w-2xl mx-auto font-light tracking-wide">
            Redefining the standard of female talent management with Japanese-inspired precision in Ginza, Tokyo.
          </p>
        </div>
      </section>

      {/* 2. Company Introduction (Upgraded Editorial Composition) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-champagne block">
                The Serina Identity
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Where Artistry Meets Disciplined Industry.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Serina Entertainment is a premier, female-only talent agency positioned at the intersection of modern luxury and corporate rigor. We specialize in the curation and management of exceptional models and actresses who embody poised sophistication.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Our philosophy unites meticulous Japanese <em>omotenashi</em> discipline with an international creative perspective—ensuring our roster is both seen on global billboards and remembered on screen.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-xl">
                <Image
                  src={heroImage}
                  alt="Serina Tokyo Zen Meeting Suite"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 rounded-xl sm:rounded-2xl border border-white/15 bg-black/65 backdrop-blur-md p-4 sm:p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-champagne">
                      Ginza Salon · Tokyo
                    </p>
                    <p className="font-heading text-lg sm:text-xl md:text-2xl italic text-white mt-1">
                      &ldquo;Artistry meets Industry.&rdquo;
                    </p>
                  </div>
                  <p className="font-jp text-xs text-white/75 writing-vertical-rl hidden sm:block">
                    {BRAND_JP}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive 3D Global Network (Tokyo · Paris · Milan) */}
      <section className="py-12 sm:py-16 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <GlobalNetworkGlobe3D />
        </div>
      </section>

      {/* 4. Mission & Vision */}
      <section className="py-14 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            <div className="bg-card p-6 sm:p-10 rounded-xl border border-border shadow-sm">
              <div className="w-11 h-11 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center mb-5 sm:mb-6 text-primary">
                <Target className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Our Mission</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
                To empower exceptional female talent through world-class management, bridging the gap between artistic vision and commercial excellence across borders.
              </p>
            </div>
            <div className="bg-card p-6 sm:p-10 rounded-xl border border-border shadow-sm">
              <div className="w-11 h-11 sm:w-12 sm:h-12 bg-champagne/15 rounded-full flex items-center justify-center mb-5 sm:mb-6 text-champagne">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Our Vision</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
                To cultivate a global ecosystem where premier talent and prestigious luxury houses converge—setting the international gold standard for female entertainment representation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="py-14 sm:py-20 lg:py-24 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne block mb-2">
              Guiding Ethos
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Our Core Values</h2>
            <div className="w-20 h-0.5 bg-champagne mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {[
              {
                title: 'Excellence',
                desc: 'Pursuing the highest editorial and cinematic standards in every campaign.',
                icon: <Award className="w-6 h-6" />,
              },
              {
                title: 'Integrity',
                desc: 'Building lasting relationships on contract transparency and mutual trust.',
                icon: <ShieldCheck className="w-6 h-6" />,
              },
              {
                title: 'Professionalism',
                desc: 'Maintaining rigorous corporate precision across every production set.',
                icon: <Briefcase className="w-6 h-6" />,
              },
              {
                title: 'Creativity',
                desc: 'Nurturing expressive range that resonates with global audiences.',
                icon: <Layers className="w-6 h-6" />,
              },
              {
                title: 'Partnership',
                desc: 'Cultivating multi-season success through strategic brand alliances.',
                icon: <Handshake className="w-6 h-6" />,
              },
              {
                title: 'Opportunity',
                desc: 'Opening sustainable international pathways in Paris, Milan, and beyond.',
                icon: <TrendingUp className="w-6 h-6" />,
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="group p-6 sm:p-8 rounded-2xl border border-border hover:border-champagne/60 transition-all hover:shadow-lg bg-card"
              >
                <div className="text-primary mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Serina */}
      <section className="py-14 sm:py-20 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-1 gap-3.5 sm:gap-4">
              {[
                { title: 'Curated Female Talent', text: 'A selective roster of elite runway models and dramatic actresses.' },
                { title: 'Corporate-Grade Management', text: 'Dedicated career guidance, chaperones, and strict SLA response.' },
                { title: 'Interactive 3D Comp Cards', text: 'Standardized digital and print sedcards engineered for casting speed.' },
                { title: 'Seamless Rights Clearance', text: 'Transparent licensing and buyout administration across global markets.' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 items-start p-4 sm:p-5 bg-white/8 rounded-2xl border border-white/15"
                >
                  <div className="bg-white/20 p-2 rounded-full mt-0.5 shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm sm:text-base">{item.title}</h5>
                    <p className="text-white/80 text-xs sm:text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[11px] uppercase tracking-[0.25em] text-platinum/80 block mb-3">
                Agency Advantage
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
                Why Industry Leaders <br />Choose Serina
              </h2>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-6 sm:mb-8 font-light">
                We understand the pace and rigor of international production. Our agency serves as a frictionless bridge between creative directors and talent.
              </p>
              <Link href="/booking">
                <Button
                  variant="outline"
                  className="h-12 px-8 rounded-full border-white bg-transparent text-white hover:bg-white hover:text-charcoal cursor-pointer"
                >
                  Initiate Casting Inquiry
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Leadership Section */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne block mb-2">
              Board &amp; Direction
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Executive Leadership</h2>
            <div className="w-20 h-0.5 bg-champagne mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {leadership.map((person, idx) => (
              <div key={idx} className="text-center group">
                <div className="aspect-[4/5] bg-card border border-border rounded-xl mb-5 sm:mb-6 overflow-hidden relative shadow-lg">
                  {person.image ? (
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full relative flex flex-col items-center justify-center p-8 bg-[radial-gradient(circle_at_top,rgba(166,48,91,0.18),transparent_65%)]">
                      <div className="w-24 h-24 rounded-full border border-champagne/40 bg-background/80 flex items-center justify-center mb-4">
                        <span className="font-heading text-3xl font-bold text-champagne">
                          {person.monogram}
                        </span>
                      </div>
                      <p className="font-jp text-lg tracking-[0.3em] text-foreground/85">
                        {person.jpName}
                      </p>
                      <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mt-2">
                        Serina Executive Board
                      </p>
                    </div>
                  )}
                </div>
                <h4 className="text-xl sm:text-2xl font-heading font-bold mb-1">{person.name}</h4>
                <p className="text-champagne text-xs font-semibold mb-2 sm:mb-3 uppercase tracking-[0.2em]">
                  {person.role}
                </p>
                <p className="text-muted-foreground text-sm px-2 sm:px-4 leading-relaxed">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Unified Agency Stats */}
      <section className="py-12 sm:py-20 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8">
            {AGENCY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-5 sm:p-8 bg-background rounded-2xl shadow-sm border border-border"
              >
                <div className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-1.5 sm:mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Closing CTA */}
      <section className="py-16 sm:py-24 lg:py-28 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mb-5 sm:mb-6">
            Partner with the Elite.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 font-light">
            Whether commissioning bespoke commercial talent or seeking dedicated career representation, we are here to elevate your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/booking" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 px-10 rounded-full text-sm uppercase tracking-widest cursor-pointer">
                Book Talent
              </Button>
            </Link>
            <Link href="/join" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-10 rounded-full text-sm uppercase tracking-widest cursor-pointer"
              >
                Join Our Roster
              </Button>
            </Link>
          </div>
          <div className="mt-12 pt-8 border-t border-border inline-block">
            <Link
              href="/contact"
              className="text-primary text-sm font-medium hover:underline inline-flex items-center justify-center gap-2"
            >
              Inquire about strategic partnerships <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
