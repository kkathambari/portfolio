"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] no-print"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #06b6d4 0%, #4f46e5 35%, #9333ea 68%, #ec4899 100%)",
      }}
    />
  );
}
