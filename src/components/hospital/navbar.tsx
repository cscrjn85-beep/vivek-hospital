"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { HeartPulse, Menu, PhoneCall, CalendarPlus } from "lucide-react";
import { HOSPITAL } from "@/lib/data";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Departments", href: "#departments" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top info bar */}
      <div className="bg-teal-950 text-teal-50 text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6">
          <p className="flex items-center gap-1.5 font-medium">
            <PhoneCall className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
            <span className="hidden sm:inline">24×7 Emergency:</span>
            <a href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`} className="font-bold hover:underline">
              {HOSPITAL.emergencyPhone}
            </a>
          </p>
          <p className="hidden md:block text-teal-200">OPD: Mon–Sat 9 AM – 8 PM · Sun 10 AM – 2 PM</p>
          <p className="text-teal-200 hidden lg:block">{HOSPITAL.email}</p>
        </div>
      </div>

      {/* Main nav */}
      <nav
        aria-label="Main navigation"
        className={`border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 transition-shadow ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#home" className="flex items-center gap-2.5" aria-label="Vivek Hospital home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <HeartPulse className="h-5.5 w-5.5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-foreground">
                Vivek <span className="text-primary">Hospital</span>
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Multispeciality Care
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`} className="hidden sm:block">
              <Button variant="outline" className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Emergency
              </Button>
            </a>
            <Button asChild className="hidden sm:inline-flex">
              <a href="#appointment">
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                Book Appointment
              </a>
            </Button>

            {/* Mobile menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="flex items-center gap-2 text-primary">
                  <HeartPulse className="h-5 w-5" aria-hidden="true" />
                  Vivek Hospital
                </SheetTitle>
                <nav aria-label="Mobile navigation" className="mt-6">
                  <ul className="space-y-1">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-md px-3 py-2.5 text-base font-medium text-foreground/85 transition-colors hover:bg-accent hover:text-accent-foreground"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-6 space-y-2">
                  <Button asChild className="w-full">
                    <a href="#appointment" onClick={() => setOpen(false)}>
                      <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                      Book Appointment
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive">
                    <a href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`}>
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      Call {HOSPITAL.emergencyPhone}
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
