
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Wind, Waves, Droplets, Zap, Sparkles, Trash2, Bath, UserCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    id: "ac-service",
    name: "AC Service",
    description: "Experience the gold standard in climate comfort with our specialized precision maintenance.",
    icon: Wind,
    badge: "Most Booked",
    imageKey: "ac-service"
  },
  {
    id: "washing-machine",
    name: "Washing Machine Service",
    description: "Expert repair for fully automatic and semi-automatic machines.",
    icon: Waves,
    imageKey: "washing-machine"
  },
  {
    id: "plumbing",
    name: "Plumbing",
    description: "Quick and reliable plumbing solutions for leaks, fittings, and repairs.",
    icon: Droplets,
    imageKey: "plumbing"
  },
  {
    id: "electrical",
    name: "Electrical",
    description: "Certified electricians for safe and efficient service.",
    icon: Zap,
    imageKey: "electrical"
  },
  {
    id: "deep-cleaning",
    name: "House Deep Cleaning",
    description: "Complete home sanitization with premium equipment.",
    icon: Sparkles,
    imageKey: "deep-cleaning"
  },
  {
    id: "water-tank",
    name: "Water Tank Cleaning",
    description: "Multi-stage hygienic cleaning for underground and overhead tanks.",
    icon: Trash2,
    imageKey: "tank-cleaning"
  },
  {
    id: "washroom-cleaning",
    name: "Washroom Cleaning",
    description: "Deep scrubbing and disinfection of bathrooms and toilets.",
    icon: Bath,
    imageKey: "washroom-cleaning"
  },
  {
    id: "maid-service",
    name: "Maid Services",
    description: "Verified and reliable help for daily household chores.",
    icon: UserCheck,
    imageKey: "maid-service"
  }
];

export function FeaturedServices() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16">
          <div className="max-w-2xl mb-6 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Our Premium Services</h2>
            <p className="text-muted-foreground text-lg">
              Every HomeDean service is executed by verified professionals who undergo rigorous background checks and quality training.
            </p>
          </div>
          <Link href="/book">
            <Button variant="link" className="text-primary font-semibold text-lg hover:text-secondary p-0">
              View All Services &rarr;
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const imageData = PlaceHolderImages.find(img => img.id === service.imageKey);
            const Icon = service.icon;
            
            return (
              <Card key={service.id} className="group overflow-hidden border-none shadow-lg hover-lift bg-card">
                <div className="relative h-56 w-full overflow-hidden">
                  {service.badge && (
                    <Badge className="absolute top-4 left-4 z-10 bg-secondary text-primary font-bold px-3 py-1 border-none shadow-md">
                      {service.badge}
                    </Badge>
                  )}
                  <Image 
                    src={imageData?.imageUrl || 'https://picsum.photos/600/400'}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={imageData?.imageHint || "home service"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="bg-card/90 backdrop-blur-md p-2 rounded-lg shadow-sm">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>
                  <Link href={`/book?service=${service.id}`} className="block">
                    <Button className="w-full rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all font-bold h-12">
                      Book Service
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
