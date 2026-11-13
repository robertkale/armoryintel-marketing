export default function SectionHeader({
  eyebrow,
  title,
  intro,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="max-w-3xl">
      <p
        className={`text-sm font-semibold ${
          dark ? "text-primary-bright" : "text-primary"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-[2rem] leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.05] ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-lg leading-relaxed text-pretty sm:text-xl ${
            dark ? "text-navy-foreground/75" : "text-muted-foreground"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
