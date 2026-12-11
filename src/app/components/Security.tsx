import { Check, Database, Fingerprint, KeyRound, Lock, Minus, Users } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const items = [
  {
    icon: Fingerprint,
    title: "MFA & passkeys",
    body: "Multi-factor authentication with an authenticator app or a passkey, required by default for new agencies, with lockout after repeated failed sign-ins.",
  },
  {
    icon: Users,
    title: "Role-based access",
    body: "Admins, armorers, and viewers get only the access their job requires. Sessions tighten the moment a role changes.",
  },
  {
    icon: Database,
    title: "Isolated by agency",
    body: "Your data is tenant-isolated. One department's records are never visible to another.",
  },
  {
    icon: KeyRound,
    title: "Encrypted in transit and at rest",
    body: "TLS on every connection. Databases, backups, and stored files are encrypted at rest with AES-256.",
  },
  {
    icon: Lock,
    title: "Audit-ready by design",
    body: "Tamper-evident, hash-chained audit logging and data-minimized notifications, designed with the CJIS Security Policy in mind.",
  },
];

const roles = ["Admin", "Armorer", "Viewer"];

// Mirrors the role definitions in the docs (/docs/accounts-roles).
const permissions: [string, boolean, boolean, boolean][] = [
  ["View inventory, personnel & reports", true, true, true],
  ["Add & edit inventory", true, true, false],
  ["Check out, check in, log maintenance", true, true, false],
  ["Define qualification types & schedules", true, false, false],
  ["Manage users & roles", true, false, false],
  ["Organization settings", true, false, false],
];

export default function Security() {
  return (
    <section id="security" className="border-t border-hairline bg-muted/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Security & compliance"
          title="Built to the standard law enforcement is held to"
          intro="Sensitive records demand more than a shared file. Access, isolation, and auditability are the foundation here, not an add-on."
        />

        <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-1">
            {items.map((i) => (
              <div key={i.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <i.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <dt className="text-lg font-semibold tracking-tight text-foreground">
                    {i.title}
                  </dt>
                  <dd className="mt-1 text-base leading-relaxed text-muted-foreground">
                    {i.body}
                  </dd>
                </div>
              </div>
            ))}
            <p className="text-base leading-relaxed text-muted-foreground sm:col-span-2 lg:col-span-1">
              Our controls are aligned with the SOC 2 Trust Services Criteria
              for Security, Availability, and Confidentiality. An independent
              SOC 2 Type I audit is targeted for 2027, followed by Type II.
              Ask us for the full security overview.
            </p>
          </dl>

          <Reveal>
            <div className="overflow-hidden rounded-xl border border-hairline bg-background shadow-[0_24px_60px_-28px_rgba(15,23,42,0.3)]">
              <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
                <span className="font-semibold text-foreground">Roles &amp; permissions</span>
                <span className="text-sm text-muted-foreground">Settings → Users</span>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-hairline text-sm">
                    <th className="px-5 py-3 font-medium text-muted-foreground">
                      <span className="sr-only">Permission</span>
                    </th>
                    {roles.map((r) => (
                      <th key={r} className="w-20 px-2 py-3 text-center font-semibold text-foreground sm:w-24">
                        {r}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {permissions.map(([label, ...allowed]) => (
                    <tr key={label} className="border-b border-hairline last:border-b-0">
                      <th scope="row" className="px-5 py-3.5 text-[15px] font-normal text-foreground/85">
                        {label}
                      </th>
                      {allowed.map((ok, j) => (
                        <td key={roles[j]} className="px-2 py-3.5 text-center">
                          {ok ? (
                            <Check className="mx-auto h-5 w-5 text-primary" strokeWidth={2.5} aria-label="Allowed" />
                          ) : (
                            <Minus className="mx-auto h-4 w-4 text-foreground/25" aria-label="Not allowed" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
