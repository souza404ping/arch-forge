import { useEffect, useRef, useState } from "react";
import { Bot, Send, X, Sparkles } from "lucide-react";
import { faq, whatsappLink } from "@/lib/site";

type Message = { id: number; from: "bot" | "user"; text: string };

const greeting =
  "Olá! Sou o assistente da Arch Forge. Posso explicar nossos serviços, prazos, orçamento e como a IA pode ajudar sua empresa. O que você quer saber?";

const suggestions = [
  "Quais serviços vocês oferecem?",
  "Quanto custa um site?",
  "Qual o prazo de entrega?",
  "Como a IA ajuda meu negócio?",
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function answerFor(input: string): string {
  const text = normalize(input);

  if (/(oi|ola|bom dia|boa tarde|boa noite|eai)\b/.test(text) && text.length < 22) {
    return "Olá! 👋 Sou o Arch Assistant, assistente virtual da Arch Forge. Posso ajudar você a conhecer nossas soluções, tirar dúvidas ou iniciar um projeto.";
  }
  if (/(obrigad|valeu|show|legal|perfeito)/.test(text)) {
    return "Eu que agradeço! Se quiser falar direto com nosso time, é só tocar no botão do WhatsApp aqui do lado. 🚀";
  }

  let best: { score: number; answer: string } | null = null;
  for (const item of faq) {
    let score = 0;
    for (const keyword of item.keywords) {
      if (text.includes(normalize(keyword))) score += 2;
    }
    for (const word of normalize(item.question).split(/\W+/)) {
      if (word.length > 4 && text.includes(word)) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: item.answer };
    }
  }

  if (best) return best.answer;

  return "Ainda não tenho essa resposta pronta, mas nosso time responde rapidinho. Chame no WhatsApp que apresentamos uma solução personalizada para sua empresa. Enquanto isso, posso falar sobre serviços, prazos, orçamento, IA ou suporte.";
}

export function Chatbot({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: greeting },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing, open]);

  function send(value: string) {
    const text = value.trim();
    if (!text || typing) return;
    setInput("");
    setMessages((prev) => [...prev, { id: prev.length, from: "user", text }]);
    setTyping(true);
    const reply = answerFor(text);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: prev.length, from: "bot", text: reply }]);
      setTyping(false);
    }, 650);
  }

  if (!open) return null;

  return (
    <div className="glass-panel animate-bubble-in mb-3 flex h-[30rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl">
      <div className="bg-gradient-brand flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-background/25">
            <Bot className="size-4 text-primary-foreground" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-primary-foreground">Forge Assistant</p>
            <p className="text-[10px] uppercase tracking-widest text-primary-foreground/75">
              online agora
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Fechar chat"
          className="rounded-full p-1 text-primary-foreground/80 transition-colors hover:bg-background/20 hover:text-primary-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.from === "bot"
                ? "animate-bubble-in max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2.5 text-[13px] leading-relaxed text-secondary-foreground"
                : "animate-bubble-in ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-[13px] leading-relaxed text-primary-foreground"
            }
          >
            {message.text}
          </div>
        ))}

        {typing && (
          <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-tl-sm bg-secondary px-3 py-3">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
                style={{ animationDelay: `${i * 120}ms` }}
              />
            ))}
          </div>
        )}

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => send(item)}
                className="rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-border px-3 py-3"
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Digite sua dúvida..."
          className="min-w-0 flex-1 rounded-full border border-input bg-background/60 px-4 py-2 text-[13px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent/70"
        />
        <button
          type="submit"
          aria-label="Enviar mensagem"
          className="bg-gradient-brand grid size-9 shrink-0 place-items-center rounded-full text-primary-foreground transition-transform hover:scale-105"
        >
          <Send className="size-4" />
        </button>
      </form>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-1.5 border-t border-border bg-surface px-4 py-2.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <Sparkles className="size-3 text-accent" />
        Prefere falar com uma pessoa? Chame no WhatsApp
      </a>
    </div>
  );
}
