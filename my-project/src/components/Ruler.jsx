import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

/** Vertical scale on the right edge with a marker that tracks scroll. The % label is written straight to the DOM (no React re-render). */
export default function Ruler() {
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  const label = useRef(null);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (label.current) label.current.textContent = `${String(Math.round(v * 100)).padStart(2, "0")}%`;
  });

  return (
    <div aria-hidden className="pointer-events-none fixed bottom-16 right-6 top-24 z-30 hidden w-16 xl:block">
      <div className="ruler absolute inset-y-0 right-0 w-4" />
      <motion.div style={{ top }} className="absolute right-0 flex -translate-y-1/2 items-center gap-1.5">
        <span ref={label} className="mono-label text-[10px] tabular-nums text-ink">
          00%
        </span>
        <span className="h-0.5 w-5 bg-accent" />
      </motion.div>
    </div>
  );
}
