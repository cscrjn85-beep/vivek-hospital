"use client";

import { useEffect, useState } from "react";
import { Siren } from "lucide-react";
import { HOSPITAL } from "@/lib/data";

export function EmergencyFloatingButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`}
      aria-label={`Call 24x7 emergency line ${HOSPITAL.emergencyPhone}`}
      className={`fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-destructive px-5 text-sm font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="relative flex h-6 w-6 items-center justify-center" aria-hidden="true">
        <span className="absolute h-full w-full animate-ping rounded-full bg-white/40" />
        <Siren className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">24×7 Emergency</span>
      <span className="sm:hidden">SOS</span>
    </a>
  );
}
