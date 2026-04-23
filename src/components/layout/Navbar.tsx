
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Moon, Sun, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = () => {
    signOut(auth);
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 py-4",
        isScrolled
          ? "bg-white/90 dark:bg-black/90 backdrop-blur-lg shadow-sm border-b"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className={cn(
            "text-2xl font-black tracking-tighter transition-colors",
            isScrolled ? "text-primary dark:text-secondary" : "text-white"
          )}>
            HomeDean
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className={cn(
              "text-sm font-bold uppercase tracking-wider hover:text-secondary transition-colors",
              isScrolled ? "text-foreground" : "text-white/90"
            )}
          >
            Home
          </Link>
          <Link
            href="/#services"
            className={cn(
              "text-sm font-bold uppercase tracking-wider hover:text-secondary transition-colors",
              isScrolled ? "text-foreground" : "text-white/90"
            )}
          >
            Services
          </Link>
          <Link
            href="/#about"
            className={cn(
              "text-sm font-bold uppercase tracking-wider hover:text-secondary transition-colors",
              isScrolled ? "text-foreground" : "text-white/90"
            )}
          >
            About Us
          </Link>
          <Link
            href="/#contact"
            className={cn(
              "text-sm font-bold uppercase tracking-wider hover:text-secondary transition-colors",
              isScrolled ? "text-foreground" : "text-white/90"
            )}
          >
            Contact Us
          </Link>
          
          {/* Theme Toggle */}
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "rounded-full",
                isScrolled ? "text-foreground" : "text-white hover:bg-white/10"
              )}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>
          )}

          {!isUserLoading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className={cn("rounded-full", isScrolled ? "text-primary" : "text-white")}>
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/login">
                  <Button variant="ghost" className={cn("font-bold", isScrolled ? "text-primary" : "text-white hover:bg-white/10")}>
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    className={cn(
                      "rounded-full px-8 font-bold transition-all h-11 shadow-lg",
                      isScrolled 
                        ? "bg-primary text-white dark:bg-secondary dark:text-primary" 
                        : "bg-white text-primary hover:bg-white/90"
                    )}
                  >
                    Register
                  </Button>
                </Link>
              </div>
            )
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-4 md:hidden">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className={isScrolled ? "text-primary" : "text-white"}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          )}
          <button
            className="p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={isScrolled ? "text-primary" : "text-white"} />
            ) : (
              <Menu className={isScrolled ? "text-primary" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-zinc-900 shadow-2xl border-t p-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-4">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-primary dark:text-secondary"
            >
              Home
            </Link>
            <Link
              href="/#services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-primary dark:text-secondary"
            >
              Services
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-primary dark:text-secondary"
            >
              About Us
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-primary dark:text-secondary"
            >
              Contact Us
            </Link>
            
            {user ? (
              <>
                <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-primary dark:text-secondary">Profile</Link>
                <Button onClick={handleSignOut} variant="destructive" className="w-full rounded-full">Logout</Button>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full rounded-full py-6 font-bold text-lg">Login</Button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-full bg-primary dark:bg-secondary text-white dark:text-primary py-6 font-bold text-lg">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
