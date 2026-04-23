
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export function PartnerCTA() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 skew-x-12 transform translate-x-1/2"></div>
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Join HomeDean as a <span className="text-secondary">Service Partner</span>
            </h2>
            <p className="text-white/80 text-lg mb-12 max-w-xl">
              Are you a skilled technician? Partner with India's most trusted home services brand. 
              Earn a competitive salary, choose your own hours, and grow your professional career with us.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">High Earnings</h4>
                  <p className="text-white/60 text-sm">Earn up to ₹50,000+ per month based on your skills.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Briefcase className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Flexible Work</h4>
                  <p className="text-white/60 text-sm">Be your own boss. Accept bookings as per your schedule.</p>
                </div>
              </div>
            </div>

            <Link href="/become-partner">
              <Button size="lg" className="bg-secondary text-primary hover:bg-white font-bold h-14 px-8 rounded-xl shadow-xl hover-lift">
                Register as Technician <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="relative">
            <Card className="glass-card border-none text-primary p-8 md:p-12 rounded-3xl shadow-2xl">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-16 w-16 bg-primary rounded-2xl flex items-center justify-center">
                    <ShieldCheck className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Verified Partner</h3>
                    <p className="text-muted-foreground font-medium">Join 5000+ happy experts</p>
                  </div>
                </div>

                <ul className="space-y-6">
                  <li className="flex items-center gap-4 text-lg">
                    <div className="h-2 w-2 bg-secondary rounded-full" />
                    <span>Free professional training sessions</span>
                  </li>
                  <li className="flex items-center gap-4 text-lg">
                    <div className="h-2 w-2 bg-secondary rounded-full" />
                    <span>Insurance coverage for all jobs</span>
                  </li>
                  <li className="flex items-center gap-4 text-lg">
                    <div className="h-2 w-2 bg-secondary rounded-full" />
                    <span>Weekly payouts directly to bank</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
