export default function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="max-w-2xl">
      <div
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] ${
          dark ? "text-primary-bright" : "text-primary"
        }`}
      >
        <span>{index}</span>
        <span
          className={`h-px w-6 ${dark ? "bg-primary-bright/40" : "bg-primary/40"}`}
        />
        <span className={dark ? "text-navy-foreground/60" : "text-muted-foreground"}>
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-4 font-display text-3xl font-semibold tracking-tight sm:text-[2.5rem] sm:leading-[1.1] ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            dark ? "text-navy-foreground/70" : "text-muted-foreground"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
