import SectionHeader from "./SectionHeader";

const pains = [
  {
    title: "The spreadsheet doesn't scale",
    body: "One master workbook, a dozen tabs, and whoever forgot to save last. Serial numbers get duplicated, formulas break, and nobody trusts the totals.",
  },
  {
    title: "No one knows who has what",
    body: "When a weapon or asset walks out the door, the record lives on a sign-out sheet in a binder—if it was written down at all.",
  },
  {
    title: "Compliance is a fire drill",
    body: "Qualifications lapse silently and maintenance slips. You find out an officer is out of date the week before an audit, not the month before it expires.",
  },
  {
    title: "Reports take days",
    body: "Building an inventory or chain-of-custody report means stitching tabs together by hand—hours of work for a number you should get in one click.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeader
          index="01"
          eyebrow="The problem"
          title="Most armories run on tools that were never built for them"
          intro="Excel, paper sign-out sheets, and legacy software that's clunky and hard to use. It works—until an audit, an incident, or a turnover in the armorer's chair proves it doesn't."
        />

        <div className="mt-14 border-t border-hairline">
          {pains.map((p, i) => (
            <div
              key={p.title}
              className="grid gap-3 border-b border-hairline py-7 sm:grid-cols-[3rem_1fr] sm:gap-10 md:grid-cols-[5rem_18rem_1fr]"
            >
              <span className="font-mono text-sm text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
