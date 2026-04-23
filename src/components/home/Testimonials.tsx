
"use client";

import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Aditi Sharma",
    role: "Marketing Director",
    content: "The AC servicing was top-notch. The technician was professional, masked, and left the room cleaner than it was. Definitely recommending HomeDean!",
    rating: 5,
    avatar: "https://picsum.photos/seed/user1/100/100"
  },
  {
    name: "Rahul Mehra",
    role: "Software Engineer",
    content: "Used their Deep Cleaning service for my new apartment. The team spent 6 hours and every nook and corner was sparkling. Great value for money.",
    rating: 5,
    avatar: "https://picsum.photos/seed/user2/100/100"
  },
  {
    name: "Priyanka Gupta",
    role: "Home Maker",
    content: "The maid service is very reliable. I appreciate that they take background checks seriously. It's much safer than hiring someone randomly.",
    rating: 4,
    avatar: "https://picsum.photos/seed/user3/100/100"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />
            ))}
            <span className="ml-2 font-bold text-lg">4.9/5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-background p-10 rounded-3xl relative hover-lift">
              <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/5" />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-lg text-foreground italic mb-8 leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={t.avatar} />
                  <AvatarFallback>{t.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-primary">{t.name}</h4>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
