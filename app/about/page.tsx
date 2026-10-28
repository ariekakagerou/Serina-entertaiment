import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Target, 
  Globe, 
  Users, 
  Briefcase, 
  Award, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Handshake
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  const heroImage = "/serina_about_hero.png"; // Using the moved image from public folder

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-background text-foreground">
      {/* 1. Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Serina Entertainment Atmosphere"
            fill
            sizes="100vw"
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Elegance in Motion. <br />
            <span className="text-primary">Excellence in Representation.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Serina Entertainment: Redefining the standard of female talent management with Japanese-inspired precision.
          </p>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">
                The Serina Identity
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Serina Entertainment is a premier, female-only talent agency based at the intersection of modern luxury and professional excellence. We specialize in the curation and management of exceptional models and actresses who embody sophisticated elegance and international appeal.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our approach combines meticulous Japanese-inspired discipline with a forward-thinking global perspective, ensuring our talents are not just seen, but remembered. We represent a new era of corporate talent management—where artistry meets industry with uncompromising standards.
                </p>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10" />
              <div className="bg-secondary w-full h-full flex items-center justify-center p-12">
                 <div className="text-center border border-primary/20 p-8 rounded-xl backdrop-blur-sm">
                    <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                    <p className="font-heading text-2xl italic">"Artistry meets Industry."</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & 4. Vision */}
      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-background p-10 rounded-2xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower exceptional female talent through world-class management, bridging the gap between artistic vision and commercial excellence. We are committed to fostering careers that transcend borders and define industry standards.
              </p>
            </div>
            <div className="bg-background p-10 rounded-2xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To build a global ecosystem where premium talent and prestigious brands converge, setting a new international benchmark for luxury representation. We envision Serina as the global gold standard for professional female entertainment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Our Core Values</h2>
            <div className="w-20 h-1 bg-primary mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Excellence", 
                desc: "Pursuing the highest standards in every campaign and collaboration.",
                icon: <Award className="w-6 h-6" />
              },
              { 
                title: "Integrity", 
                desc: "Building relationships on a foundation of transparency and mutual trust.",
                icon: <ShieldCheck className="w-6 h-6" />
              },
              { 
                title: "Professionalism", 
                desc: "Maintaining a rigorous corporate identity in the world of entertainment.",
                icon: <Briefcase className="w-6 h-6" />
              },
              { 
                title: "Creativity", 
                desc: "Fostering innovative expressions that resonate with global audiences.",
                icon: <Sparkles className="w-6 h-6" />
              },
              { 
                title: "Partnership", 
                desc: "Cultivating long-term success through seamless, strategic alliances.",
                icon: <Handshake className="w-6 h-6" />
              },
              { 
                title: "Opportunity", 
                desc: "Creating sustainable paths for growth and international exposure.",
                icon: <TrendingUp className="w-6 h-6" />
              },
            ].map((value, idx) => (
              <div key={idx} className="group p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg bg-background">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Serina */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-1 gap-6">
              {[
                { title: "Curated Female Talent", text: "A focused roster of elite models and actresses." },
                { title: "Professional Management", text: "Dedicated career guidance and corporate-grade handling." },
                { title: "Casting-Ready Profiles", text: "Standardized, high-quality portfolios optimized for production needs." },
                { title: "Seamless Collaboration", text: "A streamlined approach to booking and project management." },
                { title: "Premium Representation", text: "Aligning talent with the world's most prestigious brands." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="bg-white/20 p-2 rounded-full mt-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg">{item.title}</h5>
                    <p className="text-white/70 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">
                Why Industry Leaders <br />Choose Serina
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                We understand the complexities of international production and brand alignment. Our agency provides a frictionless bridge between talent and client, ensuring that every engagement is handled with the utmost professional rigor.
              </p>
              <Button variant="outline" className="h-12 px-8 border-white text-white hover:bg-white hover:text-primary">
                Download Agency Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Leadership Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Executive Leadership</h2>
            <div className="w-20 h-1 bg-primary mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                name: "Serina Tanaka", 
                role: "Founder & Managing Director", 
                bio: "A visionary leader with over 15 years in international luxury management and talent development.",
                image: "/serina_founder.png"
              },
              { 
                name: "Kenji Sato", 
                role: "Talent Director", 
                bio: "Expert in scouting and developing the next generation of cinematic talent with a focus on global appeal.",
                image: null
              },
              { 
                name: "Elena Rossi", 
                role: "Creative Partnerships Lead", 
                bio: "Bridging the gap between global brands and artistic storytelling through strategic collaborations.",
                image: null
              },
            ].map((person, idx) => (
              <div key={idx} className="text-center">
                <div className="aspect-[4/5] bg-secondary rounded-2xl mb-6 overflow-hidden relative group">
                  {person.image ? (
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                      <Users className="w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium">View Portfolio</span>
                  </div>
                </div>
                <h4 className="text-2xl font-heading font-bold mb-1">{person.name}</h4>
                <p className="text-primary text-sm font-medium mb-4 uppercase tracking-widest">{person.role}</p>
                <p className="text-muted-foreground text-sm px-4">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Company Stats */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Talents Represented", value: "150+" },
              { label: "Campaigns Completed", value: "500+" },
              { label: "Partner Brands", value: "80+" },
              { label: "Production Collaborations", value: "120+" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-8 bg-background rounded-2xl shadow-sm border border-border">
                <div className="font-heading text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Closing CTA */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-5xl md:text-6xl font-bold mb-8">
            Partner with the Elite.
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Whether you are looking for exceptional talent for your next campaign or seeking professional representation, we are here to elevate your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="h-14 px-12 rounded-full text-lg">
                Book Talent
              </Button>
            </Link>
            <Link href="/join">
              <Button size="lg" variant="outline" className="h-14 px-12 rounded-full text-lg">
                Join Our Roster
              </Button>
            </Link>
          </div>
          <div className="mt-16 pt-8 border-t border-border inline-block">
             <Link href="/contact" className="text-primary font-medium hover:underline flex items-center justify-center gap-2">
                Inquire about strategic partnerships <ArrowRight className="w-4 h-4" />
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
