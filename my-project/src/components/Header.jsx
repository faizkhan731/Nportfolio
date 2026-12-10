import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { hero, profile, projects, stackGroups } from "../data/portfolio";
import { introDelay } from "../ui/intro";
import { Clock, CountUp, Magnetic, Split, ease } from "../ui/motion";

const stats = [
  { label: "Projects built", value: projects.length },
  { label: "Technologies", value: stackGroups.reduce((n, g) => n + g.items.length, 0) },
];

/** Cycles roles with a vertical "slot machine" roll. */
function RoleRoller() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative flex h-[1.25em] w-full overflow-hidden text-[0.8em] sm:text-[1em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease }}
          className="whitespace-nowrap text-accent-ink"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Survey lens over the portrait: a circle follows the pointer and shows the same photo as a blueprint
 * (greyscale + navy wash + measuring grid), with crosshair lines and real pixel coordinates of the source photo.
 * Only transforms / clip-path on one small layer change per move; no blur, no blend modes.
 */
function Crosshair({ children, src, scanDelay = 0 }) {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const r = useSpring(0, { stiffness: 220, damping: 22 });
  const clip = useMotionTemplate`circle(${r}px at ${x}px ${y}px)`;
  const ringScale = useTransform(r, [0, 90], [0, 1]);
  const [on, setOn] = useState(false);
  const read = useRef(null);

  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - b.left;
    const py = e.clientY - b.top;
    x.set(px);
    y.set(py);
    if (read.current)
      read.current.textContent = `X ${Math.round((px / b.width) * 1199)}  Y ${Math.round((py / b.height) * 1312)} px`;
  };

  return (
    <div
      onPointerMove={move}
      onPointerEnter={() => {
        setOn(true);
        r.set(92);
      }}
      onPointerLeave={() => {
        setOn(false);
        r.set(0);
      }}
      className="relative h-full w-full"
    >
      {children}

      {/* blueprint lens: same photo, drawn as a technical drawing, clipped to a circle at the pointer */}
      <motion.div aria-hidden style={{ clipPath: clip, WebkitClipPath: clip }} className="pointer-events-none absolute inset-0">
        <img src={src} alt="" className="h-full w-full object-contain object-bottom contrast-125 grayscale brightness-110" />
        <div className="absolute inset-0 bg-[#0b2240]/42" />
        <div className="absolute inset-0 opacity-45 [background-image:linear-gradient(rgba(232,241,255,.55)_1px,transparent_1px),linear-gradient(90deg,rgba(232,241,255,.55)_1px,transparent_1px)] [background-size:14px_14px]" />
      </motion.div>

      {/* lens ring + crosshair lines + coordinate readout */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`}>
        <motion.span
          style={{ x, y, scale: ringScale, translateX: "-50%", translateY: "-50%" }}
          className="absolute left-0 top-0 h-[184px] w-[184px] rounded-full border-2 border-accent"
        />
        <motion.span style={{ x }} className="absolute inset-y-0 left-0 w-px bg-accent/80" />
        <motion.span style={{ y }} className="absolute inset-x-0 top-0 h-px bg-accent/80" />
        <span ref={read} className="mono-label absolute bottom-2 left-2 bg-ink px-2 py-1 text-[10px] text-bg" />
      </div>

      {/* hint, hidden while the lens is active and on touch screens */}
      <span
        aria-hidden
        className={`mono-label pointer-events-none absolute bottom-2 right-2 hidden bg-bg/90 px-2 py-1 text-[10px] text-ink transition-opacity duration-200 [@media(hover:hover)]:block ${on ? "opacity-0" : "opacity-100"}`}
      >
        ◎ Hover · blueprint lens
      </span>

      {/* one-time scan line when the photo first appears */}
      <motion.span
        aria-hidden
        initial={{ y: "-52%", opacity: 0 }}
        animate={{ y: "52%", opacity: [0, 1, 1, 0] }}
        transition={{ delay: scanDelay, duration: 1.6, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 [background:linear-gradient(transparent_49.6%,var(--accent)_49.6%,var(--accent)_50.4%,transparent_50.4%)]"
      />
    </div>
  );
}

/** Engineering dimension line: ├──── label ────┤ drawn left to right. */
function Dimension({ label, delay }) {
  return (
    <div className="relative my-5 flex h-5 items-center">
      <motion.span
        className="absolute inset-x-0 top-1/2 h-px origin-left bg-ink"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.3, delay, ease }}
      />
      {["left-0", "right-0"].map((s) => (
        <motion.span
          key={s}
          className={`absolute ${s} top-0 h-5 w-px bg-ink`}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: delay + 0.2, duration: 0.4 }}
        />
      ))}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.9 }}
        className="mono-label relative mx-auto whitespace-nowrap bg-bg px-3 text-muted"
      >
        {label}
      </motion.span>
    </div>
  );
}

export default function Header() {
  const d = introDelay;
  // gentle scroll parallax (transform only): the name drifts down slower than the page, the photo rises a touch
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yName = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section ref={ref} id="home" className="relative mx-auto min-h-screen max-w-[1400px] overflow-x-clip px-5 pb-16 pt-28 sm:px-10 sm:pt-32">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* ───── left column: everything scales with this container ───── */}
        <div className="@container flex flex-col">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d + 0.1, duration: 0.8 }}
            className="mono-label flex flex-wrap justify-between gap-2 text-muted"
          >
            <span>Sheet 01/05 · Portfolio</span>
            <span className="tabular-nums">
              <Clock /> IST · Rev C · {new Date().getFullYear()}
            </span>
          </motion.div>

          <Dimension
            label={
              <>
                <span className="sm:hidden">Full Stack Developer</span>
                <span className="hidden sm:inline">Md Faij — Full Stack Developer</span>
              </>
            }
            delay={d + 0.2}
          />

          {/* giant name: sized from the column width (cqw) so it always fits; hover a letter to morph it */}
          <motion.h1 style={{ y: yName }} className="relative isolate font-display whitespace-nowrap text-[min(25cqw,310px)] uppercase leading-[0.8] tracking-[-0.05em]">
            <Split text="Md Faij" delay={d + 0.35} stagger={0.07} charClass="vf" />
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: d + 1.3, duration: 0.5, ease }}
              className="ml-[0.05em] inline-block h-[0.13em] w-[0.13em] origin-bottom-left bg-accent"
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.9, duration: 0.8, ease }}
            className="mt-10 font-display text-[clamp(26px,3.4vw,46px)] font-semibold leading-[1.1] tracking-tight"
          >
            {hero.tagline}
            <br />
            <span className="text-muted">
              <RoleRoller />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 1.05, duration: 0.8, ease }}
            className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 1.2, duration: 0.8, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                data-cursor="GO"
                className="hard-shadow group inline-flex items-center gap-3 border border-ink bg-accent px-7 py-4 font-semibold text-on-accent transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                {hero.primary}
                <ArrowDownRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="MAIL"
                className="inline-flex items-center gap-2 border border-ink px-7 py-4 font-semibold transition-colors hover:bg-ink hover:text-bg"
              >
                {hero.secondary} <ArrowUpRight size={17} />
              </a>
            </Magnetic>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF"
              className="mono-label px-2 py-4 text-muted underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-ink"
            >
              Résumé (PDF)
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d + 1.4, duration: 0.8 }}
            className="mono-label mt-8 flex items-center gap-2 text-muted"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            {hero.status}
          </motion.p>
        </div>

        {/* ───── right column: figure ───── */}
        <motion.figure
          style={{ y: yPhoto }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: d + 0.7, duration: 0.6 }}
          className="relative order-first mx-auto w-full max-w-[400px] self-start lg:order-none lg:mx-0"
        >
          {/* cut-out portrait standing on a big orange slab; the head breaks out of the top edge */}
          <div className="relative">
            <motion.div
              aria-hidden
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ delay: d + 0.5, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
              className="hard-shadow absolute inset-x-0 bottom-0 top-[24%] overflow-hidden border border-ink bg-accent"
            >
              <span className="hatch absolute inset-0 opacity-60 [--line:rgba(11,34,64,.35)]" />
              <span className="absolute -right-16 top-6 h-56 w-56 rounded-full border border-ink/50" />
              <span className="absolute -right-4 top-14 h-56 w-56 rounded-full border border-ink/30" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: d + 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[5/6]"
            >
              <Crosshair src={profile.cutout} scanDelay={d + 2}>
                <img
                  src={profile.cutout}
                  alt="Portrait of Md Faij: glasses, beard, maroon shirt, arms crossed"
                  width="860"
                  height="941"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-contain object-bottom"
                />
              </Crosshair>
            </motion.div>

            {/* rotating badge on the lower-left corner: clear of the face, spins only on hover */}
            <a
              href="#contact"
              data-cursor="HIRE"
              aria-label="Available for work — contact me"
              className="group absolute -bottom-7 right-3 z-20 grid h-[84px] w-[84px] place-items-center rounded-full border border-ink bg-accent text-on-accent sm:-bottom-8 sm:-left-9 sm:right-auto sm:h-[108px] sm:w-[108px]"
            >
              <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full [animation-play-state:paused] group-hover:[animation-play-state:running]" aria-hidden>
                <defs>
                  <path id="badge-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                </defs>
                <text className="fill-current font-mono text-[9.5px] font-semibold uppercase">
                  <textPath href="#badge-circle" textLength="280" lengthAdjust="spacing">
                    Available for work • Available for work •
                  </textPath>
                </text>
              </svg>
              <ArrowUpRight size={26} />
            </a>
          </div>

          <figcaption className="mono-label mt-12 hidden sm:flex justify-between text-muted">
            <span>Fig. 01 — The author</span>
            <span>Rev C · 2026</span>
          </figcaption>

          <dl className="mt-5 hidden border-t border-ink sm:block">
            {stats.map((s) => (
              <div key={s.label} className="mono-label flex items-baseline justify-between border-b border-line py-2.5">
                <dt className="text-muted">{s.label}</dt>
                <dd className="text-[15px] font-semibold tabular-nums text-ink">
                  <CountUp to={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </motion.figure>
      </div>
    </section>
  );
}
