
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
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, CheckCircle2, Wallet, CalendarClock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { useFirestore } from "@/firebase";
import { collection, addDoc } from "firebase/firestore";

const skills = [
  "AC Technician",
  "Electrician",
  "Plumber",
  "Cleaning Professional",
  "Appliance Repair Expert",
  "Painter",
  "Carpenter",
  "Pest Control Expert"
];

export default function BecomePartnerPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    skill: "",
    experience: "",
    city: "",
    description: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Save to Database
      await addDoc(collection(db, "technicians"), {
        ...formData,
        status: "pending",
        appliedAt: new Date().toISOString()
      });

      // 2. Prepare WhatsApp Fallback
      const message = `*New Partner Application - HomeDean*%0A%0A` +
        `*Name:* ${formData.name}%0A` +
        `*Phone:* ${formData.phone}%0A` +
        `*Email:* ${formData.email}%0A` +
        `*Skill:* ${formData.skill}%0A` +
        `*Experience:* ${formData.experience}%0A` +
        `*City:* ${formData.city}%0A` +
        `*Bio:* ${formData.description}`;

      const whatsappUrl = `https://wa.me/919603218571?text=${message}`;
      
      // We open WhatsApp as a secondary confirmation step
      window.open(whatsappUrl, "_blank");

      setIsSuccess(true);
      toast({ title: "Profile Secured", description: "Your application is now in our database." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to submit. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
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
            <CardTitle className="text-3xl font-bold text-primary mb-4">Welcome Aboard!</CardTitle>
            <CardDescription className="text-lg mb-8">
              Your partner application has been recorded in our system. Our recruitment team will review your profile shortly.
            </CardDescription>
            <Button className="w-full h-12 rounded-full" onClick={() => window.location.href = '/'}>
              Back to Home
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
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">Be a HomeDean Hero</h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Join India's most premium service marketplace. High earnings, respect, and professional growth guaranteed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-primary/10">
                <div className="h-12 w-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Steady Income</h3>
                <p className="text-sm text-muted-foreground">Get bookings daily and earn up to ₹6,00,000 per year with consistent performance.</p>
              </div>

              <div className="p-6 bg-white rounded-2xl shadow-sm border border-primary/10">
                <div className="h-12 w-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                  <CalendarClock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Flexible Hours</h3>
                <p className="text-sm text-muted-foreground">Work only when you want. Set your availability through our dedicated partner app.</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <Card className="shadow-2xl border-none overflow-hidden">
                <div className="bg-primary px-8 py-6 text-white">
                  <h2 className="text-2xl font-bold">Partner Registration Form</h2>
                  <p className="text-white/70">Complete your profile to start receiving bookings.</p>
                </div>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="t-name">Full Name</Label>
                        <Input 
                          id="t-name" 
                          placeholder="Saitej Dean" 
                          required 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="t-phone">Phone Number</Label>
                        <Input 
                          id="t-phone" 
                          placeholder="+91 9603218571" 
                          required 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="t-email">Email Address</Label>
                        <Input 
                          id="t-email" 
                          type="email" 
                          placeholder="saitej86028@gmail.com" 
                          required 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Primary Skill</Label>
                        <Select 
                          required 
                          onValueChange={(val) => setFormData({...formData, skill: val})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select your trade" />
                          </SelectTrigger>
                          <SelectContent>
                            {skills.map(skill => (
                              <SelectItem key={skill} value={skill}>
                                {skill}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="t-exp">Years of Experience</Label>
                        <Select 
                          required 
                          onValueChange={(val) => setFormData({...formData, experience: val})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0-1 Year">0-1 Year</SelectItem>
                            <SelectItem value="1-3 Years">1-3 Years</SelectItem>
                            <SelectItem value="3-5 Years">3-5 Years</SelectItem>
                            <SelectItem value="5+ Years">5+ Years</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="t-city">Current City</Label>
                        <Input 
                          id="t-city" 
                          placeholder="e.g. New Delhi" 
                          required 
                          value={formData.city}
                          onChange={(e) => setFormData({...formData, city: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="t-desc">Describe your experience & certifications</Label>
                      <Textarea 
                        id="t-desc" 
                        placeholder="Tell us about your previous work and any certifications you hold..." 
                        className="min-h-[120px]" 
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>

                    <div className="flex items-start space-x-3 bg-muted/50 p-4 rounded-xl">
                      <Checkbox id="terms" className="mt-1" required />
                      <Label htmlFor="terms" className="text-sm font-normal leading-relaxed">
                        I confirm that all details provided are true. I understand that HomeDean will conduct a mandatory police background check and skill verification test.
                      </Label>
                    </div>

                    <Button type="submit" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 rounded-xl shadow-lg" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting Profile...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <Toaster />
    </main>
  );
}
