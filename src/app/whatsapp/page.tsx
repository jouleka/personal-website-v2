import type { Metadata } from "next";
import { Mail, MessageCircleMore } from "lucide-react";
import WhatsAppHandoff from "./whatsapp-handoff";

export const metadata: Metadata = {
  title: "Chat on WhatsApp",
  robots: { index: false, follow: false },
};

export default function WhatsAppPage() {
  return (
    <main className="whatsapp-page">
      <section className="whatsapp-card">
        <MessageCircleMore size={42} aria-hidden="true" />
        <h1>Chat with Jurgen</h1>
        <WhatsAppHandoff />
        <a className="whatsapp-back" href="mailto:lekacoding@gmail.com">
          <Mail size={16} aria-hidden="true" /> Contact me by email
        </a>
      </section>
    </main>
  );
}
