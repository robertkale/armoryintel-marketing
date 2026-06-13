import BrowserFrame from "./BrowserFrame";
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

export default function Gallery() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeader
          index="03"
          eyebrow="A closer look"
          title="See it the way your department will"
        />

        <div className="mt-16 space-y-24">
          {shots.map((s) => (
            <div key={s.src}>
              <div className="mb-7 max-w-2xl">
                <span className="font-mono text-xs tracking-widest text-primary">
                  {s.tag}
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </div>
              <BrowserFrame
                src={s.src}
                alt={s.title}
                width={s.width}
                height={s.height}
                sizes="(max-width: 1152px) 100vw, 1152px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
