import { FileSpreadsheet, AlertTriangle, Clock, SearchX } from "lucide-react";

const pains = [
  {
    icon: FileSpreadsheet,
    title: "The spreadsheet doesn't scale",
    body: "One master workbook, a dozen tabs, and whoever forgot to save last. Serial numbers get duplicated, formulas break, and nobody trusts the totals.",
  },
  {
    icon: SearchX,
    title: "No one knows who has what",
    body: "When a weapon or asset walks out the door, the record lives on a sign-out sheet in a binder—if it was written down at all.",
  },
  {
    icon: AlertTriangle,
    title: "Compliance is a fire drill",
    body: "Qualifications lapse silently. Maintenance slips. You find out an officer is out of date the week before an audit, not the month before it expires.",
  },
  {
    icon: Clock,
    title: "Reports take days",
    body: "Building an inventory or chain-of-custody report means manually stitching tabs together—hours of work for a number you should get in one click.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          The problem
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Most armories run on tools that were never built for them
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Excel, paper sign-out sheets, and legacy software that&apos;s clunky and
          hard to use. It works—until an audit, an incident, or a turnover in
          the armorer&apos;s chair proves it doesn&apos;t.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {pains.map((p) => (
          <div
            key={p.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <p.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {p.title}
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
