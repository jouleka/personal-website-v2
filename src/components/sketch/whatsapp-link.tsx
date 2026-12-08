import { MessageCircleMore } from "lucide-react";

export default function WhatsAppLink() {
  return (
    <a href="/whatsapp" rel="nofollow" className="btn btn--whatsapp">
      <MessageCircleMore size={20} aria-hidden="true" /> Chat on WhatsApp
    </a>
  );
}
