import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";
import logoUrl from "@/assets/arch-forge-logo.png";
const logo = { url: logoUrl };
import { site, whatsappLink } from "@/lib/site";

const navItems = [
  { to: "/", label: "Início" },
  { to: "/solucoes", label: "Soluções" },
  { to: "/duvidas", label: "Dúvidas" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="group flex items-center gap-2.5">
          <img
            src={logo.url}
            alt="Arch Forge"
            className="size-9 rounded-lg object-cover object-[62%_28%] transition-transform duration-500 group-hover:scale-110"
          />
          <span className="text-base font-semibold tracking-tight">Arch Forge</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-foreground" }}
              className="relative transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="bg-gradient-brand rounded-full px-4 py-2 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-105"
        >
          Vamos conversar
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src={logo.url}
              alt="Arch Forge"
              className="size-8 rounded-lg object-cover object-[62%_28%]"
            />
            <span className="font-semibold tracking-tight">Arch Forge</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Seu negócio conectado às novas tecnologias. Sites, IA e soluções digitais sob
            medida.
          </p>
        </div>

        <div className="flex gap-12 text-sm">
          <div className="space-y-2.5">
            <p className="font-medium">Navegação</p>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="space-y-2.5">
            <p className="font-medium">Contato</p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Instagram className="size-4" /> Instagram
            </a>
            <a
              href={`mailto:${site.email}`}
              className="block text-muted-foreground transition-colors hover:text-foreground"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70 px-5 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Arch Forge · Tecnologia que faz sua empresa crescer
      </div>
    </footer>
  );
}
