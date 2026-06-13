import { Lock, Fingerprint, Users, Database } from "lucide-react";
import SectionHeader from "./SectionHeader";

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
    <section id="security" className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeader
          index="05"
          eyebrow="Security & compliance"
          title="Built to the standard law enforcement is held to"
          intro="Sensitive records demand more than a shared file. Access, isolation, and auditability are the foundation here—not an add-on."
        />

        <div className="mt-14 grid border-l border-t border-hairline sm:grid-cols-2">
          {items.map((i) => (
            <div
              key={i.title}
              className="flex gap-4 border-r border-b border-hairline p-7"
            >
              <i.icon
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                strokeWidth={1.5}
              />
              <div>
                <h3 className="font-semibold tracking-tight text-foreground">
                  {i.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                  {i.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
