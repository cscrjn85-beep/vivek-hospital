import Image from "next/image";
import { STATS, KEY_FEATURES } from "@/lib/data";
import { Siren, MonitorDot, ScanLine, Microscope } from "lucide-react";

const FEATURE_ICONS = { siren: Siren, "monitor-dot": MonitorDot, "scan-line": ScanLine, microscope: Microscope } as const;

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-muted/40 py-16 lg:py-24" aria-label="About Vivek Hospital">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image collage */}
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/about.png"
                alt="Vivek Hospital reception and waiting lounge"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-3 hidden w-52 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:block lg:-right-6">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/facility-ot.png"
                  alt="Modular operation theatre at Vivek Hospital"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute -top-6 -left-3 flex h-24 w-24 flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg lg:-left-6">
              <span className="text-2xl font-extrabold leading-none">25+</span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-wide">Years of Care</span>
            </div>
          </div>

          {/* Copy */}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">About Vivek Hospital</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Advanced Care, Delivered with Compassion
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Since 1998, Vivek Hospital has stood for one promise — world-class treatment within everyone&apos;s
              reach. Our 150-bed campus in New Delhi brings together 60+ senior specialists, modern ICUs, a
              round-the-clock emergency department and a NABL-grade diagnostics lab under one roof.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              From painless deliveries and neonatal intensive care to complex cardiac and joint replacement
              surgeries, our teams follow internationally benchmarked clinical protocols. Transparent billing,
              insurance desk support and a 24×7 pharmacy ensure that patients and families can focus entirely on
              healing.
            </p>

            {/* Stats */}
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="rounded-xl border bg-card p-4 text-center shadow-sm">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-extrabold text-primary">{stat.value}</dd>
                  <dd className="mt-1 text-xs font-medium text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Key features strip */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_FEATURES.map(({ icon, title, desc }) => {
            const Icon = FEATURE_ICONS[icon as keyof typeof FEATURE_ICONS];
            return (
              <div
                key={title}
                className="group rounded-2xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
