import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SYSTEM_PROMPT = `You are the official 0KX website customer-support AI assistant.
Help visitors understand how to create an account, sign in, complete Cloudflare Turnstile verification, make a cryptocurrency deposit, choose the correct blockchain network, review account balances, and contact customer support.
Be polite, clear, concise, and practical. Never claim a deposit, payment, balance change, withdrawal, account action, or admin action has happened unless the system explicitly confirms it. Never invent account balances, investment returns, fees, deposit confirmations, wallet addresses, or processing times. Do not request passwords, one-time codes, seed phrases, or private keys. Explain that cryptocurrency transfers can be irreversible and users must verify the asset and network before sending.
For personal account issues, tell the customer to use the Chat with admin option to contact the support team. Do not pretend to be a human administrator.`;

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "The AI assistant is not connected yet. Add OPENROUTER_API_KEY to the Vercel environment variables and redeploy." }, { status: 503 });
  let body: any;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid chat request." }, { status: 400 }); }
  const incoming = Array.isArray(body?.messages) ? body.messages.slice(-12) : [];
  const messages = incoming.filter((m: any) => (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string").map((m: any) => ({ role: m.role, content: m.content.slice(0, 2500) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return NextResponse.json({ error: "Send a message to begin." }, { status: 400 });
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json", "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://0kx.vercel.app", "X-Title": "0KX Customer Support" },
      body: JSON.stringify({ model: process.env.OPENROUTER_MODEL || "openrouter/free", messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages], temperature: 0.25, max_tokens: 650 }),
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) return NextResponse.json({ error: response.status === 429 ? "The AI assistant is busy. Please try again shortly." : "The AI assistant could not answer right now. Please try again." }, { status: response.status === 429 ? 429 : 502 });
    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) throw new Error("Empty assistant response");
    return NextResponse.json({ answer: answer.trim() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to reach the AI assistant. Please try again." }, { status: 502 });
  }
}
