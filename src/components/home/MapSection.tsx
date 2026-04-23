"use client";

import { Card } from "@/components/ui/card";

export function MapSection() {
  const address = "Walking Lakeview Park, Hafeezpet, 500049";
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Our Presence</h2>
          <p className="text-muted-foreground text-lg">Visit us at our central office for partnership discussions and support.</p>
        </div>
        <Card className="w-full h-[450px] overflow-hidden border-none shadow-2xl rounded-3xl">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="HomeDean Office Location"
            className="grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-700"
          ></iframe>
        </Card>
      </div>
    </section>
  );
}
