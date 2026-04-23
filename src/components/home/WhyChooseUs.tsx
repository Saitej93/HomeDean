
"use client";

import { ShieldCheck, Clock, CircleDollarSign, Headset, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Elite Professionals",
    description: "Every partner undergoes a rigorous multi-stage background check and skill audit.",
    icon: ShieldCheck
  },
  {
    title: "Precision Timing",
    description: "We respect your schedule with a zero-delay guarantee for all appointments.",
    icon: Clock
  },
  {
    title: "Transparent Value",
    description: "Pre-verified pricing models with detailed breakdowns—luxury service without the guesswork.",
    icon: CircleDollarSign
  },
  {
    title: "Concierge Support",
    description: "A dedicated support team is at your service 24/7 to ensure complete satisfaction.",
    icon: Headset
  },
  {
    title: "Service Guarantee",
    description: "Our work is backed by an industry-leading 30-day post-service quality assurance.",
    icon: CheckCircle2
  }
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative blurred circle */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-none hover:bg-primary/20 dark:bg-primary/20 dark:text-primary">
            The HomeDean Distinction
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">Why Trust HomeDean?</h2>
          <p className="text-muted-foreground text-lg">
            We are redefining the industry with an uncompromising focus on professional ethics, precision technology, and superior delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 transition-all hover:bg-card rounded-2xl group">
              <div className="h-16 w-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
