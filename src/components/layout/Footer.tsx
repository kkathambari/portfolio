import Link from "next/link";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-8 border-t border-white/80 bg-white/45 backdrop-blur-2xl no-print">
      <div className="container mx-auto max-w-7xl px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white font-mono font-bold text-sm shadow-lg shadow-indigo-500/25">
                KK
              </div>
              <span className="font-bold text-base text-slate-900">
                {PROFILE.name}
              </span>
            </Link>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              {PROFILE.quote}
            </p>
            <div className="inline-flex items-center gap-2 glass-pill rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-pink-500" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-indigo-700">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/projects" className="hover:text-indigo-600 font-medium transition-colors">
                  Engineering Portfolio
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-indigo-600 font-medium transition-colors">
                  Research & Benchmarks
                </Link>
              </li>
              <li>
                <Link href="/github" className="hover:text-indigo-600 font-medium transition-colors">
                  GitHub Overview
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-indigo-600 font-medium transition-colors">
                  ATS Resume (PDF)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-600 font-medium transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-indigo-700">
              Connect
            </h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-slate-700 font-medium hover:text-indigo-600 transition-colors"
              >
                <Mail className="w-4 h-4 text-pink-500" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-slate-700 font-medium hover:text-[#0A66C2] transition-colors"
              >
                <FaLinkedin className="w-4 h-4 text-[#0A66C2]" />
                linkedin.com/in/kathambari-kathirvel
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-slate-700 font-medium hover:text-slate-950 transition-colors"
              >
                <FaGithub className="w-4 h-4 text-slate-900" />
                github.com/kkathambari
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-indigo-900/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript & Tailwind CSS.</p>
          <p className="font-mono">
            Press <kbd className="px-1.5 py-0.5 rounded-md bg-white/80 border border-indigo-200 text-indigo-700 shadow-sm">`</kbd> for command terminal
          </p>
        </div>
      </div>
    </footer>
  );
}
