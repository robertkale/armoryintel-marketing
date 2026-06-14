import SectionHeader from "./SectionHeader";

const steps = [
  {
    step: "01",
    title: "Issue",
    body: "Scan the asset, pick the officer, capture condition and a signature. The item flips to checked-out instantly.",
  },
  {
    step: "02",
    title: "Track",
    body: "Issue location is GPS-stamped and the assignment shows on the dashboard. You always know who holds what, right now.",
  },
  {
    step: "03",
    title: "Return",
    body: "On check-in, record condition and location again. Any change between issue and return is captured automatically.",
  },
  {
    step: "04",
    title: "Prove it",
    body: "Every step is written to the audit log. Pull a chain-of-custody report for any item, any time.",
  },
];

export default function Custody() {
  return (
    <section id="custody" className="border-t border-hairline bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary-bright">
            <span>04</span>
            <span className="h-px w-6 bg-primary-bright/40" />
            <span className="text-navy-foreground/60">Chain of custody</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-[2.5rem] sm:leading-[1.1]">
            A defensible record behind every asset
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-foreground/70">
            From the moment an item is issued to the moment it&apos;s returned,
            Armory Intel keeps a complete, time-stamped history—so the answer to
            &ldquo;where was this and who had it?&rdquo; is always one search away.
          </p>
        </div>

        <div className="mt-14 grid border-l border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="border-r border-b border-white/10 p-7 first:border-t sm:border-b-0"
            >
              <div className="font-mono text-2xl font-semibold text-primary-bright">
                {s.step}
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/65">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
