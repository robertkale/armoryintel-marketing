import Image from "next/image";
import { site } from "../site";

const links = [
  { href: "#problem", label: "Why Armory Intel" },
  { href: "#features", label: "Features" },
  { href: "#custody", label: "Chain of custody" },
  { href: "#security", label: "Security" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-t-2 border-primary-bright border-b border-white/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/logo-full.png"
            alt="Armory Intel"
            width={1254}
            height={1254}
            className="h-10 w-10 rounded-md object-cover"
            priority
          />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Armory Intel
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-navy-foreground/75 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={site.signInUrl}
            className="hidden rounded-lg px-3.5 py-2 text-sm font-medium text-navy-foreground/85 transition-colors hover:text-white sm:block"
          >
            Sign in
          </a>
          <a
            href={site.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
          >
            Book a demo
          </a>
        </div>
      </div>
    </header>
  );
}
