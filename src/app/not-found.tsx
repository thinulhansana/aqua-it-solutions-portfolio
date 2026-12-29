import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-5 py-24 text-center bg-sums-bg border-b border-sums-line">
      <div className="max-w-lg flex flex-col items-center gap-5">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
          HTTP 404 // PAGE NOT FOUND
        </span>
        <h1 className="sums-h1 text-6xl text-sums-ink">404</h1>
        <p className="text-base text-sums-ink-2 leading-relaxed">
          That page does not exist. Explore our web design packages or shipped
          client work instead.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="rounded-md bg-sums-acc text-white px-5 py-2.5 text-sm font-medium hover:opacity-90"
          >
            Back Home →
          </Link>
          <Link
            href="/pricing"
            className="rounded-md border border-sums-line bg-sums-paper px-5 py-2.5 text-sm font-medium text-sums-ink hover:border-sums-ink"
          >
            View Pricing
          </Link>
          <Link
            href="/work"
            className="rounded-md border border-sums-line bg-sums-paper px-5 py-2.5 text-sm font-medium text-sums-ink hover:border-sums-ink"
          >
            View Work
          </Link>
        </div>
      </div>
    </section>
  );
}
