"use client";

import { MousePointer2, CalendarCheck, UserCheck, CheckCircle } from "lucide-react";

const steps = [
  {
    title: "Choose Service",
    description: "Browse our extensive list of premium services and pick what you need.",
    icon: MousePointer2,
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
  },
  {
    title: "Book Slot",
    description: "Pick a date and time that fits your busy schedule effortlessly.",
    icon: CalendarCheck,
    color: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
  },
  {
    title: "Professional Visits",
    description: "Our verified professional arrives on time and gets right to work.",
    icon: UserCheck,
    color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
  },
  {
    title: "Get Work Done",
    description: "Relax while we handle the hard part. Pay only after you're satisfied.",
    icon: CheckCircle,
    color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">How It Works</h2>
          <p className="text-muted-foreground text-lg">
            Booking a professional service has never been this simple. Just 4 steps to a better home.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-12 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, idx) => (step && (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className={`h-24 w-24 rounded-full ${step.color} flex items-center justify-center mb-8 border-4 border-background shadow-xl transition-transform duration-500 group-hover:scale-110`}>
                  <step.icon className="h-10 w-10" />
                </div>
                <div className="bg-card p-8 rounded-2xl shadow-sm border group-hover:shadow-md transition-shadow">
                  <div className="text-sm font-bold text-muted-foreground/40 mb-2">STEP 0{idx + 1}</div>
                  <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            )))}
          </div>
        </div>
      </div>
    </section>
  );
}