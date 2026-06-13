import { MapPin, PenLine, RotateCcw, FileCheck2 } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    step: "01",
    title: "Issue",
    body: "Scan the asset, pick the officer, capture condition and a signature. The item flips to “checked out” instantly.",
  },
  {
    icon: MapPin,
    step: "02",
    title: "Track",
    body: "Issue location is GPS-stamped and the assignment shows on the dashboard. You always know who holds what, right now.",
  },
  {
    icon: RotateCcw,
    step: "03",
    title: "Return",
    body: "On check-in, record condition and location again. Any change between issue and return is captured automatically.",
  },
  {
    icon: FileCheck2,
    step: "04",
    title: "Prove it",
    body: "Every step is written to an immutable audit log. Pull a chain-of-custody report for any item, any time.",
  },
];

export default function Custody() {
  return (
    <section id="custody" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Chain of custody
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          A defensible record behind every asset
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          From the moment an item is issued to the moment it&apos;s returned, Armory
          Intel keeps a complete, time-stamped history—so the answer to “where
          was this and who had it?” is always one search away.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.step} className="relative rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                <s.icon className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-semibold text-slate-300">
                {s.step}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
