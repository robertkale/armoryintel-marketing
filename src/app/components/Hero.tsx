import Image from "next/image";
import {
  ArrowRight,
  ArrowRightLeft,
  Check,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";
import { site } from "../site";

const proof = [
  "Replaces spreadsheets & paper logs",
  "Stands up in days, not months",
  "Built for CJIS-minded agencies",
];

// Live events that cycle over the dashboard, so the hero shows the system
// working rather than a still frame.
const events = [
  {
    icon: ArrowRightLeft,
    tone: "text-primary-bright bg-primary-bright/15",
    title: "Checked out · Glock 45 Gen6",
    detail: "Ofc. Ethan Tremblay · due back 18:00",
    time: "14:32",
    position: "left-3 top-[18%] sm:-left-6 lg:-left-14",
  },
  {
    icon: TriangleAlert,
    tone: "text-warn bg-warn/15",
    title: "Qualification expiring",
    detail: "Cpl. Jordan Bishop · Patrol Rifle · 2 days left",
    time: "14:33",
    position: "right-3 top-[34%] sm:-right-6 lg:-right-14",
  },
  {
    icon: RotateCcw,
    tone: "text-ok bg-ok/15",
    title: "Returned · condition Good",
    detail: "Colt M4 LE6920 · GPS stamped · signed",
    time: "14:35",
    position: "left-6 top-[58%] sm:left-[12%]",
  },
];

const fadeMask = "linear-gradient(to bottom, #000 62%, transparent 100%)";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px)",
          backgroundSize: "96px 100%",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[38%] left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary-bright/20 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:pt-24">
        <div className="max-w-4xl">
          <p className="anim-rise text-base font-medium text-navy-foreground/75">
            Equipment logistics &amp; readiness for police and sheriff&apos;s
            departments
          </p>

          <h1
            className="anim-rise mt-5 font-display text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Your armory belongs in a system of record.{" "}
            <span className="text-navy-foreground/50">Not a spreadsheet.</span>
          </h1>

          <p
            className="anim-rise mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-navy-foreground/80 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Manage every weapon, vehicle, and piece of gear from receipt to
            retirement: who has it, whether it&apos;s serviceable, whether
            they&apos;re qualified to carry it, and an audit-ready history
            behind every move.
          </p>

          <div
            className="anim-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href={site.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-primary-bright px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.signInUrl}
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Sign in to your agency
            </a>
          </div>

          <ul
            className="anim-rise mt-9 flex flex-wrap gap-x-7 gap-y-2.5 text-[15px] text-navy-foreground/75"
            style={{ animationDelay: "320ms" }}
          >
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary-bright" strokeWidth={2.5} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-16 sm:mt-20">
          <div className="stage-in">
            <div
              className="overflow-hidden rounded-t-xl border border-b-0 border-white/10 shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.6)]"
              style={{ WebkitMaskImage: fadeMask, maskImage: fadeMask }}
            >
              <Image
                src="/screens/dashboard.png"
                alt="Armory Intel dashboard showing inventory totals, qualification compliance, and recent activity for a police department"
                width={3260}
                height={1896}
                priority
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div aria-hidden className="hidden sm:block">
            {events.map((e, i) => (
              <div
                key={e.title}
                className={`toast-cycle absolute ${e.position} flex w-[330px] items-start gap-3 rounded-lg border border-white/10 bg-navy-accent/90 p-3.5 shadow-2xl shadow-black/50 backdrop-blur-md`}
                style={{ animationDelay: `${1.4 + i * 4}s` }}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${e.tone}`}
                >
                  <e.icon className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[15px] font-semibold text-white">
                      {e.title}
                    </span>
                    <span className="font-mono text-xs text-navy-foreground/55">
                      {e.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-navy-foreground/70">
                    {e.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
