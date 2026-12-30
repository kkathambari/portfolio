"use client";

import { useEffect, useState } from "react";

export default function AuroraBackground() {
  const [mouse, setMouse] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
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
      {/* Animated vibrant mesh orbs */}
      <div
        className="absolute -top-32 -left-24 h-[560px] w-[560px] rounded-full animate-aurora-1 opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.55) 0%, rgba(56, 189, 248, 0.25) 45%, transparent 72%)",
          filter: "blur(68px)",
        }}
      />
      <div
        className="absolute top-[8%] -right-24 h-[540px] w-[540px] rounded-full animate-aurora-2 opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.48) 0%, rgba(168, 85, 247, 0.28) 45%, transparent 72%)",
          filter: "blur(72px)",
        }}
      />
      <div
        className="absolute bottom-[-140px] left-[18%] h-[580px] w-[580px] rounded-full animate-aurora-3 opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.45) 0%, rgba(52, 211, 153, 0.22) 48%, transparent 72%)",
          filter: "blur(76px)",
        }}
      />
      <div
        className="absolute top-[48%] right-[14%] h-[420px] w-[420px] rounded-full animate-aurora-1 opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(251, 146, 60, 0.35) 0%, rgba(244, 114, 182, 0.2) 50%, transparent 72%)",
          filter: "blur(68px)",
        }}
      />

      {/* Interactive pointer-reactive iridescent glow */}
      <div
        className="hidden md:block absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-500 ease-out opacity-50"
        style={{
          left: `${mouse.x}%`,
          top: `${mouse.y}%`,
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.24) 0%, rgba(236, 72, 153, 0.1) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Crisp subtle dot texture */}
      <div className="absolute inset-0 bg-grid-subtle opacity-60" />

      {/* Delicate floating translucent bokeh shapes */}
      <div className="hidden lg:block absolute top-[22%] left-[8%] w-16 h-16 rounded-2xl border border-white/70 bg-white/25 backdrop-blur-md rotate-12 animate-float-slow shadow-lg shadow-indigo-500/10" />
      <div
        className="hidden lg:block absolute bottom-[18%] right-[6%] w-20 h-20 rounded-full border border-white/70 bg-white/20 backdrop-blur-md animate-float-slow shadow-lg shadow-pink-500/10"
        style={{ animationDelay: "1.6s" }}
      />
    </div>
  );
}
