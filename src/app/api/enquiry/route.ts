import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_EMAIL, isConfigured } from "@/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type EnquiryPayload = {
  fullName?: unknown;
  businessName?: unknown;
  mobileNumber?: unknown;
  whatsappNumber?: unknown;
  email?: unknown;
  city?: unknown;
  state?: unknown;
  buyerType?: unknown;
  productInterest?: unknown;
  toranSizes?: unknown;
  latkanSizes?: unknown;
  expectedOrderQuantity?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
};

type LimitRecord = { count: number; resetAt: number };
const localRateLimits = new Map<string, LimitRecord>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const ALLOWED_BUYER_TYPES = ["Wholesaler", "Distributor", "Bulk Trader", "Decoration Products Business", "Other Business Buyer"];
const ALLOWED_INTERESTS = ["Toran", "Latkan", "Both"];
const ALLOWED_TORAN_SIZES = ["3 Feet", "4 Feet", "6 Feet", "8 Feet", "10 Feet"];
const ALLOWED_LATKAN_SIZES = ["3 Feet", "5 Feet"];
const ALLOWED_QUANTITIES = ["400–500 Pieces", "500–1,000 Pieces", "1,000–3,000 Pieces", "3,000+ Pieces"];

function cleanString(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanStringArray(value: unknown, allowed: string[]): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string" && allowed.includes(item)))];
}

function phoneIsValid(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

async function isRateLimited(ip: string): Promise<boolean> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const key = `vinita:enquiry:${ip.replace(/[^a-zA-Z0-9:._-]/g, "_")}`;
      const response = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, Math.ceil(WINDOW_MS / 1000)]]),
        cache: "no-store",
      });
      if (response.ok) {
        const result = await response.json() as Array<{ result?: number }>;
        const count = Number(result?.[0]?.result || 0);
        return count > MAX_REQUESTS;
      }
    } catch (error) {
      console.error("Persistent enquiry rate limiter unavailable; using local fallback.", error);
    }
  }

  const now = Date.now();
  const current = localRateLimits.get(ip);
  if (!current || current.resetAt <= now) {
    localRateLimits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS;
}

