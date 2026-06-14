import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

/**
 * Shared layout options for the docs (nav title, logo, links back to the
 * marketing site and the app).
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-emblem.png"
            alt=""
            className="h-6 w-auto"
          />
          <span className="font-semibold">Armory Intel Docs</span>
        </span>
      ),
    },
    links: [
      { text: "Home", url: "/" },
      { text: "Open app", url: "https://app.armoryintel.co" },
    ],
  };
}
