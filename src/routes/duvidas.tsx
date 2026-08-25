import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessagesSquare } from "lucide-react";
import { faq, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/duvidas")({
  head: () => ({
    meta: [
      { title: "Dúvidas frequentes — Arch Forge" },
      {
        name: "description",
        content:
          "Prazos, orçamento, suporte e como a Inteligência Artificial pode ajudar: respostas para as principais dúvidas sobre os serviços da Arch Forge.",
      },
      { property: "og:title", content: "Dúvidas frequentes — Arch Forge" },
      {
        property: "og:description",
        content:
          "Respostas rápidas sobre prazos, orçamento, suporte e soluções com IA da Arch Forge.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }),
      },
    ],
  }),
  component: DuvidasPage,
});

function DuvidasPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="relative px-5 py-20">
      <div className="tech-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-3xl">
        <div className="mb-12 space-y-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Dúvidas</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Tire suas dúvidas
          </h1>
          <p className="text-muted-foreground">
            Não achou o que procurava? Nosso assistente virtual responde na hora, no botão
            no canto da tela.
          </p>
        </div>

        <div className="space-y-3">
          {faq.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.question}
                className="glass-panel overflow-hidden rounded-2xl transition-colors duration-300"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-[15px] font-medium">{item.question}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="glass-panel mt-12 flex flex-col items-center gap-4 rounded-2xl px-8 py-10 text-center">
          <MessagesSquare className="size-6 text-accent" />
          <p className="text-sm text-muted-foreground">
            Ainda com dúvida? Fale com nosso time e receba uma solução personalizada.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="bg-gradient-brand rounded-full px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-105"
          >
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
