import BrowserFrame from "./BrowserFrame";

const shots = [
  {
    src: "/screens/inventory.png",
    width: 2724,
    height: 982,
    eyebrow: "Inventory",
    title: "Every asset in one searchable list",
    body: "Weapons, equipment, ammo, and vehicles—filterable by serial number, category, status, assignee, and condition. The whole armory in one place, no tabs to reconcile.",
  },
  {
    src: "/screens/item-detail.png",
    width: 2760,
    height: 986,
    eyebrow: "Item history",
    title: "A full record behind every item",
    body: "Specs, ownership, condition, and the current assignment with reason and date—plus the complete activity history. Everything you'd need to answer for that item in an audit.",
  },
  {
    src: "/screens/personnel.png",
    width: 2540,
    height: 578,
    eyebrow: "Personnel & compliance",
    title: "Know who's qualified at a glance",
    body: "Your full roster with badge, rank, unit, and assigned weapons—each officer flagged compliant or non-compliant so nothing lapses unnoticed.",
  },
];

export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          A closer look
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          See it the way your department will
        </h2>
      </div>

      <div className="mt-16 space-y-24">
        {shots.map((s) => (
          <div key={s.src}>
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {s.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                {s.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">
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
    </section>
  );
}
