// Animated product vignettes for the feature tour. Each one is a small,
// faithful recreation of an Armory Intel screen whose CSS animations replay
// whenever it is remounted (the tour keys it by the active tab).

import {
  CircleCheck,
  FileDown,
  FileSpreadsheet,
  FileText,
  Search,
  TriangleAlert,
  Wrench,
} from "lucide-react";

type Tone = "ok" | "warn" | "danger" | "info" | "neutral";

const toneClass: Record<Tone, string> = {
  ok: "bg-ok/15 text-ok",
  warn: "bg-warn/15 text-warn",
  danger: "bg-danger/15 text-danger",
  info: "bg-primary-bright/20 text-[oklch(0.8_0.1_250)]",
  neutral: "bg-white/8 text-navy-foreground/80",
};

function Pill({
  tone,
  children,
  className = "",
  style,
}: {
  tone: Tone;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${toneClass[tone]} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold text-white">
      {initials}
    </span>
  );
}

const at = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

/* ---------------------------------------------------------------- Inventory */

const inventory: {
  serial: string;
  model: string;
  category: string;
  status: [Tone, string];
  who?: [string, string];
}[] = [
  { serial: "HC-FA-G45-014", model: "Glock 45 Gen6", category: "Firearm", status: ["info", "ASSIGNED"], who: ["ET", "Ofc. Ethan Tremblay"] },
  { serial: "HC-FA-M4-006", model: "Colt M4 Carbine LE6920", category: "Firearm", status: ["info", "ASSIGNED"], who: ["JB", "Cpl. Jordan Bishop"] },
  { serial: "HC-EQ-MAG-AR-002", model: "Magpul PMAG 30 GEN M3", category: "Equipment", status: ["info", "ASSIGNED"], who: ["DL", "Chief Diana Lawson"] },
  { serial: "HC-EQ-HELM-002", model: "Team Wendy EXFIL LTP", category: "Equipment", status: ["info", "ASSIGNED"], who: ["WD", "Lt. William Decker"] },
  { serial: "HC-EQ-LIGHT-003", model: "SureFire Stiletto Pro", category: "Equipment", status: ["ok", "AVAILABLE"] },
  { serial: "HC-VH-INT-012", model: "Ford Police Interceptor", category: "Vehicle", status: ["info", "ASSIGNED"], who: ["DR", "Capt. Daniel Reyes"] },
];

const stats = [
  ["Total inventory", "73"],
  ["Available", "33"],
  ["Assigned", "38"],
  ["Checked out", "2"],
];

