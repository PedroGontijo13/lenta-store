# Lenta Store

E-commerce feito com **Next.js** e **Stripe**: vitrine de produtos, página de produto, carrinho e checkout com pagamento.

🔗 **Demo:** https://lenta-store.vercel.app

## Funcionalidades
- Loja com listagem e página de produto
- Carrinho com estado global (**Zustand**)
- Checkout com **Stripe** (rota `app/api/checkout`) e páginas de sucesso e cancelamento

## Stack
Next.js (App Router) · React · Tailwind CSS · Zustand · Stripe · Font Awesome

## Como rodar
```bash
npm install
# .env.local
STRIPE_SECRET=sua_chave_secreta_de_teste
npm run dev
```
