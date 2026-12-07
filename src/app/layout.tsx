import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Spotlight } from "@/components/Spotlight";
import { profile } from "@/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });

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
      <body className={`${inter.variable} ${serif.variable} bg-bg leading-relaxed text-muted antialiased selection:bg-accent selection:text-accent-fg`}>
        <Spotlight />
        <div className="relative">{children}</div>
      </body>
    </html>
  );
}
