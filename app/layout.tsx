import type { Metadata } from "next";
import { Manrope, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Danian's Auto Repair — Honest Family Mechanic in Fresno · Since 2005",
  description:
    "Family-owned Fresno auto shop on Blackstone Avenue. 4.9 stars across 208 reviews. Foreign and domestic — diagnostics, brakes, motor swaps, transmissions. Owner Rudy will not recommend work your car does not need.",
  openGraph: {
    title: "Danian's Auto Repair — Honest Family Mechanic in Fresno",
    description:
      "Foreign and domestic auto repair in Fresno's Blackstone corridor since 2005. 4.9★ across 208+ verified reviews.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
