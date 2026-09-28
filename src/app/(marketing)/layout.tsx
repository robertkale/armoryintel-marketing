import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://armoryintel.co"),
  title: "Armory Intel — Armory & Equipment Management for Law Enforcement",
  description:
    "Retire the armory spreadsheet. Armory Intel gives police departments and sheriff's offices a single system for inventory, chain of custody, qualification compliance, maintenance, and audit-ready reporting.",
  openGraph: {
    title: "Armory Intel — Armory & Equipment Management for Law Enforcement",
    description:
      "Retire the armory spreadsheet. One system for inventory, chain of custody, qualification compliance, maintenance, and audit-ready reporting.",
    url: "https://armoryintel.co",
    siteName: "Armory Intel",
    type: "website",
  },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={fontVariables}>{children}</body>
    </html>
  );
}
