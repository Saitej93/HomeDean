
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Loader2, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

const services = [
  "AC Service",
  "Washing Machine Service",
  "Plumbing",
  "Electrical",
  "House Deep Cleaning",
  "Water Tank Cleaning",
  "Washroom Cleaning",
  "Maid Services"
];

export default function BookingPage() {
  const [date, setDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    address: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      toast({ title: "Date required", description: "Please select a preferred date for the service.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    // Construct WhatsApp message
    const message = `*New Service Booking - HomeDean*%0A%0A` +
      `*Customer:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Service:* ${formData.service}%0A` +
      `*Date:* ${format(date, 'PPP')}%0A` +
      `*Address:* ${formData.address}`;

    const whatsappUrl = `https://wa.me/919603218571?text=${message}`;

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    setIsSubmitting(false);
    setIsSuccess(true);
    toast({ title: "Booking Details Sent!", description: "Check WhatsApp to complete the confirmation." });
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-muted/30">
        <Navbar />
        <div className="container mx-auto px-6 py-32 flex justify-center">
          <Card className="max-w-md w-full text-center p-8 shadow-2xl border-none">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold text-primary mb-4">Request Received!</CardTitle>
            <CardDescription className="text-lg mb-8">
              Thank you for choosing HomeDean. We have prepared your booking request for {format(date!, 'PPP')}. Please click "Send" on WhatsApp if the message hasn't been sent.
            </CardDescription>
            <Button className="w-full h-12 rounded-full" onClick={() => window.location.href = '/'}>
              Return Home
            </Button>
          </Card>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="container mx-auto px-6 py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4">Book Your Premium Service</h1>
            <p className="text-muted-foreground text-lg">Experience comfort and quality with our verified professionals.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="shadow-xl border-none">
                <CardHeader>
                  <CardTitle>Customer Details</CardTitle>
                  <CardDescription>Tell us where and when you need the service.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                          id="name" 
                          placeholder="John Doe" 
                          required 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          placeholder="+91 9603218571" 
                          required 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="saitej86028@gmail.com" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Select Service</Label>
                        <Select 
                          required 
                          onValueChange={(val) => setFormData({...formData, service: val})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map(s => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Preferred Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                              disabled={(date) => date < new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Service Address</Label>
                      <Textarea 
                        id="address" 
                        placeholder="Enter your full home address" 
                        className="min-h-[100px]" 
                        required 
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                      />
                    </div>

                    <Button type="submit" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 rounded-xl" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Processing Booking...
                        </>
                      ) : (
                        "Confirm Booking"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-primary text-white border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white">Why HomeDean?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-white/80">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    <p>Police verified & background checked professionals.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    <p>On-time arrival guarantee or service for free.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    <p>Transparent pricing with no hidden charges.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    <p>30-day post-service guarantee.</p>
                  </div>
                </CardContent>
              </Card>

              <div className="p-6 bg-white rounded-xl shadow-sm border">
                <h4 className="font-bold mb-2">Need Help?</h4>
                <p className="text-sm text-muted-foreground mb-4">Our support team is available 24/7 to assist with your booking.</p>
                <Button variant="link" className="p-0 h-auto font-bold text-primary">Call +91 9603218571</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <Toaster />
    </main>
  );
}
