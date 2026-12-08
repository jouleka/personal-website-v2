import { contactBodyError, contactError, readContactBody, validateContactHeaders } from "@/lib/contact-security";
import { readTurnstileToken, verifyTurnstile } from "@/lib/turnstile";

export async function POST(request: Request) {
  const invalidHeaders = validateContactHeaders(request);
  if (invalidHeaders) return invalidHeaders;

  let token: string | null;
  try {
    const body = JSON.parse(await readContactBody(request));
    token = readTurnstileToken(body?.turnstileToken);
  } catch (error) {
    return contactBodyError(error);
  }
  if (!token) return contactError(400, "Please complete the verification check.");

  const number = process.env.WHATSAPP_NUMBER;
  if (!number || !/^[1-9]\d{6,14}$/.test(number)) {
    return contactError(503, "WhatsApp is temporarily unavailable.");
  }
  const verified = await verifyTurnstile(token, request, process.env.TURNSTILE_SECRET_KEY, fetch, "whatsapp");
  if (!verified.ok) return contactError(verified.status, verified.error);

  const url = new URL(number, "https://wa.me");
  url.searchParams.set("text", "Hi Jurgen! I found you through your portfolio.");
  return Response.json({ url: url.href }, { headers: { "Cache-Control": "private, no-store" } });
}
