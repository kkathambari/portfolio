"use client";

import { useEffect, useState } from "react";

export default function AuroraBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none no-print"
      style={{
        background:
          "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 35%, #fdf2f8 68%, #ecfeff 100%)",
      }}
    >
      {/* Lightweight GPU-composited radial orbs (no expensive live CSS blur filter repaints) */}
      <div
        className={`absolute -top-44 -left-36 h-[680px] w-[680px] rounded-full opacity-75 ${
          reducedMotion ? "" : "animate-aurora-1 will-change-transform"
        }`}
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(99, 102, 241, 0.34) 0%, rgba(56, 189, 248, 0.14) 52%, transparent 100%)",
        }}
      />
      <div
        className={`absolute top-[4%] -right-40 h-[660px] w-[660px] rounded-full opacity-70 ${
          reducedMotion ? "" : "animate-aurora-2 will-change-transform"
        }`}
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(236, 72, 153, 0.28) 0%, rgba(168, 85, 247, 0.15) 54%, transparent 100%)",
        }}
      />
      <div
        className={`absolute -bottom-48 left-[16%] h-[700px] w-[700px] rounded-full opacity-70 ${
          reducedMotion ? "" : "animate-aurora-3 will-change-transform"
        }`}
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(6, 182, 212, 0.26) 0%, rgba(52, 211, 153, 0.11) 56%, transparent 100%)",
        }}
      />

      {/* Crisp subtle dot matrix */}
      <div className="absolute inset-0 bg-grid-subtle opacity-55" />
    </div>
  );
}
