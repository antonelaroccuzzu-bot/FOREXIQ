import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return NextResponse.json({ success: false, error: "TURNSTILE_SECRET_KEY is missing from the Vercel Production environment. Add it and redeploy." }, { status: 503 });
  try {
    const body = await request.json();
    const token = typeof body.token === "string" ? body.token : "";
    if (!token) return NextResponse.json({ success: false }, { status: 400 });
    const form = new URLSearchParams({ secret, response: token });
    const forwardedFor = request.headers.get("x-forwarded-for");
    if (forwardedFor) form.set("remoteip", forwardedFor.split(",")[0].trim());
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: form, cache: "no-store" });
    const verification = await result.json();
    if (verification.success !== true) { const codes = Array.isArray(verification["error-codes"]) ? verification["error-codes"].join(", ") : "unknown-error"; return NextResponse.json({ success: false, error: "Cloudflare rejected the verification (" + codes + "). Check that the site key and secret key are a matching pair and that the website hostname is allowed." }, { status: 400 }); }
    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ success: false, error: "Verification service unavailable." }, { status: 500 });
  }
}
