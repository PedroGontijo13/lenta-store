import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16 lg:py-24">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
        This page isn&apos;t in the store
      </h1>
      <p className="mt-4 text-lg text-muted">
        The product may have been removed, or the link is wrong.
      </p>
      <Link href="/" className="key mt-8">
        See the gear
      </Link>
    </section>
  );
}
