"use client";

import SectionHeader from "./SectionHeader";
import { useInView } from "./useInView";

const pains = [
  {
    title: "Equipment you can't locate",
    body: "When a rifle, radio, or vehicle leaves the building, the record lives on a sign-out sheet in a binder, if it was written down at all.",
  },
  {
    title: "Officers carrying what they're not qualified on",
    body: "Qualifications lapse silently, and nothing connects an expired rifle qualification to the rifle still assigned to that officer.",
  },
  {
    title: "Service that slips",
    body: "Maintenance intervals live in someone's head or a calendar reminder. Overdue items stay in service until something fails.",
  },
  {
    title: "Audits that take days",
    body: "Answering \"where is it, who had it, and was it serviceable?\" means stitching tabs and binders together by hand.",
  },
];

const columns = ["Serial #", "Item", "Issued to", "Out", "Qual exp."];

// `flag` indexes into `flags`; `pill` marks the cell that carries the callout.
type Cell = { v: string; flag?: number; pill?: boolean; mono?: boolean; muted?: boolean };

const rows: Cell[][] = [
  [{ v: "HC-FA-G45-014", mono: true, flag: 0 }, { v: "Glock 45 Gen6" }, { v: "Tremblay" }, { v: "11/02" }, { v: "08/2027" }],
  [{ v: "HC-FA-G45-014", mono: true, flag: 0, pill: true }, { v: "Glock 45 Gen6" }, { v: "Peterson" }, { v: "10/28" }, { v: "05/2026" }],
  [{ v: "HC-FA-M4-006", mono: true }, { v: "Colt M4 LE6920" }, { v: "", flag: 1, pill: true }, { v: "10/30" }, { v: "—", muted: true }],
  [{ v: "HC-EQ-HELM-002", mono: true }, { v: "Team Wendy EXFIL" }, { v: "Decker" }, { v: "05/26" }, { v: "03/14/2026", flag: 2, pill: true }],
  [{ v: "HC-EQ-LIGHT-003", mono: true }, { v: "SureFire Stiletto" }, { v: "?? ask Sgt", muted: true }, { v: "" }, { v: "" }],
  [{ v: "TOTAL", muted: true }, { v: "=SUM(Firearms!B2:B88)", mono: true, muted: true }, { v: "" }, { v: "" }, { v: "#REF!", mono: true, flag: 3, pill: true }],
];

const flags = ["Duplicate serial", "Who has it?", "Lapsed 8 months ago", "Broken formula"];

const delay = (i: number) => `${0.5 + i * 0.75}s`;

function Spreadsheet() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  return (
    <div
      ref={ref}
      data-shown={inView || undefined}
      className="sheet overflow-hidden rounded-xl border border-hairline bg-background shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]"
      aria-label="Illustration: a master armory spreadsheet with a duplicate serial number, a blank custody cell, a lapsed qualification, and a broken formula"
      role="img"
    >
      <div className="flex items-center gap-2 border-b border-hairline bg-muted px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="ml-3 truncate text-[13px] font-medium text-muted-foreground">
          Armory_Master_FINAL_v7 (2).xlsx
        </span>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[560px]">
          <div className="grid grid-cols-[2.25rem_1.3fr_1.25fr_1fr_0.6fr_0.95fr] text-[13px]">
            <div className="border-r border-b border-hairline bg-muted" />
            {columns.map((c) => (
              <div
                key={c}
                className="flex h-[2.125rem] items-center border-r border-b border-hairline bg-muted px-2.5 font-semibold text-foreground/70"
              >
                {c}
              </div>
            ))}
            {rows.map((row, r) => (
              <Row key={r} index={r} row={row} />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

function Row({ index, row }: { index: number; row: Cell[] }) {
  return (
    <>
      <div className="flex h-[2.125rem] items-center justify-center border-r border-b border-hairline bg-muted text-xs text-muted-foreground">
        {index + 2}
      </div>
      {row.map((cell, c) => (
        <div
          key={c}
          className={`relative flex h-[2.125rem] min-w-0 items-center border-r border-b border-hairline px-2.5 ${
            cell.flag !== undefined ? "flag-cell" : ""
          } ${cell.mono ? "font-mono text-[12px]" : ""} ${
            cell.muted ? "text-muted-foreground italic" : "text-foreground/85"
          }`}
          style={
            cell.flag !== undefined ? { animationDelay: delay(cell.flag) } : undefined
          }
        >
          <span className="truncate">{cell.v}</span>
          {cell.pill && cell.flag !== undefined ? (
            <span
              className="flag absolute -top-3 right-1 z-10 inline-flex items-center gap-1.5 rounded-full bg-danger px-2.5 py-1 font-sans text-xs font-semibold whitespace-nowrap text-white not-italic shadow-lg"
              style={{ animationDelay: delay(cell.flag) }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {flags[cell.flag]}
            </span>
          ) : null}
        </div>
      ))}
    </>
  );
}

export default function Problem() {
  return (
    <section id="problem" className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeader
          eyebrow="The problem"
          title="When an agency can't account for its equipment, it finds out at the worst time"
          intro="Most departments still run equipment on a master spreadsheet, paper sign-out sheets, and legacy software. It works, until an audit, an incident, or a new armorer proves it doesn't."
        />

        <div className="mt-14 grid items-center gap-12 lg:mt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Spreadsheet />

          <dl className="space-y-8">
            {pains.map((p) => (
              <div key={p.title} className="border-l-2 border-danger/50 pl-5">
                <dt className="text-lg font-semibold tracking-tight text-foreground">
                  {p.title}
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                  {p.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
