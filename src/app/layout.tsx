import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ModeProvider } from "@/context/ModeContext";
import TerminalOverlay from "@/components/ui/TerminalOverlay";
import AuroraBackground from "@/components/ui/AuroraBackground";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { PROFILE } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: PROFILE.subheadline,
  keywords: [
    "Kathambari Kathirvel",
    "AI Systems Engineer",
    "Machine Learning Engineer",
    "Backend Developer",
    "Multi-Agent AI",
    "LangGraph",
    "FastAPI",
    "Next.js",
    "Cybersecurity",
    "Bharathidasan University",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.headline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.headline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-[#f4f7ff] text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-950 relative`}
      >
        <ModeProvider>
          <AuroraBackground />
          <ScrollProgress />
          <TerminalOverlay />
          <Navbar />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </ModeProvider>
      </body>
    </html>
  );
}
