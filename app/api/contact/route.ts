import { NextResponse } from "next/server";
import { checkContact, readContact } from "../../contact-section/contactFields";

export const maxDuration = 30;

/**
 * Receives the contact form and passes it to the Google script, which adds a
 * row to the sheet and sends the email. See google-sheet/contact-form.gs.
 * CONTACT_SHEET_URL is that script's web app address. It is kept on the server
 * so it never appears on the public page.
 */
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
    if (!data || typeof data !== "object") throw new Error("Not an object");
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // People never see this field, so only bots fill it in
  if (data.website) return NextResponse.json({ ok: true });

  const contact = readContact(data);
  const errors = checkContact(contact);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const url = process.env.CONTACT_SHEET_URL;
  if (!url) {
    console.error("Contact form: CONTACT_SHEET_URL is not set");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });
    // Google answers 200 with a web page when the script is not set up right,
    // so only its own { ok: true } counts as saved
    const result = await response.json();
    if (!result?.ok) throw new Error(result?.error || "Not saved");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form: could not save", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
