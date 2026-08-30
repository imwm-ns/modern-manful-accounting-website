import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead";
import { business } from "@/config/business";

export const runtime = "nodejs";

// Best-effort in-memory rate limit (per server instance). For production-grade
// limiting across instances, back this with Upstash/Redis or Vercel KV.
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function rateLimited(key: string): boolean {
  const now = Date.now();

  // Sweep expired entries so the Map can't grow without bound.
  if (hits.size > 500) {
    for (const [k, v] of hits) if (now > v.resetAt) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const { company, ...lead } = parsed.data;
  if (company) {
    // Honeypot tripped — pretend success, drop the submission.
    return NextResponse.json({ ok: true });
  }

  // TODO(owner): wire real delivery once RESEND_API_KEY + LEAD_NOTIFY_EMAIL are set.
  // Example:
  //   const { Resend } = await import("resend");
  //   await new Resend(process.env.RESEND_API_KEY).emails.send({
  //     from: "web@manfu-accounting.com",
  //     to: process.env.LEAD_NOTIFY_EMAIL!,
  //     subject: `New lead: ${lead.name}`,
  //     text: JSON.stringify(lead, null, 2),
  //   });
  if (process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.LEAD_FROM_EMAIL ?? "web@manfu-accounting.local",
        to: process.env.LEAD_NOTIFY_EMAIL,
        replyTo: business.email,
        subject: `เว็บไซต์: ลูกค้าใหม่ ${lead.name}`,
        text: [
          `ชื่อ: ${lead.name}`,
          `โทร: ${lead.phone}`,
          `ธุรกิจ: ${lead.businessType || "-"}`,
          `ภาษา: ${lead.locale}`,
          "",
          lead.message || "(ไม่มีรายละเอียดเพิ่มเติม)",
        ].join("\n"),
      });
    } catch (err) {
      console.error("lead delivery failed", err);
      return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
    }
  } else {
    console.info("[lead] received (no delivery configured):", lead);
  }

  return NextResponse.json({ ok: true });
}
