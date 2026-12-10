import { memo, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useSpring } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Masked text reveal: every character (or word) slides up from behind a clip.
 * `charClass` is applied to each unit — use "vf" for the hover weight morph.
 */
export function Split({ text, by = "char", delay = 0, stagger = 0.045, inView = false, className = "", charClass = "" }) {
  const parts = by === "char" ? [...text] : text.split(" ");
  // Observe the OUTER span: the masked inner spans are clipped, so they would never "intersect".
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const go = inView ? seen : true;

  return (
    <span ref={ref} className={className} aria-label={text}>
      {parts.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className={`inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom ${
            by === "word" ? "mr-[0.22em]" : ""
          } ${charClass}`}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            animate={{ y: go ? 0 : "115%" }}
            transition={{ duration: 0.95, delay: go ? delay + i * stagger : 0, ease }}
          >
            {p === " " ? "\u00A0" : p}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const GLYPHS = "01<>/\\{}[]#$%&*+=?";
const scramble = (s) => [...s].map((c) => (c === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join("");

/** Text that "decodes" from random glyphs when scrolled into view. */
export function Scramble({ text, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(() => (reduce ? text : scramble(text)));

  useEffect(() => {
    if (reduce) return setOut(text);
    if (!inView) return;
    let f = 0;
    const id = setInterval(() => {
      f++;
      const n = Math.floor(f / 1.5);
      if (n >= text.length) {
        clearInterval(id);
        setOut(text);
      } else {
        setOut(text.slice(0, n) + scramble(text.slice(n)));
      }
    }, 32);
    return () => clearInterval(id);
  }, [inView, text, reduce]);

  return (
    <span ref={ref} className={className}>
      {out}
    </span>
  );
}

/** Element that gets gently pulled toward the cursor. */
export function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={move} onPointerLeave={leave} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

export function CountUp({ to, pad = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{String(v).padStart(pad, "0")}</span>;
}

export function useClock() {
  const fmt = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/** Ticking IST clock. Isolated + memoised so its 1s tick re-renders only this tiny node, not the whole hero. */
export const Clock = memo(function Clock() {
  const t = useClock();
  return <>{t}</>;
});

/** Drawing-sheet style section header: sheet no., label, drawn rule, masked title. */
export function SectionHead({ no, total = "05", label, title }) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="mono-label relative flex items-center justify-between pb-3 text-muted">
        <span>
          <Scramble text={`Sheet ${no}/${total}`} />
        </span>
        <span>{label}</span>
        <motion.span
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-ink"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        />
      </div>
      <h2 className="mt-8 font-display text-[clamp(44px,8.4vw,120px)] font-extrabold uppercase leading-[0.88] tracking-[-0.035em]">
        <Split text={title} by="word" inView stagger={0.09} />
      </h2>
    </div>
  );
}
