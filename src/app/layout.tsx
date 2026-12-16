import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Andrea Romero — Aerospace Structures & Mechanical Design",
  description:
    "Aerospace Engineering graduate portfolio of Andrea Romero (ISAE-SUPAERO M.S. & Georgia Tech B.S.), specializing in spacecraft structures, composite materials, CAD architecture, FEA/CFD, and high-pressure propulsion hardware.",
  keywords: [
    "Andrea Romero",
    "Aerospace Engineering",
    "Structures",
    "Mechanical Design",
    "ISAE-SUPAERO",
    "Georgia Tech",
    "NASA RASC-AL",
    "CATIA V5",
    "SolidWorks",
    "ANSYS FEA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0e12] text-[#f3f5f7] selection:bg-[#d4a35e]/30 selection:text-[#f3f5f7]">
        {children}
      </body>
    </html>
  );
}
