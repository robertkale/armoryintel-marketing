import { ArrowRight } from "lucide-react";
import { site } from "../site";

export default function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
          style={{ background: "oklch(0.58 0.22 275)" }}
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Retire the armory spreadsheet
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-foreground/75">
            See how your department&apos;s inventory, custody, and compliance look
            in one system. We&apos;ll walk you through it with your own workflow.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Book a demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.signInUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Sign in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
