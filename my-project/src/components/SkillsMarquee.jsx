import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { wrap } from "../ui/motion";

const words = ["React", "Next.js", "Node.js", "Express", "MongoDB", "MySQL", "Tailwind", "JWT", "Vercel"];

/**
 * One marquee row whose speed (and direction) follows scroll velocity.
 * Perf: runs only while on screen, clamps frame delta, own compositor layer.
 */
export default function SkillsMarquee() {
  const wrapRef = useRef(null);
  const onScreen = useInView(wrapRef, { margin: "100px" });

  const x0 = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(x0, (v) => `${wrap(-25, -50, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!onScreen) return;
    let move = dir.current * -3.2 * (Math.min(delta, 50) / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    x0.set(x0.get() + move);
  });

  const unit = (
    <span className="flex shrink-0 items-center gap-7 pr-7">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-7">
          <span>{w}</span>
          <span className="text-accent">✱</span>
        </span>
      ))}
    </span>
  );

  return (
    <div ref={wrapRef} aria-label="Technologies I work with" className="overflow-hidden whitespace-nowrap border-y border-ink bg-ink py-4 text-bg">
      <motion.div
        style={{ x }}
        className="flex w-max font-display text-[clamp(48px,7vw,104px)] font-extrabold uppercase leading-[1.05] tracking-[-0.035em] will-change-transform"
      >
        {unit}
        {unit}
        {unit}
        {unit}
      </motion.div>
    </div>
  );
}
