# pauloroberto.cloud — portfólio

Next.js 15 + React 19, sem dependências de UI. Vibe de dev mobile: carrossel 3D em cilindro (CSS 3D puro),
lock screen com notificações no hero e um chat com RAG no formato de app de mensagens.

- Conteúdo (apps, stack, carreira): `src/content/profile.ts`
- Carrossel: `src/components/CylinderCarousel.tsx` (gira com scroll, arrasto e setas do teclado)
- Chat: `src/components/Chat.tsx` → `POST {NEXT_PUBLIC_API_URL}/chat`

```bash
cp .env.example .env.local
npm install
npm run dev
```
