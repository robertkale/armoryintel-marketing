import {
  Boxes,
  ClipboardCheck,
  GraduationCap,
  Wrench,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

const features = [
  {
    tag: "INV",
    icon: Boxes,
    title: "Inventory tracking",
    body: "Weapons, accessories, ammunition, equipment, and vehicles in one place—serial numbers, barcodes, condition, status, and ownership. Bulk-import straight from your spreadsheet.",
  },
  {
    tag: "CHK",
    icon: ClipboardCheck,
    title: "Check-out & check-in",
    body: "Issue an asset in seconds and know exactly when it's due back. Condition, location, and signature captured on the way out and the way in, with supervisor authorization.",
  },
  {
    tag: "QUAL",
    icon: GraduationCap,
    title: "Qualification compliance",
    body: "Track every officer's qualifications with validity periods. Automatic expiration warnings and missing-qualification detection get you ahead of lapses instead of behind them.",
  },
  {
    tag: "MNT",
    icon: Wrench,
    title: "Maintenance scheduling",
    body: "Define service intervals per item type. The system flags what's due and what's overdue, and keeps a full maintenance history on every item.",
  },
  {
    tag: "AUD",
    icon: ScrollText,
    title: "Audit trail & reporting",
    body: "Every creation, assignment, checkout, and return logged with who, what, and when. Export chain-of-custody, inventory, qualification, and budget reports to Excel or PDF.",
  },
  {
    tag: "SEC",
    icon: ShieldCheck,
    title: "Roles & access control",
    body: "Admins, armorers, and viewers each see exactly what they should. Multi-factor auth, passkeys, and account lockout—sessions tighten the moment a role changes.",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-hairline bg-muted/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeader
          index="02"
          eyebrow="What you get"
          title="One system for the entire armory"
          intro="Everything the armorer, the supervisor, and the auditor need—without the binders, the sign-out sheets, or the master spreadsheet."
        />

        <div className="mt-14 grid border-l border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.tag}
              className="group border-r border-b border-hairline bg-background p-7 transition-colors hover:bg-muted/60"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-primary">
                  {f.tag}
                </span>
                <f.icon className="h-5 w-5 text-foreground/40" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
