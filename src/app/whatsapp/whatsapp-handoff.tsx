"use client";

import { useRef, useState } from "react";
import Turnstile from "@/components/sketch/turnstile";

export default function WhatsAppHandoff() {
  const sending = useRef(false);
  const [error, setError] = useState("");
  function retry() {
    sending.current = false;
    setError("");
  }

  async function openChat(token: string | null) {
    if (!token || sending.current) return;
    sending.current = true;
    try {
      const response = await fetch("/api/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ turnstileToken: token }),
        signal: AbortSignal.timeout(12000),
      });
      if (response.status === 429) {
        setError("A few requests came through at once. Try again in a minute.");
        return;
      }
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!result || typeof result !== "object" || !("url" in result) ||
          typeof result.url !== "string" || new URL(result.url).origin !== "https://wa.me") {
        throw new Error();
      }
      window.location.replace(result.url);
    } catch {
      setError("WhatsApp couldn’t open. Try again or email me below.");
    }
  }

  return (
    <>
      <p role="status">{error || "A quick human check, then WhatsApp will open."}</p>
      {error ? (
        <button type="button" className="btn btn--whatsapp" onClick={retry}>Try again</button>
      ) : (
        <Turnstile
          action="whatsapp"
          onToken={openChat}
          onError={() => setError("The human check couldn’t load. Try again or email me below.")}
        />
      )}
      <noscript>Enable JavaScript to open WhatsApp, or use email below.</noscript>
    </>
  );
}
