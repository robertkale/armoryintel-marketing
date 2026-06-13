import { ArrowRight } from "lucide-react";
import { site } from "../site";

export default function CTA() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-md border border-navy-border/60 bg-navy px-6 py-14 sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px)",
              backgroundSize: "72px 100%",
            }}
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary-bright">
                Get started
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Retire the armory spreadsheet
              </h2>
              <p className="mt-4 leading-relaxed text-navy-foreground/70">
                See your department&apos;s inventory, custody, and compliance in
                one system. We&apos;ll walk you through it with your own workflow.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={site.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-md bg-primary-bright px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={site.signInUrl}
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30"
              >
                Sign in
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
