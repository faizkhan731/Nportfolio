import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const zone = (x, y) =>
  String.fromCharCode(65 + Math.min(5, Math.floor((x / window.innerWidth) * 6))) +
  (1 + Math.min(3, Math.floor((y / window.innerHeight) * 4)));

/**
 * Crosshair cursor with a live x·y + sheet-zone readout.
 * Perf notes: no blend modes, springs write straight to the DOM (no React re-render per move),
 * the ring animates `scale` (compositor) not width/height, and state only changes when hover flips.
 */
export default function Cursor() {
  const [enabled] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const coords = useRef(null);
  const hoverRef = useRef(false);
  const labelRef = useRef("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (coords.current)
        coords.current.textContent = `${zone(e.clientX, e.clientY)} · ${Math.round(e.clientX)},${Math.round(e.clientY)}`;

      const t = e.target.closest?.("a, button, input, textarea, [data-cursor]");
      const h = Boolean(t);
      const l = t?.dataset?.cursor ?? "";
      if (h !== hoverRef.current) {
        hoverRef.current = h;
        setHover(h);
      }
      if (l !== labelRef.current) {
        labelRef.current = l;
        setLabel(l);
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div style={{ x: rx, y: ry }} className="pointer-events-none fixed left-0 top-0 z-[150]">
        <motion.div
          animate={{ scale: hover ? 1 : 0.45, backgroundColor: hover ? "var(--accent)" : "rgba(0,0,0,0)" }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="absolute left-0 top-0 grid h-[76px] w-[76px] place-items-center rounded-full border border-ink"
          style={{ translateX: "-50%", translateY: "-50%" }}
        >
          <span className="mono-label text-[10px] font-semibold text-on-accent">{hover ? label : ""}</span>
        </motion.div>
        <span ref={coords} className="mono-label absolute left-7 top-7 whitespace-nowrap text-[9.5px] text-muted" />
      </motion.div>

      <motion.div
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none fixed left-0 top-0 z-[150] h-1.5 w-1.5 rounded-full bg-accent"
      />
    </>
  );
}
