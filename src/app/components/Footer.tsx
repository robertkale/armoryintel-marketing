import Image from "next/image";
import { site } from "../site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-12 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-full.png"
            alt="Armory Intel"
            width={1254}
            height={1254}
            className="h-12 w-12 rounded-lg object-cover"
          />
          <div>
            <div className="text-sm font-semibold text-white">Armory Intel</div>
            <div className="text-xs text-navy-foreground/60">
              Track. Manage. Protect.
            </div>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-foreground/70">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#custody" className="hover:text-white">
            Chain of custody
          </a>
          <a href="#security" className="hover:text-white">
            Security
          </a>
          <a href={site.signInUrl} className="hover:text-white">
            Sign in
          </a>
          <a href={`mailto:${site.contactEmail}`} className="hover:text-white">
            Contact
          </a>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-5 text-xs text-navy-foreground/50">
          © {new Date().getFullYear()} Armory Intel. Armory &amp; equipment
          management for law enforcement.
        </div>
      </div>
    </footer>
  );
}
