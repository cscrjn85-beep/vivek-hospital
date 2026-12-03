"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  HeartPulse, Bone, Brain, Baby, HeartHandshake, Stethoscope, Ear, Sparkles,
  Activity, Wind, Droplets, ClipboardCheck, ChevronDown, CheckCircle2, ArrowRight,
} from "lucide-react";
import { DEPARTMENTS } from "@/lib/data";

const ICONS = {
  "heart-pulse": HeartPulse,
  bone: Bone,
  brain: Brain,
  baby: Baby,
  "heart-handshake": HeartHandshake,
  stethoscope: Stethoscope,
  ear: Ear,
  sparkles: Sparkles,
  activity: Activity,
  wind: Wind,
  droplets: Droplets,
  "clipboard-check": ClipboardCheck,
} as const;

const INITIAL_COUNT = 8;

export function Departments() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? DEPARTMENTS : DEPARTMENTS.slice(0, INITIAL_COUNT);

  return (
    <section id="departments" className="scroll-mt-24 py-16 lg:py-24" aria-label="Departments">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Centres of Excellence</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Our Speciality Departments</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Twelve dedicated departments led by senior consultants — each equipped with modern technology and
            supported by 24×7 emergency, ICU and diagnostics services.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((dept) => {
            const Icon = ICONS[dept.icon as keyof typeof ICONS];
            return (
              <article
                key={dept.id}
                className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold leading-snug">{dept.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{dept.blurb}</p>
                <ul className="mt-4 space-y-1.5">
                  {dept.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5 text-xs font-medium text-foreground/75">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <a
                  href="#appointment"
                  onClick={() => {
                    sessionStorage.setItem("vh-dept", dept.id);
                    sessionStorage.removeItem("vh-doctor");
                  }}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Consult now
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button
            variant="outline"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="px-6"
          >
            {expanded ? "Show fewer departments" : `View all ${DEPARTMENTS.length} departments`}
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
