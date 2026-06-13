import { Lock, Fingerprint, Users, Database } from "lucide-react";

const items = [
  {
    icon: Fingerprint,
    title: "MFA & passkeys",
    body: "Multi-factor authentication and WebAuthn passkeys protect every account by default.",
  },
  {
    icon: Users,
    title: "Role-based access",
    body: "Admins, armorers, and viewers get only the access their job requires—revoked instantly when roles change.",
  },
  {
    icon: Database,
    title: "Isolated by agency",
    body: "Your data is tenant-isolated. One department's records are never visible to another.",
  },
  {
    icon: Lock,
    title: "Audit-ready by design",
    body: "Comprehensive logging and data-minimized notifications built with CJIS expectations in mind.",
  },
];

export default function Security() {
  return (
    <section id="security" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Security & compliance
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Built to the standard law enforcement is held to
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Sensitive records demand more than a shared file. Armory Intel
              treats access, isolation, and auditability as the foundation—not
              an add-on.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((i) => (
              <div
                key={i.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-primary">
                  <i.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{i.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {i.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
