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
      className={`overflow-hidden rounded-2xl border border-white/10 bg-navy shadow-2xl shadow-black/40 ring-1 ring-black/5 ${className}`}
    >
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-navy-accent px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <div className="ml-2 rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-medium text-navy-foreground/60 ring-1 ring-white/10">
          app.armoryintel.co
        </div>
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
