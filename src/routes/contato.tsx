import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Mail, MessageCircle, MessagesSquare } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Arch Forge" },
      {
        name: "description",
        content:
          "Fale com a Arch Forge pelo WhatsApp, Instagram ou e-mail e receba uma proposta personalizada de site, IA ou automação para sua empresa.",
      },
      { property: "og:title", content: "Contato — Arch Forge" },
      {
        property: "og:description",
        content:
          "WhatsApp, Instagram e e-mail da Arch Forge. Diagnóstico inicial gratuito.",
      },
    ],
  }),
  component: ContatoPage,
});

const channels = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Resposta rápida em horário comercial",
    href: whatsappLink,
    action: "Abrir conversa",
  },
  {
    icon: Instagram,
    title: "Instagram",
    text: "Bastidores, projetos e novidades",
    href: site.instagramUrl,
    action: "Seguir @archforge",
  },
  {
    icon: Mail,
    title: "E-mail",
    text: "Para propostas e documentos",
    href: `mailto:${site.email}`,
    action: site.email,
  },
];

function ContatoPage() {
  return (
    <div className="relative px-5 py-20">
      <div className="tech-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-4xl">
        <div className="mb-12 max-w-2xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Contato</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Vamos conversar?
          </h1>
          <p className="text-muted-foreground">
            Conte o desafio da sua empresa. Podemos apresentar uma solução personalizada,
            com escopo e prazo claros.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {channels.map((channel) => (
            <a
              key={channel.title}
              href={channel.href}
              target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="glass-panel group rounded-2xl p-7 transition-transform duration-500 hover:-translate-y-1.5"
            >
              <span className="bg-gradient-brand mb-5 grid size-10 place-items-center rounded-xl text-primary-foreground transition-transform duration-500 group-hover:rotate-6">
                <channel.icon className="size-5" />
              </span>
              <h2 className="text-lg font-medium">{channel.title}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{channel.text}</p>
              <p className="mt-5 truncate text-sm text-accent">{channel.action}</p>
            </a>
          ))}
        </div>

        <div className="glass-panel mt-6 flex flex-col items-start gap-3 rounded-2xl p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <MessagesSquare className="size-5 text-accent" />
            <p className="text-sm text-muted-foreground">
              Com pressa? O assistente virtual da Arch Forge responde dúvidas na hora.
            </p>
          </div>
          <span className="text-xs text-muted-foreground">
            Botão azul no canto inferior direito
          </span>
        </div>
      </div>
    </div>
  );
}
