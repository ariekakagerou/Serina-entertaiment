import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative h-[90vh] w-full overflow-hidden bg-background">
      {/* Background Placeholder - In a real app, this would be a premium video or image */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center" />
      
      <div className="container relative z-20 mx-auto px-4 h-full flex flex-col justify-center">
        <div className="max-w-3xl animate-fade-in">
          <span className="text-primary font-semibold tracking-widest uppercase mb-4 block">Premium Agency</span>
          <h1 className="text-6xl md:text-8xl font-heading font-bold text-foreground mb-6 leading-tight">
            Defining <span className="text-primary italic">Elegance</span> in Motion
          </h1>
          <p className="text-foreground/80 text-xl mb-8 max-w-xl">
            Serina Entertainment is a boutique agency dedicated to managing the most talented female models and actresses with a modern Japanese-inspired aesthetic.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/talents">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-8">
                View Directory
              </Button>
            </Link>
            <Link href="/join">
              <Button size="lg" variant="outline" className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8">
                Join Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-px h-20 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </div>
  );
}
