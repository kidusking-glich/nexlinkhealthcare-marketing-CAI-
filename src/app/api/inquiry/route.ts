import { NextRequest, NextResponse } from "next/server";

type InquiryPayload = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  website?: string;
};

const requestTracker = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = requestTracker.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestTracker.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestTracker.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json({ message: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  const payload = (await request.json()) as InquiryPayload;

  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  const requiredFields: (keyof InquiryPayload)[] = ["fullName", "email", "phone", "country", "message"];

  for (const field of requiredFields) {
    if (!payload[field] || String(payload[field]).trim().length < 2) {
      return NextResponse.json({ message: "Please fill all required fields." }, { status: 400 });
    }
  }

  if (!isValidEmail(payload.email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  // Placeholder: connect Resend/Formspree or CRM API here.
  return NextResponse.json({
    ok: true,
    message: "Inquiry received.",
  });
}