export function InventoryVignette() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stats.map(([label, value], i) => (
          <div
            key={label}
            className="anim-rise rounded-lg bg-app-raised px-3.5 py-3"
            style={at(i * 0.08)}
          >
            <div className="text-xs text-navy-foreground/60">{label}</div>
            <div className="mt-0.5 font-display text-2xl font-semibold text-white">
              {value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2.5 rounded-lg border border-white/10 px-3.5 py-2.5 text-sm">
        <Search className="h-4 w-4 text-navy-foreground/50" />
        <span className="font-mono text-white">HC-</span>
        <span className="anim-caret -ml-2 h-4 w-px bg-white" />
        <span className="ml-auto text-xs text-navy-foreground/50">
          73 items · 4 categories
        </span>
      </div>

      <div className="divide-y divide-white/6 rounded-lg border border-white/8">
        {inventory.map((row, i) => (
          <div
            key={row.serial}
            className="anim-rise grid grid-cols-[1fr_auto] items-center gap-3 px-3.5 py-2.5 sm:grid-cols-[9.5rem_1fr_6.5rem_auto]"
            style={at(0.35 + i * 0.1)}
          >
            <span className="hidden font-mono text-[12px] text-navy-foreground/70 sm:block">
              {row.serial}
            </span>
            <span className="truncate text-sm font-medium text-white">
              {row.model}
            </span>
            <span className="relative hidden truncate text-[13px] text-navy-foreground/60 sm:block">
              {row.who ? (
                row.who[1]
              ) : (
                <>
                  <span className="anim-out block" style={at(2.6)}>—</span>
                  <span className="anim-pop absolute inset-0 truncate text-white" style={at(2.8)}>
                    Sgt. Dana Ortiz
                  </span>
                </>
              )}
            </span>
            <span className="relative justify-self-end">
              {row.status[1] === "AVAILABLE" ? (
                <>
                  {/* Flips to assigned mid-animation: the armorer just issued it */}
                  <Pill tone="ok" className="anim-out" style={at(2.6)}>
                    AVAILABLE
                  </Pill>
                  <Pill
                    tone="info"
                    className="anim-pop absolute inset-0 justify-center"
                    style={at(2.8)}
                  >
                    ASSIGNED
                  </Pill>
                </>
              ) : (
                <Pill tone={row.status[0]}>{row.status[1]}</Pill>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Check-out */

// Barcode bar widths, deliberately irregular.
const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2];

export function CheckoutVignette() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
      <div className="space-y-4">
        <Field label="Scan asset">
          <div className="relative overflow-hidden rounded-md bg-white px-4 py-3">
            <div className="flex h-11 items-stretch gap-[2px]">
              {bars.map((w, i) => (
                <span key={i} className="bg-black" style={{ width: w * 2 }} />
              ))}
            </div>
            <span className="anim-scan absolute inset-x-2 top-2 h-0.5 bg-danger shadow-[0_0_12px_2px] shadow-danger/70" />
          </div>
          <div className="anim-rise mt-2.5" style={at(1.1)}>
            <div className="font-mono text-[12px] text-navy-foreground/60">
              HC-FA-G45-014
            </div>
            <div className="text-[15px] font-semibold text-white">
              Glock 45 Gen6 · 9mm
            </div>
          </div>
        </Field>

        <Field label="Issue to" className="anim-rise" style={at(1.7)}>
          <div className="flex items-center gap-2.5">
            <Avatar initials="ET" />
            <div>
              <div className="text-[15px] font-semibold text-white">
                Ofc. Ethan Tremblay
              </div>
              <div className="text-xs text-navy-foreground/60">
                #057 · Patrol · Duty Handgun qualified
              </div>
            </div>
          </div>
        </Field>
      </div>

      <div className="space-y-4">
        <div className="anim-rise grid grid-cols-2 gap-2.5" style={at(2.2)}>
          <Field label="Condition">
            <span className="text-[15px] font-semibold text-white">Good</span>
          </Field>
          <Field label="Due back">
            <span className="text-[15px] font-semibold text-white">
              Today, 18:00
            </span>
          </Field>
        </div>

        <Field label="Officer signature" className="anim-rise" style={at(2.6)}>
          <svg viewBox="0 0 240 70" className="h-16 w-full" aria-hidden>
            <path
              d="M8 48c10-22 18-32 22-28s-8 34-2 34 14-40 22-38-4 30 4 30 10-18 16-20 2 14 8 14 12-12 18-12 0 10 6 10 18-22 28-20-4 18 4 18 22-8 32-14 20-6 44-4"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
              className="anim-draw"
              style={at(2.9)}
            />
            <line x1="8" y1="62" x2="232" y2="62" stroke="white" strokeOpacity="0.15" />
          </svg>
        </Field>

        <div
          className="anim-pop flex items-center gap-3 rounded-lg border border-ok/30 bg-ok/10 px-3.5 py-3"
          style={at(4.6)}
        >
          <CircleCheck className="h-5 w-5 shrink-0 text-ok" />
          <div>
            <div className="text-[15px] font-semibold text-white">
              Checked out · 14:32
            </div>
            <div className="font-mono text-[11px] text-navy-foreground/65">
              GPS 41.4993, -81.6944 · authorized by Sgt. on duty
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  className = "",
  style,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`rounded-lg bg-app-raised p-3.5 ${className}`} style={style}>
      <div className="mb-2 text-xs font-medium text-navy-foreground/55">
        {label}
      </div>
      {children}
    </div>
  );
}

/* ----------------------------------------------------------- Qualifications */

const quals: {
  initials: string;
  name: string;
  qual: string;
  status: [Tone, string];
  remaining: number;
}[] = [
  { initials: "MM", name: "Cpl. Melissa McAllister", qual: "Duty Handgun · Glock 45 Gen6", status: ["danger", "Expired 59d ago"], remaining: 0 },
  { initials: "JB", name: "Cpl. Jordan Bishop", qual: "Patrol Rifle · Colt M4 LE6920", status: ["warn", "2 days left"], remaining: 0.04 },
  { initials: "AP", name: "Det. Arnold Peterson", qual: "Patrol Rifle · Colt M4 LE6920", status: ["ok", "96 days left"], remaining: 0.42 },
  { initials: "WD", name: "Lt. William Decker", qual: "Duty Handgun · Glock 45 Gen6", status: ["ok", "214 days left"], remaining: 0.86 },
];

const barTone: Record<Tone, string> = {
  ok: "bg-ok",
  warn: "bg-warn",
  danger: "bg-danger",
  info: "bg-primary-bright",
  neutral: "bg-white/30",
};

export function QualificationsVignette() {
  // r=42 → circumference ≈ 264 (matches the ring-fill keyframe)
  const compliant = 0.78;
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[11rem_1fr]">
      <div className="flex flex-col items-center">
        <div className="relative h-40 w-40">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r="42" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="9" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              className="anim-ring stroke-ok"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={264}
              strokeDashoffset={264 * (1 - compliant)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-4xl font-semibold text-white">78%</span>
            <span className="text-xs text-navy-foreground/60">compliant</span>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <Pill tone="danger">22 expired</Pill>
          <Pill tone="warn">2 expiring</Pill>
        </div>
      </div>

      <div className="space-y-2.5">
        {quals.map((q, i) => (
          <div
            key={q.name}
            className="anim-rise rounded-lg bg-app-raised px-3.5 py-3"
            style={at(0.3 + i * 0.12)}
          >
            <div className="flex items-center gap-2.5">
              <Avatar initials={q.initials} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{q.name}</div>
                <div className="truncate text-xs text-navy-foreground/60">{q.qual}</div>
              </div>
              <Pill tone={q.status[0]}>{q.status[1]}</Pill>
            </div>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/8">
              <div
                className={`anim-grow h-full rounded-full ${barTone[q.status[0]]}`}
                style={{ width: `${Math.max(q.remaining, 0.015) * 100}%`, ...at(0.6 + i * 0.12) }}
              />
            </div>
          </div>
        ))}
        <div
          className="anim-pop flex items-center gap-2 text-[13px] text-navy-foreground/75"
          style={at(2.4)}
        >
          <TriangleAlert className="h-4 w-4 text-warn" />
          Renewal reminder sent to Cpl. Jordan Bishop
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Maintenance */

const services: {
  model: string;
  serial: string;
  task: string;
  progress: number;
  status: [Tone, string];
}[] = [
  { model: "Daniel Defense DDM4 V7", serial: "HC-DD-4101", task: "Quarterly function check", progress: 1, status: ["danger", "28d overdue"] },
  { model: "Glock 45 Gen6", serial: "HC-FA-G45-014", task: "Armorer inspection · every 6 months", progress: 0.95, status: ["warn", "Due in 9 days"] },
  { model: "Ford Police Interceptor", serial: "HC-VH-INT-012", task: "Oil & brake service · 4,210 / 5,000 mi", progress: 0.84, status: ["warn", "Due soon"] },
  { model: "Colt M4 Carbine LE6920", serial: "HC-FA-M4-006", task: "Clean & lubricate · monthly", progress: 0.03, status: ["ok", "Serviced today"] },
];

export function MaintenanceVignette() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Wrench className="h-4 w-4 text-warn" />
        <span className="text-[15px] font-semibold text-white">Maintenance</span>
        <Pill tone="danger">7 overdue</Pill>
        <Pill tone="warn">7 due soon</Pill>
      </div>
      <div className="space-y-2.5">
        {services.map((s, i) => (
          <div
            key={s.serial}
            className="anim-rise rounded-lg bg-app-raised px-3.5 py-3"
            style={at(0.2 + i * 0.12)}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">{s.model}</div>
                <div className="truncate text-xs text-navy-foreground/60">{s.task}</div>
              </div>
              <Pill tone={s.status[0]}>{s.status[1]}</Pill>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                <div
                  className={`anim-grow h-full rounded-full ${barTone[s.status[0]]}`}
                  style={{ width: `${Math.max(s.progress, 0.02) * 100}%`, ...at(0.5 + i * 0.12) }}
                />
              </div>
              <span className="font-mono text-[11px] text-navy-foreground/55">{s.serial}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- Audit */

const log = [
  ["14:35", "Chief Marcus Lawson", "returned HC-FA-M4-006 · condition Good"],
  ["14:33", "System", "sent qualification reminder to Cpl. Jordan Bishop"],
  ["14:32", "Chief Marcus Lawson", "checked out HC-FA-G45-014 to Ofc. Ethan Tremblay"],
  ["14:20", "Lt. William Decker", "assigned HC-EQ-HELM-002 · Training issue"],
  ["13:58", "Chief Marcus Lawson", "logged maintenance on HC-DD-4101"],
  ["13:41", "Chief Marcus Lawson", "changed role of Sgt. Dana Ortiz to Armorer"],
];

export function AuditVignette() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-white/8 bg-black/20 p-3.5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
        {log.map(([time, who, what], i) => (
          <div key={time + what} className="anim-rise flex gap-3 py-1" style={at(0.2 + i * 0.35)}>
            <span className="shrink-0 text-navy-foreground/45">{time}</span>
            <span className="min-w-0">
              <span className="text-[oklch(0.8_0.1_250)]">{who}</span>{" "}
              <span className="text-navy-foreground/80">{what}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="anim-rise flex flex-wrap items-center gap-2.5" style={at(2.4)}>
        <span className="inline-flex items-center gap-2 rounded-md bg-app-raised px-3 py-2 text-[13px] font-medium text-white">
          <FileSpreadsheet className="h-4 w-4 text-ok" /> Export Excel
        </span>
        <span className="inline-flex items-center gap-2 rounded-md bg-primary-bright px-3 py-2 text-[13px] font-semibold text-white">
          <FileDown className="h-4 w-4" /> Export PDF
        </span>
        <span
          className="anim-pop inline-flex items-center gap-2.5 rounded-md border border-white/10 bg-app-raised px-3 py-2"
          style={at(3.1)}
        >
          <FileText className="h-4 w-4 text-danger" />
          <span className="text-[13px] text-white">
            chain-of-custody_HC-FA-G45-014.pdf
          </span>
          <span className="text-xs text-navy-foreground/55">3 pages</span>
        </span>
      </div>
    </div>
  );
}
