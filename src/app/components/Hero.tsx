import { ArrowRight, Check } from "lucide-react";
import { site } from "../site";
import BrowserFrame from "./BrowserFrame";

const proof = [
  "Replaces spreadsheets & paper logs",
  "Stand up in days, not months",
  "Built for CJIS-minded agencies",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      {/* ambient brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "oklch(0.58 0.22 275)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary-bright/60" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-foreground/70">
                For police &amp; sheriff&apos;s departments
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Your armory belongs in a system of record—
              <span className="text-primary-bright"> not a spreadsheet.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-foreground/75">
              Armory Intel gives your department one place to track every
              weapon, accessory, and asset—who has it, where it is, when it&apos;s
              due back, and a complete, audit-ready history behind every move.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={site.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary-bright px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5"
              >
                Book a demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={site.signInUrl}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Sign in to your agency
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {proof.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2 text-sm text-navy-foreground/80"
                >
                  <Check className="h-4 w-4 text-primary-bright" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-3xl bg-white/5 blur-2xl"
            />
            <BrowserFrame
              src="/screens/dashboard.png"
              alt="Armory Intel dashboard showing inventory totals, qualification compliance, and recent activity for a police department"
              width={3260}
              height={1896}
              priority
              className="relative"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
