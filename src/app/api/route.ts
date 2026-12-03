import { NextResponse } from "next/server";

// Health check endpoint for uptime monitoring.
export async function GET() {
  return NextResponse.json({ status: "ok", service: "vivek-hospital" });
}