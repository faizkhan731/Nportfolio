import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { showIntro } from "../ui/intro";

/** One-time loading curtain: counts to 100, then lifts like a drawing sheet. */
export default function Intro() {
  const [show, setShow] = useState(showIntro);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!showIntro) return;
    document.body.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 1.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () =>
        setTimeout(() => {
          setShow(false);
          document.body.style.overflow = "";
        }, 220),
    });
    return () => {
      c.stop();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 text-bg sm:p-10"
        >
          <div className="mono-label flex justify-between opacity-70">
            <span>Md Faij — Portfolio</span>
            <span>Rev C · 2026</span>
          </div>

          <div className="font-display text-[clamp(110px,26vw,380px)] font-extrabold leading-[0.8] tracking-[-0.05em] tabular-nums">
            {String(n).padStart(3, "0")}
          </div>

          <div>
            <div className="h-px w-full bg-bg/25">
              <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${n / 100})` }} />
            </div>
            <p className="mono-label mt-3 flex justify-between opacity-70">
              <span>Loading sheet 01/05</span>
              <span>Drafting…</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
