"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ContactSection() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent!",
      description: "We'll get back to you within 2 hours.",
    });
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-8 leading-tight">
              Get in Touch with <br />Our Support Team
            </h2>
            <p className="text-muted-foreground text-lg mb-12">
              Have questions about our services or need a customized quote? 
              Our team is ready to assist you in making your home comfortable.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="h-14 w-14 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Phone</h4>
                  <p className="text-muted-foreground">+91 9603218571</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="h-14 w-14 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Email</h4>
                  <p className="text-muted-foreground">saitej86028@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="h-14 w-14 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Office</h4>
                  <p className="text-muted-foreground">
                    Walking Lakeview Park, Hafeezpet,<br />
                    Hyderabad, Telangana - 500049
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-none shadow-2xl rounded-3xl overflow-hidden glass-card">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl font-bold mb-8 text-primary">Request a Call Back</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold ml-1">Full Name</label>
                    <Input placeholder="John Doe" className="h-12 bg-white/50" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold ml-1">Phone Number</label>
                    <Input placeholder="+91 9603218571" className="h-12 bg-white/50" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold ml-1">Service Needed</label>
                  <Input placeholder="e.g. AC Deep Cleaning" className="h-12 bg-white/50" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold ml-1">Message</label>
                  <Textarea placeholder="Tell us more about your requirement..." className="min-h-[120px] bg-white/50" />
                </div>
                <Button type="submit" className="w-full h-14 rounded-xl bg-primary text-white text-lg font-bold shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2">
                  Send Message <Send className="h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
