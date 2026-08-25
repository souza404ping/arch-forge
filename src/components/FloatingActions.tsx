import { useState } from "react";
import { Instagram, MessageCircle, MessagesSquare } from "lucide-react";
import { Chatbot } from "@/components/Chatbot";
import { site, whatsappLink } from "@/lib/site";

export function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <Chatbot open={chatOpen} onClose={() => setChatOpen(false)} />

      <div className="flex items-center gap-2.5">
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram da Arch Forge"
          className="glass-panel grid size-11 place-items-center rounded-full text-instagram transition-transform duration-300 hover:scale-110"
        >
          <Instagram className="size-5" />
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Falar no WhatsApp"
          className="glass-panel grid size-11 place-items-center rounded-full text-whatsapp transition-transform duration-300 hover:scale-110"
        >
          <MessageCircle className="size-5" />
        </a>

        <button
          onClick={() => setChatOpen((value) => !value)}
          aria-label={chatOpen ? "Fechar assistente" : "Abrir assistente virtual"}
          className="bg-gradient-brand glow-ring grid size-14 place-items-center rounded-full text-primary-foreground transition-transform duration-300 hover:scale-110"
        >
          <MessagesSquare className="size-6" />
          {!chatOpen && (
            <span className="absolute inline-flex size-14 animate-pulse-glow rounded-full bg-primary/40" />
          )}
        </button>
      </div>
    </div>
  );
}
