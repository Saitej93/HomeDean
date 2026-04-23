
"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-bold tracking-tighter">HomeDean</span>
            </Link>
            <p className="text-white/60 leading-relaxed mb-8">
              HomeDean is India's premium marketplace for home services. We provide verified professionals for all your household needs, ensuring quality, trust, and luxury at your doorstep.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-white/60 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#services" className="text-white/60 hover:text-white transition-colors">Our Services</Link></li>
              <li><Link href="/become-partner" className="text-white/60 hover:text-white transition-colors font-bold text-secondary">Become a Partner</Link></li>
              <li><Link href="#contact" className="text-white/60 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/admin" className="text-white/60 hover:text-white transition-colors">Admin Tools</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Services</h4>
            <ul className="space-y-4">
              <li><Link href="/book?service=ac-service" className="text-white/60 hover:text-white transition-colors">AC Service</Link></li>
              <li><Link href="/book?service=deep-cleaning" className="text-white/60 hover:text-white transition-colors">House Deep Cleaning</Link></li>
              <li><Link href="/book?service=plumbing" className="text-white/60 hover:text-white transition-colors">Plumbing & Electrical</Link></li>
              <li><Link href="/book?service=washing-machine" className="text-white/60 hover:text-white transition-colors">Appliance Repair</Link></li>
              <li><Link href="/book?service=maid-service" className="text-white/60 hover:text-white transition-colors">Maid Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Newsletter</h4>
            <p className="text-white/60 mb-6">Subscribe to get latest updates and offers from HomeDean.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="w-full bg-white/10 border-none rounded-full py-4 px-6 pr-12 focus:ring-2 focus:ring-secondary"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-secondary rounded-full flex items-center justify-center text-primary">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} HomeDean Home Services Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <p className="text-white/60">Support: +91 9603218571</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
