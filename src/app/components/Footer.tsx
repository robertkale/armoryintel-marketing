import Image from "next/image";
import { site } from "../site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-5 py-14 sm:flex-row sm:items-center">
        <Image
          src="/logo-trans.png"
          alt="Armory Intel — Track. Manage. Protect."
          width={905}
          height={808}
          className="h-28 w-auto"
        />

        <nav className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-navy-foreground/70">
          <a href="#features" className="transition-colors hover:text-white">
            Features
          </a>
          <a href="#custody" className="transition-colors hover:text-white">
            Chain of custody
          </a>
          <a href="#security" className="transition-colors hover:text-white">
            Security
          </a>
          <a href="/docs" className="transition-colors hover:text-white">
            Docs
          </a>
          <a href={site.signInUrl} className="transition-colors hover:text-white">
            Sign in
          </a>
          <a
            href={`mailto:${site.contactEmail}`}
            className="transition-colors hover:text-white"
          >
            Contact
          </a>
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-10 font-mono text-xs text-navy-foreground/45">
        © {new Date().getFullYear()}{" "}
        Armory Intel · Armory &amp; equipment management for law enforcement
      </div>
    </footer>
  );
}
