import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://armoryintel.co"),
  title: "Armory Intel — Equipment Logistics & Readiness for Law Enforcement",
  description:
    "Every asset accounted for, every officer ready. Armory Intel manages every weapon, vehicle, and piece of equipment from receipt to retirement, with custody history, qualification compliance, maintenance, and audit-ready reporting for police departments and sheriff's offices.",
  openGraph: {
    title: "Armory Intel — Equipment Logistics & Readiness for Law Enforcement",
    description:
      "Every asset accounted for, every officer ready. One system for equipment logistics, custody history, qualification compliance, maintenance, and audit-ready reporting.",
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
