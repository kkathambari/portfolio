"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Download, ExternalLink, X } from "lucide-react";

export interface CertificateModalItem {
  title: string;
  issuer: string;
  date?: string;
  url: string;
}

interface CertificateModalProps {
  item: CertificateModalItem | null;
  onClose: () => void;
}

export default function CertificateModal({ item, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  const isPdf = item?.url.toLowerCase().endsWith(".pdf");

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-slate-950/55 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 no-print"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] glass-card-strong rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-indigo-900/10 bg-white/75">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 mb-0.5">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified Credential
                  {item.date && <span className="text-slate-500">• {item.date}</span>}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 truncate">{item.issuer}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl glass-pill px-3 py-2 text-xs font-semibold text-slate-800 hover:text-indigo-700 transition-colors"
                >
                  Open <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={item.url}
                  download
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl btn-vibrant px-3 py-2 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" /> Save
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="flex items-center justify-center h-9 w-9 rounded-xl glass-pill text-slate-700 hover:text-slate-950 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-auto bg-slate-100/80 p-3 sm:p-5 flex items-center justify-center min-h-[420px]">
              {isPdf ? (
                <iframe
                  src={item.url}
                  title={item.title}
                  className="w-full h-[68vh] rounded-xl border border-slate-200 bg-white shadow-sm"
                />
              ) : (
                <div className="relative w-full max-w-2xl rounded-xl overflow-hidden border border-slate-200 bg-white shadow-md">
                  <Image
                    src={item.url}
                    alt={item.title}
                    width={1100}
                    height={1513}
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}
            </div>

            {/* Mobile quick actions */}
            <div className="sm:hidden flex gap-2 p-3 border-t border-indigo-900/10 bg-white/80">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl glass-pill py-2.5 text-xs font-semibold text-slate-800"
              >
                Open Full File <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={item.url}
                download
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl btn-vibrant py-2.5 text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
