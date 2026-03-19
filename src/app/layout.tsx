import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bloom Coffee — Specialty Coffee Roasters",
  description:
    "Hand-roasted specialty coffee delivered fresh to your door. Single-origin beans, expertly crafted blends, and brewing essentials.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-cream text-espresso font-body antialiased">
        {children}
      </body>
    </html>
  );
}
