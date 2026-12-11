"use client";

import { useEffect, useState } from "react";
import {
  ArrowRightLeft,
  FileText,
  MapPin,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { useInView } from "./useInView";

const STEP_MS = 2200;
// Ticks per loop: four steps, then a pause with the full record showing.
const TICKS = 7;

const steps: {
  title: string;
  body: string;
  icon: LucideIcon;
  event: string;
  when: string;
  detail: string;
}[] = [
  {
    title: "Issue",
    body: "Scan the asset, pick the officer, capture condition and a signature. The item flips to checked out instantly.",
    icon: ArrowRightLeft,
    event: "Checked out to Ofc. Ethan Tremblay",
    when: "Nov 12 · 06:42",
    detail: "Condition Good · signed · authorized by Sgt. on duty",
  },
  {
    title: "Track",
    body: "The assignment shows on the dashboard, with the issue location GPS-stamped unless your agency turns location capture off. You always know who holds what, right now.",
    icon: MapPin,
    event: "On assignment · Patrol, Unit 14",
    when: "06:42 – 17:55",
    detail: "GPS 41.4993, -81.6944 · visible on dashboard",
  },
  {
    title: "Return",
    body: "On check-in, record condition and location again. Any change between issue and return is captured automatically.",
    icon: RotateCcw,
    event: "Checked in by Ofc. Ethan Tremblay",
    when: "Nov 12 · 17:55",
    detail: "Condition Good · no change since issue",
  },
  {
    title: "Prove it",
    body: "Every step is written to the audit log. Pull a custody history report for any item, any time.",
    icon: FileText,
    event: "Custody history report exported",
    when: "Nov 13 · 09:10",
    detail: "By Chief Marcus Lawson · PDF, 3 pages",
  },
];

export default function Custody() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const [tick, setTick] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const id = setInterval(() => setTick((t) => (t + 1) % TICKS), STEP_MS);
    return () => clearInterval(id);
  }, [inView, reducedMotion]);

  const lit = reducedMotion ? steps.length - 1 : inView ? Math.min(tick, steps.length - 1) : -1;

  return (
    <section id="custody" className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Custody history"
          title="A defensible record behind every asset"
          intro="From the moment an item is issued to the moment it's returned, Armory Intel keeps a complete, time-stamped history. “Where was this, and who had it?” is always one search away."
        />

        <div
          ref={ref}
          className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
        >
          <ol className="relative">
            {steps.map((s, i) => {
              const on = i <= lit;
              const last = i === steps.length - 1;
              return (
                <li key={s.title} className="relative flex gap-5 pb-9 last:pb-0">
                  {!last ? (
                    <span className="absolute top-10 bottom-0 left-[19px] w-0.5 bg-hairline">
                      <span
                        className="block h-full w-full origin-top bg-primary transition-transform duration-[1800ms] ease-linear"
                        style={{ transform: `scaleY(${i < lit ? 1 : 0})` }}
                      />
                    </span>
                  ) : null}
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                      on
                        ? "border-primary bg-primary text-white shadow-[0_0_0_6px] shadow-primary/15"
                        : "border-hairline bg-background text-muted-foreground"
                    }`}
                  >
                    <s.icon className="h-[18px] w-[18px]" />
                  </span>
                  <div
                    className={`pt-1.5 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}
                  >
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                      {s.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="overflow-hidden rounded-xl border border-navy-border bg-app text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.55)] lg:sticky lg:top-28">
            <div className="border-b border-white/8 px-5 py-4">
              <div className="font-mono text-xs text-navy-foreground/60">
                HC-FA-G45-014
              </div>
              <div className="mt-0.5 flex items-center justify-between gap-3">
                <span className="text-lg font-semibold">Glock 45 Gen6</span>
                <span className="text-xs font-medium text-navy-foreground/60">
                  Custody history
                </span>
              </div>
            </div>
            <ul className="space-y-1 p-3 sm:p-4">
              {steps.map((s, i) => {
                const on = i <= lit;
                return (
                  <li
                    key={s.title}
                    className={`flex gap-3.5 rounded-lg px-3 py-3 transition-all duration-500 ${
                      on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-25"
                    } ${i === lit ? "bg-white/[0.06]" : ""}`}
                  >
                    <s.icon
                      className={`mt-0.5 h-4 w-4 shrink-0 ${on ? "text-primary-bright" : "text-navy-foreground/40"}`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-[15px] font-semibold">{s.event}</span>
                        <span className="font-mono text-xs text-navy-foreground/55">
                          {s.when}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[13px] text-navy-foreground/65">
                        {s.detail}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
