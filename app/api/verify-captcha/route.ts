import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return NextResponse.json({ success: false, error: "CAPTCHA is not configured." }, { status: 503 });
  try {
    const body = await request.json();
    const token = typeof body.token === "string" ? body.token : "";
    if (!token) return NextResponse.json({ success: false }, { status: 400 });
    const form = new URLSearchParams({ secret, response: token });
    const forwardedFor = request.headers.get("x-forwarded-for");
    if (forwardedFor) form.set("remoteip", forwardedFor.split(",")[0].trim());
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: form, cache: "no-store" });
    const verification = await result.json();
    return NextResponse.json({ success: verification.success === true }, { status: verification.success ? 200 : 400 });
  } catch {
    return NextResponse.json({ success: false, error: "Verification service unavailable." }, { status: 500 });
  }
}
