import {
  Boxes,
  ClipboardCheck,
  GraduationCap,
  Wrench,
  ScrollText,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Boxes,
    title: "Complete inventory tracking",
    body: "Track weapons, accessories, ammunition, equipment, and vehicles in one place. Serial numbers, barcodes, condition, status, and ownership—every item accounted for.",
    points: ["Barcode & serial lookup", "Bulk import from your spreadsheet", "Status: available, assigned, checked out, maintenance, evidence"],
  },
  {
    icon: ClipboardCheck,
    title: "Check-out & check-in",
    body: "Issue an asset to an officer in seconds and know exactly when it's due back. Capture condition, location, and a signature on the way out—and on the way in.",
    points: ["GPS-stamped issue & return", "Digital signature capture", "Supervisor authorization"],
  },
  {
    icon: GraduationCap,
    title: "Qualification compliance",
    body: "Track every officer's qualifications and certifications with validity periods. Get ahead of expirations instead of scrambling after them.",
    points: ["Automatic expiration warnings", "Compliant / warning / expired at a glance", "Missing-qualification detection"],
  },
  {
    icon: Wrench,
    title: "Maintenance scheduling",
    body: "Define service intervals per item type and let the system flag what's due and what's overdue—so nothing fires on a range day it shouldn't.",
    points: ["Per-category service intervals", "Overdue & due-soon alerts", "Full maintenance history per item"],
  },
  {
    icon: ScrollText,
    title: "Audit trail & reporting",
    body: "Every creation, assignment, checkout, and return is logged with who, what, and when. Export the report you need without rebuilding a spreadsheet.",
    points: ["Chain-of-custody reports", "Inventory, qualification & budget reports", "One-click export to Excel & PDF"],
  },
  {
    icon: ShieldCheck,
    title: "Roles & access control",
    body: "Admins, armorers, and viewers each see exactly what they should. Sessions tighten the moment a role changes.",
    points: ["Role-based permissions", "Multi-factor auth & passkeys", "Account lockout on failed attempts"],
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            What you get
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            One system for the entire armory
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Everything the armorer, the supervisor, and the auditor need—without
            the binders, the sign-out sheets, or the master spreadsheet.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {f.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-600">{f.body}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {f.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
