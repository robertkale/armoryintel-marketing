import { ArrowRight } from "lucide-react";
import { site } from "../site";
import BrowserFrame from "./BrowserFrame";

const proof = [
  "Replaces spreadsheets & paper logs",
  "Stands up in days, not months",
  "Built for CJIS-minded agencies",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      {/* blueprint column guides — subtle, technical, not a glow blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px)",
          backgroundSize: "96px 100%",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-navy-foreground/70">
              <span className="text-primary-bright">▍</span>
              For police &amp; sheriff&apos;s departments
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Your armory belongs in a system of record.
              <span className="mt-2 block text-navy-foreground/55">
                Not a spreadsheet.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-foreground/75">
              Track every weapon, accessory, and asset in one place—who has it,
              where it is, when it&apos;s due back, and a complete, audit-ready
              history behind every move.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={site.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-md bg-primary-bright px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={site.signInUrl}
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30"
              >
                Sign in to your agency
              </a>
            </div>

            <ul className="mt-10 grid gap-y-2 border-t border-white/10 pt-6 font-mono text-[13px] text-navy-foreground/70 sm:grid-cols-1">
              {proof.map((p, i) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="text-primary-bright">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <BrowserFrame
            src="/screens/dashboard.png"
            alt="Armory Intel dashboard showing inventory totals, qualification compliance, and recent activity for a police department"
            width={3260}
            height={1896}
            priority
          />
        </div>
      </div>
    </section>
  );
}
