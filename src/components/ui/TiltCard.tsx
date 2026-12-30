"use client";

import { useRef, useState, useSyncExternalStore } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeTiltPreference(callback: () => void) {
  const hoverMq = window.matchMedia(HOVER_QUERY);
  const reducedMq = window.matchMedia(REDUCED_QUERY);
  hoverMq.addEventListener("change", callback);
  reducedMq.addEventListener("change", callback);
  return () => {
    hoverMq.removeEventListener("change", callback);
    reducedMq.removeEventListener("change", callback);
  };
}

function getTiltEnabledSnapshot() {
  return (
    window.matchMedia(HOVER_QUERY).matches &&
    !window.matchMedia(REDUCED_QUERY).matches
  );
}

function getTiltEnabledServerSnapshot() {
  return false;
}

export default function TiltCard({
  children,
  className = "",
  maxTilt = 5,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(
    subscribeTiltPreference,
    getTiltEnabledSnapshot,
    getTiltEnabledServerSnapshot
  );
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [glareOpacity, setGlareOpacity] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012,1.012,1.012)`
    );
    setGlarePos({ x: px * 100, y: py * 100 });
    setGlareOpacity(0.32);
  };

  const handleLeave = () => {
    if (!enabled) return;
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlareOpacity(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: enabled ? transform : undefined,
        transition: enabled ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)" : undefined,
        willChange: enabled ? "transform" : undefined,
      }}
      className={`relative ${className}`}
    >
      {children}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glareOpacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.68) 0%, transparent 56%)`,
          }}
        />
      )}
    </div>
  );
}
