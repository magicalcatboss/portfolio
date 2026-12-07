import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Spotlight } from "@/components/Spotlight";
import { profile } from "@/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-phi-six-79.vercel.app"),
  title: `${profile.name} — ${profile.title}`,
  description: profile.tagline,
  openGraph: {
    title: profile.name,
    description: profile.tagline,
    images: [profile.avatar],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900`}>
        <Spotlight />
        <div className="relative">{children}</div>
      </body>
    </html>
  );
}
