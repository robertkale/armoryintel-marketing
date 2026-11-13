import { ArrowRight } from "lucide-react";
import { site } from "../site";

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-hairline bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px)",
          backgroundSize: "96px 100%",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-28">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary-bright">Get started</p>
            <h2 className="mt-3 font-display text-[2rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">
              Retire the armory spreadsheet
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-navy-foreground/80 sm:text-xl">
              See your department&apos;s inventory, custody, and compliance in one
              system. We&apos;ll walk you through it with your own workflow.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={site.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-primary-bright px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary"
            >
              Book a demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.signInUrl}
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/30"
            >
              Sign in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
