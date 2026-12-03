"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarPlus, GraduationCap, Clock3, Star } from "lucide-react";
import { DOCTORS, DEPARTMENTS } from "@/lib/data";

export function Doctors() {
  const [activeDept, setActiveDept] = useState<string>("all");
  const visible = activeDept === "all" ? DOCTORS : DOCTORS.filter((d) => d.departmentId === activeDept);

  const chips = [
    { id: "all", name: "All Doctors" },
    ...DEPARTMENTS.map((d) => ({ id: d.id, name: d.name.split(" & ")[0].split(" (")[0] })),
  ];

  return (
    <section id="doctors" className="scroll-mt-24 bg-muted/40 py-16 lg:py-24" aria-label="Find a doctor">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Find a Doctor</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Meet Our Senior Specialists
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Every department is led by consultants with 10–22 years of experience from premier institutes.
            Filter by department and book directly with the doctor of your choice.
          </p>
        </div>

        {/* Filter chips */}
        <div
          className="mt-8 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter doctors by department"
        >
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setActiveDept(chip.id)}
              aria-pressed={activeDept === chip.id}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeDept === chip.id
                  ? "border-primary bg-primary text-primary-foreground shadow"
                  : "border-border bg-card text-foreground/70 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {chip.name}
            </button>
          ))}
        </div>

        {/* Doctor cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((doc) => (
            <article
              key={doc.id}
              className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={doc.image}
                  alt={`Portrait of ${doc.name}, ${doc.specialty} at Vivek Hospital`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 320px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <Badge className="absolute left-3 top-3 bg-primary/95 text-primary-foreground shadow">
                  {doc.experience}+ yrs exp.
                </Badge>
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold leading-snug">{doc.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-primary">{doc.specialty}</p>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
                  <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {doc.qualifications}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3 text-xs">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock3 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {doc.timing}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-muted-foreground">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {doc.days}
                  </span>
                </div>
                <Button asChild className="mt-3 w-full" size="sm" variant="outline">
                  <a
                    href="#appointment"
                    onClick={() => {
                      sessionStorage.setItem("vh-dept", doc.departmentId);
                      sessionStorage.setItem("vh-doctor", doc.name);
                    }}
                  >
                    <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    Book Appointment
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-10 text-center text-muted-foreground">
            No doctors found for this department. Please call reception for assistance.
          </p>
        )}
      </div>
    </section>
  );
}
