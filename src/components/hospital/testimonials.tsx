"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-16 lg:py-24" aria-label="Patient testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Patient Stories</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Trusted by 1.2 Lakh+ Patients Every Year
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Real experiences from families who put their health in our hands — from emergency strokes to
            painless deliveries and joint replacements.
          </p>
        </div>

        <Carousel opts={{ align: "start", loop: true }} className="mx-auto mt-12 max-w-5xl">
          <CarouselContent>
            {TESTIMONIALS.map((t) => (
              <CarouselItem key={t.id} className="basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="h-full border bg-card shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col p-6">
                    <Quote className="h-7 w-7 text-primary/40" aria-hidden="true" />
                    <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < t.rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <footer className="mt-5 border-t pt-4">
                      <p className="text-sm font-bold">{t.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {t.treatment} · {t.location}
                      </p>
                    </footer>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
