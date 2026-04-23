
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShieldCheck } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.6)), url('${heroImage?.imageUrl}')` }}
        data-ai-hint="luxury cleaning"
      />

      <div className="container relative z-10 px-6 mx-auto text-center animate-fade-in">
        <div className="flex justify-center mb-6">
          <Badge className="bg-secondary/20 text-secondary border-secondary/30 px-4 py-1.5 rounded-full backdrop-blur-md flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
            <ShieldCheck className="h-4 w-4" /> HomeDean Certified Excellence
          </Badge>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tight">
          Redefining Comfort <br />
          <span className="text-secondary">Through Precision & Trust</span>
        </h1>
        <p className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 font-medium">
          The elite choice for India's most discerning households. Experience meticulous care from certified HomeDean experts, delivered with our signature gold standard.
        </p>

        <div className="max-w-3xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
            </div>
            <Input 
              type="text"
              placeholder="How can HomeDean elevate your home today?"
              className="w-full h-20 pl-16 pr-6 text-xl rounded-full shadow-2xl border-none focus-visible:ring-2 focus-visible:ring-secondary glass-card text-foreground"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/book">
            <Button size="lg" className="rounded-full px-12 h-16 text-xl bg-secondary hover:bg-secondary/90 text-primary font-extrabold shadow-2xl hover-lift">
              Secure Your Slot
            </Button>
          </Link>
          <Link href="#services">
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-xl text-white border-white/40 hover:bg-white/10 backdrop-blur-md font-bold">
              Explore Excellence
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
    </section>
  );
}
