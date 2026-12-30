"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMode } from "@/context/ModeContext";
import { Menu, Sparkles, Terminal, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/github", label: "GitHub" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { mode, toggleMode, setTerminalOpen } = useMode();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-nav no-print">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white font-mono font-bold text-sm shadow-lg shadow-indigo-500/30 group-hover:scale-105 group-hover:rotate-3 transition-transform">
            KK
          </div>
          <span className="font-bold text-base tracking-tight text-slate-900">
            {PROFILE.brand}
            <span className="text-gradient">.dev</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/50 border border-white/80 p-1 shadow-sm shadow-indigo-500/10">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  active ? "text-indigo-700 font-semibold" : "text-slate-600 hover:text-indigo-700"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-sm shadow-indigo-500/20 border border-indigo-100 -z-10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTerminalOpen(true)}
            title="Open Command Terminal (`)"
            aria-label="Open Command Terminal"
            className="hidden sm:flex items-center justify-center h-9 w-9 rounded-xl glass-pill text-slate-700 hover:text-indigo-600 hover:scale-105 transition-all"
          >
            <Terminal className="w-4 h-4" />
          </button>

          <button
            onClick={toggleMode}
            title="Switch between Recruiter and Developer hero views"
            className="flex items-center gap-1.5 px-3.5 py-1.5 h-9 rounded-xl glass-pill hover:border-indigo-300 transition-all text-xs font-semibold text-slate-800 hover:scale-[1.03]"
          >
            {mode === "developer" ? (
              <>
                <Terminal className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Dev View</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                <span className="hidden sm:inline">Recruiter</span>
              </>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden flex items-center justify-center h-9 w-9 rounded-xl glass-pill text-slate-800"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/70 bg-white/85 backdrop-blur-2xl"
          >
            <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-gradient-to-r from-indigo-500/15 to-pink-500/15 text-indigo-700 font-semibold"
                      : "text-slate-700 hover:bg-indigo-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setTerminalOpen(true);
                }}
                className="mt-1 flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-indigo-50 text-left"
              >
                <Terminal className="w-4 h-4 text-indigo-600" /> Open Terminal
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
