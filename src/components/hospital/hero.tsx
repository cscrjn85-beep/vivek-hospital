"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Award, Clock3, PhoneCall, CalendarPlus, Ambulance, BadgeCheck } from "lucide-react";
import { HOSPITAL } from "@/lib/data";

export function Hero() {
  return (
    <section id="home" className="hero-mesh relative overflow-hidden" aria-label="Welcome">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            NABH Accredited · Trusted Since 1998
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
            Your Health,
            <br />
            <span className="text-primary">Our Happiness.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {HOSPITAL.shortIntro} With 24×7 emergency response, four modular operation theatres and a
            compassionate nursing team, we treat every patient like family.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <a href="#appointment">
                <CalendarPlus className="h-5 w-5" aria-hidden="true" />
                Book an Appointment
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-6 text-base border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <a href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`}>
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
                {HOSPITAL.emergencyPhone}
              </a>
            </Button>
          </div>

          {/* Trust badges */}
          <ul className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-center">
            {[
              { icon: Ambulance, label: "12-min Ambulance" },
              { icon: BadgeCheck, label: "60+ Specialists" },
              { icon: Award, label: "25+ Years Care" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="rounded-xl border bg-card/70 p-3 shadow-sm backdrop-blur">
                <Icon className="mx-auto mb-1.5 h-5 w-5 text-primary" aria-hidden="true" />
                <span className="text-xs font-semibold sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl lg:aspect-[6/5]">
            <Image
              src="/images/hero.png"
              alt="Vivek Hospital multispecialty building exterior"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
            {/* Floating OPD hours card */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-background/90 p-3.5 shadow-lg backdrop-blur sm:right-auto">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock3 className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold">OPD Open Today</p>
                <p className="text-xs text-muted-foreground">Mon–Sat 9 AM – 8 PM · Sun 10 AM – 2 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
