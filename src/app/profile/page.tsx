
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useUser, useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Loader2, User, Mail, Phone, Calendar, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const userDocRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return doc(db, "users", user.uid);
  }, [db, user?.uid]);

  const { data: profile, isLoading: isProfileLoading } = useDoc(userDocRef);

  if (isUserLoading || isProfileLoading) {
    return (
      <main className="min-h-screen bg-muted/30">
        <Navbar />
        <div className="container mx-auto px-6 py-32 flex flex-col items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground italic font-medium">Retrieving your secure profile...</p>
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
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center border-4 border-white shadow-xl">
              <User className="h-16 w-16 text-primary" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold text-primary mb-2">
                {profile?.firstName} {profile?.lastName}
              </h1>
              <p className="text-muted-foreground text-lg">HomeDean Premium Member</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <Card className="shadow-2xl border-none overflow-hidden">
                <CardHeader className="bg-primary text-white">
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription className="text-white/70">Verified details in your HomeDean profile</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="h-12 w-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Email Address</p>
                      <p className="text-xl font-medium">{profile?.email || user?.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="h-12 w-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Phone Number</p>
                      <p className="text-xl font-medium">{profile?.phone || "Not provided"}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="h-12 w-12 bg-muted rounded-xl flex items-center justify-center shrink-0">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Member Since</p>
                      <p className="text-xl font-medium">
                        {profile?.registrationDate ? new Date(profile.registrationDate).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : "N/A"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-white border-none shadow-xl p-8">
                <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5" /> Default Address
                </h3>
                {profile?.addressLine1 ? (
                  <div className="text-muted-foreground leading-relaxed">
                    <p>{profile.addressLine1}</p>
                    {profile.addressLine2 && <p>{profile.addressLine2}</p>}
                    <p>{profile.city}, {profile.state} {profile.postalCode}</p>
                  </div>
                ) : (
                  <p className="text-muted-foreground italic text-sm">No primary address saved. You can add one during your next booking.</p>
                )}
              </Card>

              <Card className="bg-secondary/10 border-none shadow-sm p-6">
                <h4 className="font-bold text-primary mb-2">Secure Storage</h4>
                <p className="text-sm text-muted-foreground">
                  Your data is encrypted and stored according to global privacy standards. Only authorized personnel can access service-related information.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
