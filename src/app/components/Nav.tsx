import Image from "next/image";
import { site } from "../site";

const links = [
  { href: "#problem", label: "Why" },
  { href: "#features", label: "Features" },
  { href: "#custody", label: "Chain of custody" },
  { href: "#security", label: "Security" },
  { href: "/docs", label: "Docs" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/logo-emblem.png"
            alt="Armory Intel"
            width={410}
            height={494}
            className="h-10 w-auto"
            priority
          />
          <span className="text-lg font-semibold tracking-tight text-white">
            Armory Intel
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-navy-foreground/75 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={site.signInUrl}
            className="hidden rounded-md px-4 py-2 text-[15px] font-medium text-navy-foreground/85 transition-colors hover:text-white sm:block"
          >
            Sign in
          </a>
          <a
            href={site.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-primary-bright px-4 py-2 text-[15px] font-semibold text-white transition-colors hover:bg-primary"
          >
            Book a demo
          </a>
        </div>
      </div>
      <div className="h-px bg-white/10" />
    </header>
  );
}
