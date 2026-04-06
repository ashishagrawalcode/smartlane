import type { Metadata, Viewport } from "next";
import { Manrope, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/ui/Navbar";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const rajdhani = Rajdhani({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "SafePath SmartLane | V2I Emergency Ecosystem",
  description:
    "Bridging emergency transit and urban infrastructure using V2I technology, IoT-driven signal override, and a community-powered safety network.",
  manifest: "/manifest.json",
  openGraph: {
    title: "SafePath SmartLane | V2I Emergency Ecosystem",
    description: "Seconds cost lives. SafePath doesn't let gridlock decide the outcome.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark relative">
      <body
        className={`${manrope.variable} ${rajdhani.variable} ${jetbrainsMono.variable} relative`}
      >
        <LenisProvider>
          <CustomCursor />
          <Navbar />
          <main className="relative w-full min-h-screen flex flex-col items-center justify-start">
            {children}
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}