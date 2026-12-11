import { ArrowRight, Download, LifeBuoy, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";

// Each claim mirrors a page under /docs/working-with-us; keep them in step.
const items = [
  {
    icon: Rocket,
    title: "Live in days, not months",
    body: "We map how your armory runs today, bring your existing records over, and check them with you before go-live.",
    href: "/docs/working-with-us/implementation",
  },
  {
    icon: LifeBuoy,
    title: "Support that answers",
    body: "Email us or reach us from inside the app, and hear back within one business day. Security reports go straight to a dedicated address.",
    href: "/docs/working-with-us/support",
  },
  {
    icon: Download,
    title: "Your data stays yours",
    body: "Export your records to Excel or PDF any time, and get a full export if you ever leave.",
    href: "/docs/working-with-us/data-ownership",
  },
];

export default function WorkingWithUs() {
  return (
    <section id="working-with-us" className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Working with us"
          title="A vendor your command staff can count on"
          intro="For the people around the armory: command staff, IT, procurement, and records."
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-3 lg:mt-16">
          {items.map((i) => (
            <a key={i.title} href={i.href} className="group block">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <i.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {i.title}
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                {i.body}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
