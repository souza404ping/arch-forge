import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Globe,
  LineChart,
  Settings2,
  Sparkles,
} from "lucide-react";
import logoUrl from "@/assets/arch-forge-logo.png";
const logo = { url: logoUrl };
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arch Forge — Tecnologia que faz sua empresa crescer" },
      {
        name: "description",
        content:
          "Desenvolvimento de sites, automações com Inteligência Artificial e soluções digitais sob medida para tornar sua empresa mais visível e eficiente.",
      },
      { property: "og:title", content: "Arch Forge — Tecnologia que faz sua empresa crescer" },
      {
        property: "og:description",
        content:
          "Sites profissionais, IA, automações e soluções personalizadas para conectar seu negócio às novas tecnologias.",
      },
    ],
  }),
  component: Index,
});

const services = [
  {
    icon: Globe,
    index: "01",
    title: "Sites profissionais",
    text: "Presença online que transmite credibilidade, carrega rápido e transforma visitantes em clientes.",
  },
  {
    icon: Bot,
    index: "02",
    title: "IA e automações",
    text: "Automatizamos tarefas repetitivas e atendimento para sua equipe economizar horas todas as semanas.",
  },
  {
    icon: LineChart,
    index: "03",
    title: "Presença digital",
    text: "Estratégia e otimização para sua marca ser encontrada e alcançar novos clientes de verdade.",
  },
  {
    icon: Settings2,
    index: "04",
    title: "Soluções sob medida",
    text: "Sistemas e ferramentas desenhados para o fluxo real da sua empresa, sem inchaço nem gambiarra.",
  },
];

function Index() {
  return (
    <div>
      <section className="relative overflow-hidden px-5 pb-24 pt-20 md:pt-28">
        <div className="tech-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-28 left-1/2 size-[34rem] -translate-x-1/2 animate-pulse-glow rounded-full bg-primary/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-7">
            <span className="animate-rise-in inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-accent" />
              Sites · Inteligência Artificial · Automação
            </span>

            <h1 className="animate-rise-in text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl [animation-delay:120ms]">
              Tecnologia que faz sua empresa{" "}
              <span className="text-gradient">crescer</span>
            </h1>

            <p className="animate-rise-in max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg [animation-delay:220ms]">
              Somos a Arch Forge, especializados em desenvolvimento de sites, soluções
              digitais e Inteligência Artificial. Usamos tecnologia para tornar seu negócio
              mais visível, eficiente e preparado para crescer.
            </p>

            <div className="animate-rise-in flex flex-wrap gap-3 [animation-delay:320ms]">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="bg-gradient-brand glow-ring group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-105"
              >
                Falar com um especialista
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <Link
                to="/solucoes"
                className="inline-flex items-center rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
              >
                Ver soluções
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-6 animate-pulse-glow rounded-full bg-accent/25 blur-3xl" />
            <img
              src={logo.url}
              alt="Logotipo da Arch Forge"
              className="animate-float-slow relative w-full rounded-3xl border border-border/70 object-cover shadow-[var(--shadow-soft)]"
            />
          </div>
        </div>
      </section>

      <section className="relative border-y border-border/70 bg-surface/30 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              Como ajudamos
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Quatro frentes para destravar o crescimento
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="glass-panel group relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1.5"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="bg-gradient-brand grid size-10 place-items-center rounded-xl text-primary-foreground transition-transform duration-500 group-hover:rotate-6">
                    <service.icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {service.index}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-medium">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.text}
                </p>
                <span className="bg-gradient-brand absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="glass-panel relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-8 py-14 text-center md:px-14">
          <div className="shimmer pointer-events-none absolute inset-0" />
          <h2 className="relative text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Vamos conversar?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">
            Podemos apresentar uma solução personalizada para a sua empresa. O diagnóstico
            inicial é gratuito e leva poucos minutos.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="bg-gradient-brand rounded-full px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-105"
            >
              Chamar no WhatsApp
            </a>
            <Link
              to="/duvidas"
              className="rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium transition-colors hover:border-accent/60"
            >
              Tirar dúvidas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
