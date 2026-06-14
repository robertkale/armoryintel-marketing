import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for headlines — a tighter grotesk with more identity than Geist.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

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
  icons: { icon: "/icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
