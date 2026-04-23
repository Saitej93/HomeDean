
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateServiceDescription } from "@/ai/flows/generate-service-descriptions";
import { generateServiceImage } from "@/ai/flows/generate-service-image";
import { Sparkles, Loader2, Copy, Check, Image as ImageIcon, Download, Users, Briefcase, Phone, Mail, MapPin, BadgeCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export default function AdminPage() {
  const { toast } = useToast();
  const db = useFirestore();
  
  // Description State
  const [serviceName, setServiceName] = useState("");
  const [features, setFeatures] = useState("");
  const [isDescLoading, setIsDescLoading] = useState(false);
  const [descResult, setDescResult] = useState("");
  const [descCopied, setDescCopied] = useState(false);

  // Image State
  const [imagePrompt, setImagePrompt] = useState(`Create a high-end, ultra-realistic 3D advertisement render of a modern wall-mounted air conditioner. 🧊 Product Focus: Only the AC unit should be visible. Design: sleek, minimal, futuristic. Finish: glossy white with subtle reflections. Edges: smooth, premium curved design. Add a soft LED indicator light. ❄️ Cooling Effect: Luxurious cool blue airflow coming out of the AC. Airflow should look smooth, glowing, and elegant. Add subtle mist and tiny glowing particles. 🎨 Background: clean, minimal gradient (white to light blue/royal blue fade). No clutter. Add a soft shadow. 💡 Lighting: Studio lighting, soft highlights on edges, balanced reflections. 📸 Angle: Slight angled perspective. in the style of luxury product advertising, minimalism, high-end commercial photography, soft shadows, cinematic lighting.`);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [imageResult, setImageResult] = useState("");

  // Customers Data
  const customersQuery = useMemoFirebase(() => collection(db, "users"), [db]);
  const { data: customers, isLoading: isCustomersLoading } = useCollection(customersQuery);

  // Technicians Data
  const techniciansQuery = useMemoFirebase(() => collection(db, "technicians"), [db]);
  const { data: technicians, isLoading: isTechniciansLoading } = useCollection(techniciansQuery);

  const handleGenerateDescription = async () => {
    if (!serviceName) {
      toast({ title: "Error", description: "Service name is required.", variant: "destructive" });
      return;
    }

    setIsDescLoading(true);
    try {
      const keyFeatures = features ? features.split(",").map(f => f.trim()) : [];
      const { description } = await generateServiceDescription({
        serviceName,
        keyFeatures,
        targetAudience: ["Urban households", "Working professionals"]
      });
      setDescResult(description);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to generate description.", variant: "destructive" });
    } finally {
      setIsDescLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!imagePrompt) {
      toast({ title: "Error", description: "Image prompt is required.", variant: "destructive" });
      return;
    }

    setIsImageLoading(true);
    try {
      const { imageUrl } = await generateServiceImage({ prompt: imagePrompt });
      setImageResult(imageUrl);
      toast({ title: "Success", description: "Visual advertisement generated successfully." });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to generate image. Please try again.", variant: "destructive" });
    } finally {
      setIsImageLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(descResult);
    setDescCopied(true);
    setTimeout(() => setDescCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col p-6 md:p-12">
      <header className="max-w-7xl mx-auto w-full mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tighter">HomeDean Admin</h1>
          <p className="text-muted-foreground">Premium Brand & Network Console</p>
        </div>
        <Link href="/">
          <Button variant="outline" className="rounded-full px-6">Back to Website</Button>
        </Link>
      </header>

      <main className="max-w-7xl mx-auto w-full">
        <Tabs defaultValue="copy" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-full shadow-sm border h-12 flex-wrap md:flex-nowrap">
            <TabsTrigger value="copy" className="rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Sparkles className="h-4 w-4 mr-2" />
              AI Copywriter
            </TabsTrigger>
            <TabsTrigger value="visuals" className="rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
              <ImageIcon className="h-4 w-4 mr-2" />
              AI Visuals
            </TabsTrigger>
            <TabsTrigger value="customers" className="rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Customers
            </TabsTrigger>
            <TabsTrigger value="technicians" className="rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Briefcase className="h-4 w-4 mr-2" />
              Technicians
            </TabsTrigger>
          </TabsList>

          <TabsContent value="copy" className="grid grid-cols-1 md:grid-cols-2 gap-8 outline-none">
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle>Content Engine</CardTitle>
                <CardDescription>Generate premium marketing descriptions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="service">Service Name</Label>
                  <Input 
                    id="service" 
                    placeholder="e.g. Premium Bathroom Sanitzation" 
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="features">Key Features (Comma separated)</Label>
                  <Input 
                    id="features" 
                    placeholder="e.g. 5-step process, germ-free, eco-friendly" 
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-primary h-12 rounded-xl" 
                  onClick={handleGenerateDescription}
                  disabled={isDescLoading}
                >
                  {isDescLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate Brand Blurb
                </Button>
              </CardFooter>
            </Card>

            <Card className="shadow-xl border-none flex flex-col min-h-[400px]">
              <CardHeader>
                <CardTitle>Generated Copy</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 bg-muted/50 p-8 rounded-2xl m-6 border border-dashed flex flex-col justify-center">
                {descResult ? (
                  <p className="text-lg leading-relaxed text-foreground whitespace-pre-wrap font-medium">
                    {descResult}
                  </p>
                ) : (
                  <p className="text-muted-foreground italic text-center">
                    Premium content will appear here...
                  </p>
                )}
              </CardContent>
              <CardFooter>
                {descResult && (
                  <Button 
                    variant="outline" 
                    className="w-full h-12 rounded-xl flex items-center gap-2" 
                    onClick={copyToClipboard}
                  >
                    {descCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    {descCopied ? "Copied to clipboard!" : "Copy Copy"}
                  </Button>
                )}
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="visuals" className="grid grid-cols-1 md:grid-cols-2 gap-8 outline-none">
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle>Imagen 4 Visual Studio</CardTitle>
                <CardDescription>Generate ultra-realistic ₹1 Crore brand visuals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="image-prompt">Visual Direction & Prompt</Label>
                  <Textarea 
                    id="image-prompt" 
                    className="min-h-[250px] leading-relaxed" 
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-primary h-12 rounded-xl" 
                  onClick={handleGenerateImage}
                  disabled={isImageLoading}
                >
                  {isImageLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImageIcon className="mr-2 h-4 w-4" />}
                  Render High-End Ad Visual
                </Button>
              </CardFooter>
            </Card>

            <Card className="shadow-xl border-none flex flex-col min-h-[500px] overflow-hidden">
              <CardHeader>
                <CardTitle>Production Preview</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 relative bg-black/5 flex items-center justify-center p-0 overflow-hidden">
                {imageResult ? (
                  <div className="relative w-full h-full group">
                    <Image 
                      src={imageResult} 
                      alt="Generated Visual" 
                      fill 
                      className="object-contain"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                       <Button asChild variant="secondary" className="rounded-full">
                          <a href={imageResult} download="homedean-ad-visual.png">
                            <Download className="h-4 w-4 mr-2" />
                            Download 4K
                          </a>
                       </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <ImageIcon className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground italic">
                      Your high-end visual asset will render here...
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers" className="outline-none">
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle>Verified Customers</CardTitle>
                <CardDescription>Members of the HomeDean elite network</CardDescription>
              </CardHeader>
              <CardContent>
                {isCustomersLoading ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground italic">Accessing database records...</p>
                  </div>
                ) : customers && customers.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {customers.map((customer) => (
                      <Card key={customer.id} className="bg-muted/30 border-none shadow-sm group hover:bg-white transition-colors">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                              <Users className="h-6 w-6 text-primary group-hover:text-white" />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg">{customer.firstName} {customer.lastName}</h3>
                              <p className="text-sm text-muted-foreground">{customer.email}</p>
                            </div>
                          </div>
                          <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>{customer.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span className="truncate">{customer.city || "N/A"}, {customer.state || ""}</span>
                            </div>
                            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                                <BadgeCheck className="h-3 w-3 mr-1" /> Verified Member
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <p className="text-muted-foreground italic">No customers registered yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technicians" className="outline-none">
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle>Technician Applications</CardTitle>
                <CardDescription>Review and manage partner applications from skilled professionals</CardDescription>
              </CardHeader>
              <CardContent>
                {isTechniciansLoading ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground italic">Loading partner pool...</p>
                  </div>
                ) : technicians && technicians.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {technicians.map((tech) => (
                      <Card key={tech.id} className="bg-muted/30 border-none shadow-sm relative overflow-hidden group hover:bg-white transition-colors">
                        <div className="absolute top-0 right-0 p-4">
                            <Badge className={
                                tech.status === 'verified' ? 'bg-green-500' : 
                                tech.status === 'rejected' ? 'bg-red-500' : 'bg-orange-500'
                            }>
                                {tech.status?.toUpperCase() || 'PENDING'}
                            </Badge>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4 mb-6">
                            <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                              <Briefcase className="h-7 w-7 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg">{tech.name}</h3>
                              <p className="text-sm font-semibold text-primary/70">{tech.skill}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>{tech.phone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <span>{tech.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{tech.city}</span>
                            </div>
                          </div>

                          <div className="bg-muted/50 p-4 rounded-xl text-sm italic text-muted-foreground mb-4 line-clamp-3">
                            "{tech.description || 'No bio provided'}"
                          </div>

                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Exp: <span className="font-bold text-foreground">{tech.experience}</span></span>
                            <span>Applied: {tech.appliedAt ? new Date(tech.appliedAt).toLocaleDateString() : 'N/A'}</span>
                          </div>
                        </CardContent>
                        <CardFooter className="bg-primary/5 p-4 flex gap-3">
                            <Button size="sm" variant="outline" className="flex-1 rounded-full text-xs">View Details</Button>
                            <Button size="sm" className="flex-1 rounded-full text-xs bg-green-600 hover:bg-green-700">Verify</Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <Briefcase className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground italic">No technicians have applied yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Toaster />
    </div>
  );
}
