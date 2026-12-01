# Lenta Store

E-commerce de periféricos gamer feito com **Next.js** e **Stripe**: catálogo, página de produto, carrinho e checkout com pagamento.

🔗 **Demo:** https://lenta-store.vercel.app

O checkout roda em modo de teste da Stripe. Para pagar, use o cartão `4242 4242 4242 4242`, qualquer data futura e qualquer CVC.

## Funcionalidades
- Catálogo e preços lidos direto da conta Stripe, com cache de 5 minutos
- Página de produto renderizada no servidor (o link funciona ao recarregar ou compartilhar)
- Carrinho com quantidades, remoção e total, salvo no navegador (**Zustand** + `localStorage`)
- Botão para colocar o setup completo no carrinho de uma vez
- Checkout com **Stripe Checkout** (rota `app/api/checkout`, itens validados no servidor) e páginas de sucesso e cancelamento

## Stack
Next.js 15 (App Router) · React 19 · Tailwind CSS · Zustand · Stripe

## Como rodar
```bash
npm install
# .env.local
STRIPE_SECRET=sua_chave_secreta_de_teste
npm run dev
```

Os produtos exibidos são os preços ativos (pagamento único) da conta Stripe dona da chave.
