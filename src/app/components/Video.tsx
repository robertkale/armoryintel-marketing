export default function Video() {
  return (
    <section id="overview" className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary-bright">
          <span>▶</span>
          <span className="h-px w-6 bg-primary-bright/40" />
          <span className="text-navy-foreground/60">
            See Armory Intel in under a minute
          </span>
        </div>
        <video
          src="/armory-intel.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Armory Intel product overview video"
          className="aspect-video w-full rounded-lg border border-white/10 bg-black shadow-2xl"
        />
      </div>
    </section>
  );
}
