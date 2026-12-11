"use client";

import { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";
import { useInView } from "./useInView";
import {
  AuditVignette,
  CheckoutVignette,
  InventoryVignette,
  MaintenanceVignette,
  QualificationsVignette,
} from "./Vignettes";

const ADVANCE_MS = 8000;

const features = [
  {
    id: "inventory",
    title: "Receive & inventory",
    body: "Weapons, accessories, ammunition, equipment, and vehicles in one place, with serials, barcodes, condition, status, and ownership. Bring your existing records over with a bulk import, or add new items from a photo.",
    screen: "Inventory",
    Vignette: InventoryVignette,
  },
  {
    id: "checkout",
    title: "Assign & check out",
    body: "Issue long-term assignments, with supervisor approval if you want it, or check items out for a shift. Scan, pick the officer, capture condition and a signature. Time and location are stamped on the way out and the way in. Agencies can turn location capture off.",
    screen: "Check Out",
    Vignette: CheckoutVignette,
  },
  {
    id: "maintenance",
    title: "Maintain",
    body: "Set service intervals per item type by date or mileage. The system flags what's due and overdue, officers can report a problem from the field, and work orders track each repair to resolution, with a full maintenance history on every item.",
    screen: "Maintenance",
    Vignette: MaintenanceVignette,
  },
  {
    id: "qualifications",
    title: "Qualify",
    body: "Every officer's qualifications with validity periods. Expiration warnings, missing-qualification detection, and email digests to the people you choose get you ahead of lapses instead of behind them.",
    screen: "Qualifications",
    Vignette: QualificationsVignette,
  },
  {
    id: "audit",
    title: "Account & retire",
    body: "Every creation, assignment, checkout, and return logged with who, what, and when. Place items on evidence hold or decommission them without losing their history, and export custody history, inventory, qualification, and budget reports to Excel or PDF.",
    screen: "Reports",
    Vignette: AuditVignette,
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4, once: false });

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const autoplay = !reducedMotion;
  const paused = hovered || !inView;
  const current = features[active];

  function next() {
    setActive((i) => (i + 1) % features.length);
  }

  return (
    <section id="features" className="border-t border-hairline bg-muted/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeader
          eyebrow="The full lifecycle"
          title="One system for every asset, from receipt to retirement"
          intro="What the armorer, the supervisor, and the auditor need at every stage of an asset's life, in one system instead of binders, sign-out sheets, and a master spreadsheet."
        />

        <div
          ref={ref}
          className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-[21rem_1fr] lg:gap-12"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <div
            role="tablist"
            aria-label="Product features"
            aria-orientation="vertical"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {features.map((f, i) => {
              const selected = i === active;
              return (
                <button
                  key={f.id}
                  id={`tab-${f.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="feature-panel"
                  onClick={() => setActive(i)}
                  className={`group relative shrink-0 rounded-full border px-4 py-2 text-left text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:rounded-none lg:border-0 lg:border-l-2 lg:px-6 lg:py-5 ${
                    selected
                      ? "border-foreground bg-foreground text-background lg:border-l-hairline lg:bg-transparent lg:text-foreground"
                      : "border-hairline text-muted-foreground hover:text-foreground lg:border-l-hairline"
                  }`}
                >
                  <span className="lg:text-lg">{f.title}</span>
                  <span
                    className={`hidden overflow-hidden text-base leading-relaxed font-normal text-muted-foreground transition-[grid-template-rows,opacity] duration-300 lg:grid ${
                      selected ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="min-h-0">{f.body}</span>
                  </span>
                  {selected ? (
                    <span
                      aria-hidden
                      className="absolute top-0 -left-0.5 hidden h-full w-0.5 bg-hairline lg:block"
                    >
                      <span
                        key={active}
                        className={`block h-full w-full origin-top bg-primary ${
                          autoplay ? "tour-progress" : ""
                        }`}
                        style={
                          autoplay
                            ? {
                                animationName: "grow-y",
                                animationDuration: `${ADVANCE_MS}ms`,
                                animationPlayState: paused ? "paused" : "running",
                              }
                            : undefined
                        }
                        onAnimationEnd={next}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div>
            <p className="mb-5 text-base leading-relaxed text-muted-foreground lg:hidden">
              {current.body}
            </p>
            <div
              id="feature-panel"
              role="tabpanel"
              aria-labelledby={`tab-${current.id}`}
              className="overflow-hidden rounded-xl border border-navy-border bg-app text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.55)]"
            >
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-3">
                <span className="text-sm font-semibold">{current.screen}</span>
                <span className="text-xs text-navy-foreground/55">
                  Harbor City Police Department
                </span>
              </div>
              <div key={current.id} className="min-h-[430px] p-4 sm:p-6">
                <current.Vignette />
              </div>
              {/* Mobile progress — the desktop bar lives on the active tab */}
              <div className="h-0.5 bg-white/8 lg:hidden">
                {autoplay ? (
                  <div
                    key={active}
                    className="tour-progress h-full bg-primary-bright"
                    style={{
                      animationDuration: `${ADVANCE_MS}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={next}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