function validatePayload(input: EnquiryPayload) {
  const fullName = cleanString(input.fullName, 100);
  const businessName = cleanString(input.businessName, 150);
  const mobileNumber = cleanString(input.mobileNumber, 30);
  const whatsappNumber = cleanString(input.whatsappNumber, 30);
  const email = cleanString(input.email, 254);
  const city = cleanString(input.city, 100);
  const state = cleanString(input.state, 100);
  const buyerType = cleanString(input.buyerType, 80);
  const productInterest = cleanString(input.productInterest, 20);
  const toranSizes = cleanStringArray(input.toranSizes, ALLOWED_TORAN_SIZES);
  const latkanSizes = cleanStringArray(input.latkanSizes, ALLOWED_LATKAN_SIZES);
  const expectedOrderQuantity = cleanString(input.expectedOrderQuantity, 50);
  const message = cleanString(input.message, 2000);

  if (fullName.length < 2 || businessName.length < 2) return { error: "Please enter your name and business name." };
  if (!phoneIsValid(mobileNumber) || !phoneIsValid(whatsappNumber)) return { error: "Please enter valid mobile and WhatsApp numbers, including the country code where needed." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address or leave it blank." };
  if (!city || !state) return { error: "Please enter your city and state." };
  if (!ALLOWED_BUYER_TYPES.includes(buyerType)) return { error: "Please select a valid buyer type." };
  if (!ALLOWED_INTERESTS.includes(productInterest)) return { error: "Please select a valid product interest." };
  if (!ALLOWED_QUANTITIES.includes(expectedOrderQuantity)) return { error: "Please select an expected order quantity." };
  if ((productInterest === "Toran" || productInterest === "Both") && toranSizes.length === 0) return { error: "Please select at least one toran size." };
  if ((productInterest === "Latkan" || productInterest === "Both") && latkanSizes.length === 0) return { error: "Please select at least one latkan size." };

  return { data: { fullName, businessName, mobileNumber, whatsappNumber, email, city, state, buyerType, productInterest, toranSizes, latkanSizes, expectedOrderQuantity, message } };
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20_000) return NextResponse.json({ ok: false, error: "Your enquiry is too large. Please shorten the message and try again." }, { status: 413 });

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const allowedHosts = [new URL(request.url).host, request.headers.get("host"), request.headers.get("x-forwarded-host")].filter(Boolean);
      if (!allowedHosts.includes(originHost)) return NextResponse.json({ ok: false, error: "This enquiry could not be verified. Please refresh the page and try again." }, { status: 403 });
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
    }
  }

  let input: EnquiryPayload;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) return NextResponse.json({ ok: false, error: "Your enquiry is too large." }, { status: 413 });
    input = JSON.parse(raw) as EnquiryPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid enquiry data. Please refresh the page and try again." }, { status: 400 });
  }

  // Do not expose whether a bot was filtered; honeypot submissions are silently discarded.
  if (cleanString(input.website, 200)) return NextResponse.json({ ok: true });
  const startedAt = Number(input.startedAt || 0);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 1800 || Date.now() - startedAt > 24 * 60 * 60 * 1000) {
    return NextResponse.json({ ok: false, error: "Please complete the form and try submitting again." }, { status: 400 });
  }

  const ip = getClientIp(request);
  if (await isRateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many enquiries were sent from this connection. Please try again later or contact us directly." }, { status: 429 });

  const validated = validatePayload(input);
  if ("error" in validated) return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL || BUSINESS_EMAIL;
  if (!apiKey || !from || !isConfigured(to) || !to.includes("@")) {
    return NextResponse.json({
      ok: false,
      error: "The online enquiry service is not configured yet. Please contact Vinita Enterprises by phone or WhatsApp while the website owner completes setup.",
    }, { status: 503 });
  }

  const enquiry = validated.data;
  const sizeLines = [
    enquiry.toranSizes.length ? `Toran sizes: ${enquiry.toranSizes.join(", ")}` : "",
    enquiry.latkanSizes.length ? `Latkan sizes: ${enquiry.latkanSizes.join(", ")}` : "",
  ].filter(Boolean).join("\n");
  const text = [
    "New wholesale enquiry — Vinita Enterprises",
    "",
    `Name: ${enquiry.fullName}`,
    `Business: ${enquiry.businessName}`,
    `Mobile: ${enquiry.mobileNumber}`,
    `WhatsApp: ${enquiry.whatsappNumber}`,
    `Email: ${enquiry.email || "Not provided"}`,
    `Location: ${enquiry.city}, ${enquiry.state}`,
    `Buyer type: ${enquiry.buyerType}`,
    `Product interest: ${enquiry.productInterest}`,
    sizeLines,
    `Expected order quantity: ${enquiry.expectedOrderQuantity}`,
    `Message: ${enquiry.message || "Not provided"}`,
  ].filter(Boolean).join("\n");

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#332b29;line-height:1.6"><h2>New wholesale enquiry — Vinita Enterprises</h2><table cellpadding="8" cellspacing="0" style="border-collapse:collapse">${[
    ["Name", enquiry.fullName], ["Business", enquiry.businessName], ["Mobile", enquiry.mobileNumber], ["WhatsApp", enquiry.whatsappNumber], ["Email", enquiry.email || "Not provided"], ["Location", `${enquiry.city}, ${enquiry.state}`], ["Buyer type", enquiry.buyerType], ["Product interest", enquiry.productInterest], ["Toran sizes", enquiry.toranSizes.join(", ") || "—"], ["Latkan sizes", enquiry.latkanSizes.join(", ") || "—"], ["Expected quantity", enquiry.expectedOrderQuantity], ["Message", enquiry.message || "Not provided"],
  ].map(([label, value]) => `<tr><th align="left" style="border-bottom:1px solid #eee">${escapeHtml(label)}</th><td style="border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`).join("")}</table></body></html>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email || undefined,
        subject: `Wholesale enquiry from ${enquiry.businessName} — ${enquiry.expectedOrderQuantity}`,
        text,
        html,
      }),
      cache: "no-store",
    });
    if (!response.ok) {
      const details = await response.text().catch(() => "");
      console.error("Resend rejected a wholesale enquiry email.", response.status, details.slice(0, 500));
      return NextResponse.json({ ok: false, error: "We could not deliver your enquiry right now. Please call or WhatsApp our business directly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Wholesale enquiry email delivery failed.", error);
    return NextResponse.json({ ok: false, error: "We could not deliver your enquiry right now. Please call or WhatsApp our business directly." }, { status: 502 });
  }
}