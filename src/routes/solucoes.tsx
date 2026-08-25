import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Globe, LineChart, Settings2 } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      { title: "Soluções digitais e IA — Arch Forge" },
      {
        name: "description",
        content:
          "Conheça as soluções da Arch Forge: sites profissionais, automações com Inteligência Artificial, presença digital e sistemas personalizados.",
      },
      { property: "og:title", content: "Soluções digitais e IA — Arch Forge" },
      {
        property: "og:description",
        content:
          "Sites, IA, automações e sistemas sob medida para empresas que querem crescer com tecnologia.",
      },
    ],
  }),
  component: SolucoesPage,
});

const solutions = [
  {
    icon: Globe,
    title: "Sites e landing pages",
    text: "Criamos sites profissionais que aumentam a divulgação e a credibilidade da sua marca.",
    items: [
      "Design exclusivo alinhado à sua identidade",
      "Performance e versão mobile impecáveis",
      "SEO técnico para ser encontrado no Google",
      "Formulários e integração com WhatsApp",
    ],
  },
  {
    icon: Bot,
    title: "Inteligência Artificial e automações",
    text: "Utilizamos IA para otimizar tarefas e devolver tempo para o seu time.",
    items: [
      "Assistentes virtuais para atendimento",
      "Automação de rotinas e planilhas",
      "Geração e organização de conteúdo",
      "Integrações entre as ferramentas que você já usa",
    ],
  },
  {
    icon: LineChart,
    title: "Presença digital",
    text: "Melhoramos sua presença online para alcançar novos clientes.",
    items: [
      "Estrutura de conteúdo e posicionamento",
      "Google Meu Negócio e redes sociais",
      "Métricas e acompanhamento de resultados",
      "Páginas de campanha para conversão",
    ],
  },
  {
    icon: Settings2,
    title: "Sistemas personalizados",
    text: "Desenvolvemos soluções sob medida para facilitar o dia a dia da empresa.",
    items: [
      "Painéis internos e controle de dados",
      "Catálogos, agendamentos e pedidos",
      "Relatórios automáticos",
      "Evolução contínua junto com o negócio",
    ],
  },
];

function SolucoesPage() {
  return (
    <div className="relative px-5 py-20">
      <div className="tech-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-5xl">
        <div className="mb-14 max-w-2xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Soluções</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Tecnologia aplicada ao que sua empresa realmente precisa
          </h1>
          <p className="text-muted-foreground">
            Cada projeto começa com um diagnóstico. Depois combinamos as frentes abaixo na
            medida certa para o seu momento.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((solution) => (
            <article
              key={solution.title}
              className="glass-panel group rounded-2xl p-8 transition-transform duration-500 hover:-translate-y-1.5"
            >
              <span className="bg-gradient-brand mb-6 grid size-11 place-items-center rounded-xl text-primary-foreground transition-transform duration-500 group-hover:rotate-6">
                <solution.icon className="size-5" />
              </span>
              <h2 className="text-xl font-medium">{solution.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{solution.text}</p>
              <ul className="mt-5 space-y-2.5">
                {solution.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="bg-gradient-brand rounded-full px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-105"
          >
            Pedir uma proposta
          </a>
          <Link
            to="/duvidas"
            className="rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium transition-colors hover:border-accent/60"
          >
            Ver dúvidas frequentes
          </Link>
        </div>
      </div>
    </div>
  );
}
