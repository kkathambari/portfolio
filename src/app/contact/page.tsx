"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Phone, Send, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PROFILE } from "@/data/portfolio";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subj = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Kathambari,\n\n${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subj}&body=${body}`;
  };

  return (
    <div className="min-h-screen py-14 md:py-22">
      <div className="container mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <span className="inline-flex items-center rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-pink-600">
                Get in Touch
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                Let&apos;s <span className="text-gradient">Connect</span>
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                {PROFILE.availability}. Reach out for engineering roles, research collaborations, or technical discussions.
              </p>
            </div>

            <div className="space-y-4">
              <div className="glass-card glass-hover rounded-2xl p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0 relative z-10">
                  <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 flex items-center justify-center text-white shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-bold text-slate-900 hover:text-indigo-700 truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="relative z-10 inline-flex items-center gap-1 rounded-xl glass-pill px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-700 shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="glass-card glass-hover rounded-2xl p-5 flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/25 flex items-center justify-center text-white shrink-0 relative z-10">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <div className="text-xs font-medium text-slate-500">Phone</div>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-bold text-slate-900 hover:text-emerald-700"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="glass-card glass-hover rounded-2xl p-5 flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/25 flex items-center justify-center text-white shrink-0 relative z-10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <div className="text-xs font-medium text-slate-500">Location</div>
                  <div className="text-sm font-bold text-slate-900">{PROFILE.location}</div>
                  <div className="text-xs text-slate-600">{PROFILE.workMode}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl glass-pill px-5 py-2.5 text-sm font-semibold text-slate-800 hover:text-[#0A66C2] transition-colors"
              >
                <FaLinkedin className="w-4 h-4 text-[#0A66C2]" /> LinkedIn
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl glass-pill px-5 py-2.5 text-sm font-semibold text-slate-800 hover:text-slate-950 transition-colors"
              >
                <FaGithub className="w-4 h-4 text-slate-900" /> GitHub
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card-strong rounded-3xl p-7 sm:p-9"
          >
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1">Send a Direct Email</h2>
            <p className="text-xs sm:text-sm text-slate-600 mb-6">
              Draft your note below—submitting opens your default email client pre-addressed to{" "}
              <span className="font-semibold text-indigo-700">{PROFILE.email}</span>.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-700">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-indigo-100 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-700">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-indigo-100 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-700">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="AI / Software Engineering Opportunity"
                  className="w-full rounded-xl border border-indigo-100 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the role, team, or collaboration..."
                  className="w-full rounded-xl border border-indigo-100 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl btn-vibrant py-3.5 text-sm font-semibold flex items-center justify-center gap-2"
              >
                Open in Email Client <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
