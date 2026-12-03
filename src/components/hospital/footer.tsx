import { HeartPulse, PhoneCall, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { DEPARTMENTS, HOSPITAL } from "@/lib/data";

const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Departments", href: "#departments" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Book Appointment", href: "#appointment" },
  { label: "Patient Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-teal-950 text-teal-50" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-white">
                <HeartPulse className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold">
                Vivek <span className="text-teal-300">Hospital</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-teal-200/90">
              {HOSPITAL.shortIntro} Serving families across Delhi NCR since 1998 with NABH-accredited,
              patient-first care.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`Vivek Hospital on ${label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-teal-600"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <h3 className="text-sm font-bold uppercase tracking-widest text-teal-300">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-teal-100/90 transition-colors hover:text-white hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Departments */}
          <nav aria-label="Footer departments">
            <h3 className="text-sm font-bold uppercase tracking-widest text-teal-300">Departments</h3>
            <ul className="mt-4 grid grid-cols-1 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {DEPARTMENTS.slice(0, 8).map((d) => (
                <li key={d.id}>
                  <a href="#departments" className="text-sm text-teal-100/90 transition-colors hover:text-white hover:underline">
                    {d.name.split(" & ")[0]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-teal-300">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-teal-100/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                {HOSPITAL.address}
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <a href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`} className="hover:underline">
                  Emergency: {HOSPITAL.emergencyPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <a href={`mailto:${HOSPITAL.email}`} className="hover:underline">{HOSPITAL.email}</a>
              </li>
            </ul>
            <div className="mt-5 rounded-xl bg-destructive/20 p-3.5 ring-1 ring-destructive/40">
              <p className="text-xs font-semibold text-teal-100">24×7 Emergency &amp; Ambulance</p>
              <a
                href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`}
                className="text-lg font-extrabold text-white hover:underline"
              >
                {HOSPITAL.emergencyPhone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-xs text-teal-200/80 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Vivek Hospital. All rights reserved.</p>
          <p className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Patient Rights &amp; Responsibilities</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
