# Arch Forge — Site institucional

Site da Arch Forge: sites profissionais, Inteligência Artificial e soluções digitais.

Stack: TanStack Start (React 19 + Vite 7) + TypeScript + Tailwind CSS v4.

## O que já vem pronto

- Páginas: Início (`/`), Soluções (`/solucoes`), Dúvidas (`/duvidas`), Contato (`/contato`)
- Chatbot (assistente virtual) com respostas automáticas baseadas no FAQ
- Botões flutuantes de WhatsApp e Instagram
- Logo, favicon, tema escuro azul/ciano e SEO configurados

## Passo a passo para executar

1. Instale o Node.js 20+ (https://nodejs.org) — inclui o `npm`.
2. Descompacte o arquivo ZIP e abra a pasta no terminal:
   ```sh
   cd arch-forge
   ```
3. Instale as dependências:
   ```sh
   npm install
   ```
4. Rode em modo desenvolvimento:
   ```sh
   npm run dev
   ```
   Acesse http://localhost:8080 (a porta aparece no terminal).
5. Gerar a versão de produção:
   ```sh
   npm run build
   npm run preview
   ```

## Configurar seus contatos (importante)

Edite `src/lib/site.ts`:

```ts
whatsappNumber: "5519981221772",   // seu número com DDI+DDD, só dígitos
instagramUrl: "https://www.instagram.com/archforgejmk/",
email: "contato@seudominio.com.br",
```

As perguntas e respostas do FAQ e do chatbot também estão nesse arquivo (array `faq`) —
basta adicionar/editar itens; o chatbot usa o campo `keywords` para encontrar a resposta.

## Onde está cada coisa

| Caminho | Função |
| --- | --- |
| `src/routes/index.tsx` | Página inicial |
| `src/routes/solucoes.tsx` | Serviços/soluções |
| `src/routes/duvidas.tsx` | FAQ (accordion) |
| `src/routes/contato.tsx` | Canais de contato |
| `src/routes/__root.tsx` | Layout, cabeçalho, rodapé e metadados |
| `src/components/Chatbot.tsx` | Assistente virtual |
| `src/components/FloatingActions.tsx` | Botões flutuantes WhatsApp/Instagram/chat |
| `src/components/SiteChrome.tsx` | Cabeçalho e rodapé |
| `src/lib/site.ts` | Dados da empresa, contatos e FAQ |
| `src/styles.css` | Cores, fontes e efeitos visuais |
| `src/assets/arch-forge-logo.png` | Logo |
| `public/favicon.png` | Ícone do navegador |

## Publicar

- Mais simples: publicar direto pelo Lovable (botão Publish).
- Fora do Lovable: `npm run build` e suba a saída em qualquer host que suporte
  TanStack Start/Nitro (Cloudflare Workers, Vercel, Netlify).

## Integrações

O site é 100% front-end (sem banco de dados). As integrações ativas são links diretos:
WhatsApp (`wa.me`), Instagram e e-mail (`mailto:`), configuráveis em `src/lib/site.ts`.
O chatbot funciona localmente, sem custo nem chave de API.
