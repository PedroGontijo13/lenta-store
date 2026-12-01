export default function Footer() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-6xl px-5 pb-10 sm:px-8">
      <div className="flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-baseline sm:justify-between">
        <p>
          Lenta Store is a demo shop. Checkout runs in Stripe test mode, so no
          real money moves.
        </p>
        <p className="shrink-0">
          Built by{" "}
          <a
            href="https://github.com/PedroGontijo13/lenta-store"
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Pedro Gontijo
          </a>
        </p>
      </div>
    </footer>
  );
}
