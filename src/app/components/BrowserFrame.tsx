import Image from "next/image";

export default function BrowserFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 640px",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-md border border-navy-border/60 bg-navy ${className}`}
    >
      {/* technical caption bar — no traffic-light dots */}
      <div className="flex items-center justify-between border-b border-white/10 bg-navy-accent px-4 py-2 font-mono text-[11px] tracking-wide text-navy-foreground/55">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-primary-bright" />
          app.armoryintel.co
        </span>
        <span className="hidden sm:inline">SECURE · TLS</span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full"
        sizes={sizes}
      />
    </div>
  );
}
