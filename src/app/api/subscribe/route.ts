import { NextResponse } from "next/server";

// "My Mind and Me" newsletter sign-up endpoint.
// TODO before launch: forward { email, name, source } to an email provider
// (e.g. Mailchimp, Kit or Resend audiences). Until then sign-ups are only logged.
export async function POST(req: Request) {
  let body: { email?: unknown; name?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON body with an email field." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "site";

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Enter an email address like name@example.com." }, { status: 400 });
  }

  console.log("[newsletter] new subscriber", { email: email.replace(/(.).+(@.*)/, "$1***$2"), hasName: !!name, source });
  return NextResponse.json({ ok: true });
}
