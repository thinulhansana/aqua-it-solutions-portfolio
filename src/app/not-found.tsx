import Link from "next/link";
import { ArrowUpRight, Spark } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-80px)] w-full items-center overflow-hidden border-b border-sums-line bg-sums-bg py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,transparent_88%)]"
      />
      <div aria-hidden="true" className="orb -right-[8%] -top-[18%] -z-10 h-[560px] w-[560px] bg-[#ffb38f]/45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-4%] -z-10 select-none text-center font-display text-[34vw] font-semibold leading-none tracking-[-0.08em] text-sums-ink/[0.035]"
      >
        404
      </div>

      <div className="shell relative">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-sums-acc">
            <Spark className="h-3 w-3" /> Error 404 // Off the sitemap
          </span>
          <h1 className="sums-h1 mt-7 text-[clamp(4.5rem,14vw,11rem)] leading-[0.82] text-sums-ink">
            Lost in <span className="serif-accent font-normal text-sums-acc">space.</span>
          </h1>
          <p className="mt-7 max-w-[460px] text-[15.5px] leading-[1.78] text-sums-ink-2 sm:text-base">
            The page you&apos;re looking for has moved, shipped, or never
            existed. Let&apos;s get you back to something worth seeing.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="btn btn-ink !pl-6 !pr-2">
              <span>Back to home</span>
              <span className="btn-arrow">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/work" className="btn btn-line !pl-6 !pr-2">
              <span>Explore our work</span>
              <span className="btn-arrow">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/pricing" className="btn btn-line !pl-6 !pr-2">
              <span>View pricing</span>
              <span className="btn-arrow">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
