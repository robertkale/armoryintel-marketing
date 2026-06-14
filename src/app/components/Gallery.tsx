import Image from "next/image";
import SectionHeader from "./SectionHeader";

const shots = [
  {
    src: "/screens/inventory.png",
    width: 2724,
    height: 982,
    tag: "INVENTORY",
    title: "Every asset in one searchable list",
    body: "Weapons, equipment, ammo, and vehicles—filterable by serial number, category, status, assignee, and condition. The whole armory in one place, no tabs to reconcile.",
  },
  {
    src: "/screens/item-detail.png",
    width: 2760,
    height: 986,
    tag: "ITEM HISTORY",
    title: "A full record behind every item",
    body: "Specs, ownership, condition, and the current assignment with reason and date—plus the complete activity history. Everything you'd need to answer for that item in an audit.",
  },
  {
    src: "/screens/personnel.png",
    width: 2540,
    height: 578,
    tag: "PERSONNEL",
    title: "Know who's qualified at a glance",
    body: "Your full roster with badge, rank, unit, and assigned weapons—each officer flagged compliant or non-compliant so nothing lapses unnoticed.",
  },
];

// Subtle fade at the bottom edge so the shot dissolves into the navy — readable,
// but frameless and consistent with the hero.
const fadeMask = "linear-gradient(to bottom, #000 84%, transparent 100%)";

export default function Gallery() {
  return (
    <section className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeader
          index="03"
          eyebrow="A closer look"
          title="See it the way your department will"
          tone="dark"
        />

        <div className="mt-16 space-y-24">
          {shots.map((s) => (
            <div key={s.src}>
              <div className="mb-7 max-w-2xl">
                <span className="font-mono text-xs tracking-widest text-primary-bright">
                  {s.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-navy-foreground/70">
                  {s.body}
                </p>
              </div>
              <Image
                src={s.src}
                alt={s.title}
                width={s.width}
                height={s.height}
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="h-auto w-full rounded-lg"
                style={{
                  WebkitMaskImage: fadeMask,
                  maskImage: fadeMask,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
