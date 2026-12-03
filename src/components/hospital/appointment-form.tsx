"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  CalendarPlus, PhoneCall, ShieldCheck, BellRing, FileCheck2, Loader2,
  RotateCcw, CheckCircle2, AlertCircle,
} from "lucide-react";
import { DOCTORS, DEPARTMENTS, HOSPITAL } from "@/lib/data";

const TIME_SLOTS = [
  "Morning (10:00 AM - 1:00 PM)",
  "Afternoon (1:00 PM - 4:00 PM)",
  "Evening (4:00 PM - 8:00 PM)",
];

type BookingResult = {
  reference: string;
  patientName: string;
  doctor: string;
  department: string;
  date: string;
  timeSlot: string;
};

const departmentName = (id: string) =>
  DEPARTMENTS.find((d) => d.id === id)?.name ?? id;

export function AppointmentForm() {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    timeSlot: TIME_SLOTS[0],
    message: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState<BookingResult | null>(null);
  const [minDate, setMinDate] = useState("");

  const deptOptions = useMemo(() => DEPARTMENTS.map((d) => ({ id: d.id, name: d.name })), []);
  const doctorOptions = useMemo(
    () =>
      DOCTORS.filter((d) => (form.department ? d.departmentId === form.department : true)).map((d) => ({
        id: d.name,
        name: `${d.name} — ${d.specialty}`,
      })),
    [form.department]
  );

  useEffect(() => {
    const d = new Date();
    setMinDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);

    // Pre-selection support: departments "Consult now" & doctor cards set sessionStorage keys
    const prefill = () => {
      const dept = sessionStorage.getItem("vh-dept");
      const doc = sessionStorage.getItem("vh-doctor");
      if (dept) setForm((f) => ({ ...f, department: dept, doctor: doc || "" }));
      sessionStorage.removeItem("vh-dept");
      sessionStorage.removeItem("vh-doctor");
    };
    prefill();
    window.addEventListener("hashchange", prefill);
    return () => window.removeEventListener("hashchange", prefill);
  }, []);

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((f) => (key === "department" ? { ...f, department: value, doctor: "" } : { ...f, [key]: value }));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrors([]);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBooking({
          reference: data.reference,
          patientName: data.appointment.patientName,
          doctor: data.appointment.doctor,
          department: departmentName(data.appointment.department),
          date: data.appointment.date,
          timeSlot: data.appointment.timeSlot,
        });
        toast({
          title: "Appointment booked 🎉",
          description: `Reference ${data.reference}. Our team will confirm by phone within 2 hours.`,
        });
        setForm({
          patientName: "", phone: "", email: "", department: "", doctor: "",
          date: "", timeSlot: TIME_SLOTS[0], message: "",
        });
      } else {
        const errs: string[] = Array.isArray(data.errors) ? data.errors : ["Booking failed. Please try again."];
        setErrors(errs);
        toast({ title: "Booking failed", description: errs[0], variant: "destructive" });
      }
    } catch {
      const msg = "Network error — please check your connection and try again.";
      setErrors([msg]);
      toast({ title: "Network error", description: msg, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="appointment" className="scroll-mt-24 bg-gradient-to-b from-accent/60 to-background py-16 lg:py-24" aria-label="Book an appointment">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Book Appointment</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Schedule Your Visit in 60 Seconds
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Fill the form and our care coordinators will call you back within 2 hours to confirm your slot.
            Walk-ins are always welcome at our OPD desk too.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Left info panel */}
          <div className="space-y-4 lg:col-span-2">
            {[
              {
                icon: BellRing,
                title: "Instant Confirmation Call",
                desc: "Our team verifies your slot with the doctor's OPD schedule within 2 working hours.",
              },
              {
                icon: ShieldCheck,
                title: "Zero Advance Payment",
                desc: "Consultation fees are settled at the hospital desk — no online payment required to book.",
              },
              {
                icon: FileCheck2,
                title: "Carry Any Previous Reports",
                desc: "Bring old prescriptions or lab reports so the specialist can review your history.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-destructive/10 p-5 ring-1 ring-destructive/20">
              <h3 className="flex items-center gap-2 text-sm font-bold text-destructive">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Emergency? Don&apos;t wait.
              </h3>
              <p className="mt-1 text-sm text-destructive/90">
                Call our 24×7 emergency line — ambulance dispatch in under 12 minutes.
              </p>
              <a
                href={`tel:${HOSPITAL.emergencyPhone.replace(/\s/g, "")}`}
                className="mt-2 block text-xl font-extrabold tracking-tight text-destructive hover:underline"
              >
                {HOSPITAL.emergencyPhone}
              </a>
            </div>
          </div>

          {/* Form card */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border bg-card p-6 shadow-lg sm:p-8">
              {booking ? (
                <div className="flex flex-col items-center py-8 text-center" role="status">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold">Booking Confirmed!</h3>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    Thank you, <strong>{booking.patientName}</strong>. Your appointment request has been
                    registered. Please keep this reference handy:
                  </p>
                  <p className="mt-4 rounded-xl bg-accent px-6 py-3 font-mono text-2xl font-extrabold tracking-wider text-accent-foreground">
                    {booking.reference}
                  </p>
                  <dl className="mt-6 w-full max-w-md space-y-2 rounded-2xl border bg-muted/40 p-4 text-left text-sm">
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Doctor</dt><dd className="font-semibold">{booking.doctor}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Department</dt><dd className="font-semibold">{booking.department}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Date</dt><dd className="font-semibold">{booking.date}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Slot</dt><dd className="font-semibold text-right">{booking.timeSlot}</dd></div>
                  </dl>
                  <p className="mt-4 text-xs text-muted-foreground">
                    A confirmation call will reach you within 2 hours. For changes, call {HOSPITAL.receptionPhone}.
                  </p>
                  <Button variant="outline" className="mt-6" onClick={() => setBooking(null)}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Book another appointment
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {errors.length > 0 && (
                    <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4" role="alert">
                      <p className="flex items-center gap-2 text-sm font-bold text-destructive">
                        <AlertCircle className="h-4 w-4" aria-hidden="true" />
                        Please fix the following:
                      </p>
                      <ul className="mt-2 list-inside list-disc text-sm text-destructive/90">
                        {errors.map((err) => <li key={err}>{err}</li>)}
                      </ul>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="patientName">Patient Name <span className="text-destructive">*</span></Label>
                      <Input
                        id="patientName" name="patientName" placeholder="e.g. Rahul Verma" required
                        value={form.patientName} onChange={(e) => set("patientName")(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label>
                      <Input
                        id="phone" name="phone" type="tel" inputMode="tel" placeholder="98XXXXXXXX" required
                        value={form.phone} onChange={(e) => set("phone")(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">Email <span className="text-xs text-muted-foreground">(optional)</span></Label>
                      <Input
                        id="email" name="email" type="email" placeholder="you@example.com"
                        value={form.email} onChange={(e) => set("email")(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department <span className="text-destructive">*</span></Label>
                      <Select value={form.department} onValueChange={(v) => { setForm((f) => ({ ...f, department: v, doctor: "" })); }}>
                        <SelectTrigger id="department" aria-label="Select department">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent className="max-h-72 custom-scrollbar">
                          {deptOptions.map((d) => (
                            <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="doctor">Doctor <span className="text-destructive">*</span></Label>
                      <Select
                        value={form.doctor}
                        onValueChange={set("doctor")}
                        disabled={!form.department}
                      >
                        <SelectTrigger id="doctor" aria-label="Select doctor">
                          <SelectValue placeholder={form.department ? "Select doctor" : "Select department first"} />
                        </SelectTrigger>
                        <SelectContent className="max-h-72 custom-scrollbar">
                          {doctorOptions.map((d) => (
                            <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date <span className="text-destructive">*</span></Label>
                      <Input
                        id="date" name="date" type="date" required min={minDate}
                        value={form.date} onChange={(e) => set("date")(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timeSlot">Preferred Slot</Label>
                      <Select value={form.timeSlot} onValueChange={set("timeSlot")}>
                        <SelectTrigger id="timeSlot" aria-label="Select time slot">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TIME_SLOTS.map((slot) => (
                            <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="message">Describe your concern <span className="text-xs text-muted-foreground">(optional)</span></Label>
                      <Textarea
                        id="message" name="message" rows={3}
                        placeholder="e.g. Chest pain while walking for the last 3 days, diabetic since 2019…"
                        value={form.message} onChange={(e) => set("message")(e.target.value)}
                      />
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="mt-6 w-full h-12 text-base" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Booking your appointment…
                      </>
                    ) : (
                      <>
                        <CalendarPlus className="h-5 w-5" aria-hidden="true" />
                        Confirm Appointment Request
                      </>
                    )}
                  </Button>
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    By booking you agree to receive a confirmation call from our care desk. No payment is
                    required online.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
