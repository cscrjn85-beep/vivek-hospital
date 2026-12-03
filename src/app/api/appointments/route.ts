import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Always render dynamically — never cache appointment data at the edge.
export const dynamic = "force-dynamic";

// Simple in-memory rate limiter (per phone number)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Periodically clean expired rate-limit entries to avoid unbounded memory growth
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateMap) {
    if (now > entry.resetAt) rateMap.delete(key);
  }
}, RATE_WINDOW_MS).unref?.();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

const TIME_SLOTS = [
  "Morning (10:00 AM - 1:00 PM)",
  "Afternoon (1:00 PM - 4:00 PM)",
  "Evening (4:00 PM - 8:00 PM)",
];

const NAME_MAX = 100;
const MESSAGE_MAX = 1000;

// GET /api/appointments — admin view. Requires x-admin-key header (or ?key=) matching ADMIN_TOKEN.
export async function GET(request: NextRequest) {
  try {
    const adminToken = process.env.ADMIN_TOKEN;
    const provided =
      request.headers.get("x-admin-key") ??
      new URL(request.url).searchParams.get("key");

    if (!adminToken) {
      return NextResponse.json(
        { success: false, error: "Admin access is not configured on this deployment." },
        { status: 503 }
      );
    }
    if (provided !== adminToken) {
      return NextResponse.json(
        { success: false, error: "Unauthorized." },
        { status: 401 }
      );
    }

    const appointments = await db.appointment.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ success: true, count: appointments.length, appointments });
  } catch (error) {
    console.error("GET /api/appointments error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

// POST /api/appointments — create a new appointment booking
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientName, phone, email, department, doctor, date, timeSlot, message } = body ?? {};

    // ---- Validation ----
    const errors: string[] = [];

    if (!patientName || typeof patientName !== "string" || patientName.trim().length < 2 || patientName.trim().length > NAME_MAX) {
      errors.push("Please enter the patient's full name (2-100 characters).");
    }
    if (!phone || typeof phone !== "string" || !/^[+]?[\d\s-]{10,15}$/.test(phone.trim())) {
      errors.push("Please enter a valid phone number (10-15 digits).");
    }
    if (email && typeof email === "string" && email.trim().length > 0 && (!/^\S+@\S+\.\S+$/.test(email.trim()) || email.trim().length > 254)) {
      errors.push("Please enter a valid email address.");
    }
    if (!department || typeof department !== "string") {
      errors.push("Please select a department.");
    }
    if (!doctor || typeof doctor !== "string" || doctor.length > 200) {
      errors.push("Please select a doctor.");
    }
    if (!date || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.push("Please choose a preferred appointment date.");
    }
    if (timeSlot && !TIME_SLOTS.includes(timeSlot)) {
      errors.push("Please choose a valid time slot.");
    }
    if (message && (typeof message !== "string" || message.length > MESSAGE_MAX)) {
      errors.push(`Message must be under ${MESSAGE_MAX} characters.`);
    }

    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // Date sanity: not in the past, and not more than 1 year ahead
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${date}T00:00:00`);
    const oneYearAhead = new Date(today);
    oneYearAhead.setFullYear(oneYearAhead.getFullYear() + 1);
    if (chosen < today) {
      return NextResponse.json(
        { success: false, errors: ["Appointment date cannot be in the past."] },
        { status: 400 }
      );
    }
    if (chosen > oneYearAhead) {
      return NextResponse.json(
        { success: false, errors: ["Appointment date cannot be more than a year ahead."] },
        { status: 400 }
      );
    }

    if (isRateLimited(phone.trim())) {
      return NextResponse.json(
        { success: false, errors: ["Too many booking attempts from this number. Please try again later or call reception."] },
        { status: 429 }
      );
    }

    const appointment = await db.appointment.create({
      data: {
        patientName: patientName.trim(),
        phone: phone.trim(),
        email: email?.trim() || null,
        department,
        doctor,
        date,
        timeSlot: timeSlot || TIME_SLOTS[0],
        message: message?.trim() || null,
        status: "scheduled",
      },
    });

    // Human-friendly booking reference, e.g. VH-8F3K2
    const ref = `VH-${appointment.id.slice(-6).toUpperCase()}`;

    return NextResponse.json(
      {
        success: true,
        appointmentId: appointment.id,
        reference: ref,
        appointment,
        message: "Appointment booked successfully. Our team will confirm by phone within 2 hours.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/appointments error:", error);
    return NextResponse.json(
      { success: false, errors: ["Something went wrong while booking. Please try again or call reception."] },
      { status: 500 }
    );
  }
}
