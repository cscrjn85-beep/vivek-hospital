import { MapPin, Phone, Mail, Clock3, Navigation, Ambulance } from "lucide-react";
import { HOSPITAL } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-muted/40 py-16 lg:py-24" aria-label="Contact and location">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Get in Touch</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Reach Vivek Hospital</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Centrally located in South Delhi with dedicated parking, metro connectivity and a 24×7 helpdesk —
            finding us is the easiest part of getting better.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Contact cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:content-center">
            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <MapPin className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold">Hospital Address</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{HOSPITAL.address}</p>
              <a
                href={HOSPITAL.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Get Directions
              </a>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Phone className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold">Phone Numbers</h3>
              <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                <li>
                  Emergency:{" "}
                  <a href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`} className="font-semibold text-destructive hover:underline">
                    {HOSPITAL.emergencyPhone}
                  </a>
                </li>
                <li>
                  Reception:{" "}
                  <a href={`tel:${HOSPITAL.receptionPhone.replace(/\s/g, "")}`} className="font-semibold text-foreground hover:underline">
                    {HOSPITAL.receptionPhone}
                  </a>
                </li>
                <li>
                  WhatsApp: <span className="font-semibold text-foreground">{HOSPITAL.whatsappPhone}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Mail className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold">Email Us</h3>
              <a href={`mailto:${HOSPITAL.email}`} className="mt-1.5 block text-sm font-semibold text-primary hover:underline">
                {HOSPITAL.email}
              </a>
              <p className="mt-1.5 text-xs text-muted-foreground">Replies within one working day.</p>
            </div>

            <div className="rounded-2xl border bg-card p-5 shadow-sm">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Clock3 className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold">OPD Timings</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{HOSPITAL.opdHours}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                <Ambulance className="h-3.5 w-3.5" aria-hidden="true" />
                Emergency &amp; Pharmacy open 24×7
              </p>
            </div>
          </div>

          {/* Location visual card */}
          <div className="relative min-h-80 overflow-hidden rounded-3xl border shadow-sm lg:min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-secondary" aria-hidden="true" />
            {/* stylized map grid */}
            <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.6 0.106 182.457)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
              <span className="relative flex h-16 w-16 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-primary/30" aria-hidden="true" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                  <MapPin className="h-7 w-7" aria-hidden="true" />
                </span>
              </span>
              <h3 className="text-lg font-extrabold">Vivek Hospital — Green Park</h3>
              <p className="max-w-sm text-sm text-muted-foreground">
                5 minutes from AIIMS Metro Station · Gate 3 · Free valet parking for OPD visitors
              </p>
              <a
                href={HOSPITAL.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow transition-transform hover:scale-105"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
