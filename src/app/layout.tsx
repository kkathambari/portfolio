import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ModeProvider } from "@/context/ModeContext";
import TerminalOverlay from "@/components/ui/TerminalOverlay";
import AuroraBackground from "@/components/ui/AuroraBackground";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { PROFILE, SITE_URL } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} | AI/ML Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "AI/ML Engineer and final-year Integrated M.Tech CSE candidate at Bharathidasan University. Creator of AIVA, TestPilot AI, and ResearchScribe v3.0.",
  keywords: [
    "Kathambari Kathirvel",
    "AI/ML Engineer",
    "Multi-Agent AI",
    "AIVA",
    "TestPilot AI",
    "ResearchScribe",
    "LangGraph",
    "Hybrid RAG",
    "FastAPI",
    "PyTorch",
    "Next.js",
    "Bharathidasan University",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${PROFILE.name} — Portfolio`,
    title: `${PROFILE.name} | AI/ML Engineer`,
    description:
      "AI/ML Engineer | Final-Year Integrated M.Tech CSE. Explore AIVA, TestPilot AI, ResearchScribe v3.0, and reproducible ML research.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | AI/ML Engineer`,
    description:
      "AI/ML Engineer | Final-Year Integrated M.Tech CSE. Featured: AIVA • TestPilot AI • ResearchScribe.",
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
