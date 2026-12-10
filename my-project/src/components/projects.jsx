import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, X } from "lucide-react";
import { projects, sections } from "../data/portfolio";
import { SectionHead, ease } from "../ui/motion";

const pad = (n) => String(n + 1).padStart(2, "0");
const hostOf = (url) => (url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "private — client build");

/** Hatched "confidential" panel for projects without a public screenshot. */
function PrivateMock({ className = "" }) {
  return (
    <div className={`hatch relative grid place-items-center bg-surface ${className}`}>
      <div className="border-2 border-ink bg-bg px-5 py-3 text-center">
        <Lock size={18} className="mx-auto mb-1.5" />
        <p className="mono-label text-[11px]">Confidential</p>
        <p className="mono-label text-[10px] text-muted">Private client build</p>
      </div>
    </div>
  );
}

function Row({ p, i, dim, onHover, onOpen }) {
  const live = Boolean(p.link);
  return (
    <motion.li
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      onMouseEnter={() => onHover(i)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(i)}
      onBlur={() => onHover(null)}
      className="relative"
    >
      {/* top rule draws itself in */}
      <motion.span
        aria-hidden
        variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }}
        transition={{ duration: 1.1, ease }}
        className="absolute inset-x-0 top-0 h-px origin-left bg-ink"
      />
      <button
        type="button"
        onClick={() => onOpen(i)}
        data-cursor="OPEN"
        aria-label={`Open case file: ${p.title}`}
        className={`group relative block w-full overflow-hidden text-left transition-opacity duration-300 ${dim ? "[@media(hover:hover)]:opacity-30" : ""}`}
      >
        {/* accent wipe */}
        <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100" />

        <div className="relative z-10 grid items-start gap-x-8 gap-y-5 px-1 py-9 transition-colors duration-300 group-hover:text-on-accent sm:px-3 md:grid-cols-[64px_minmax(0,1fr)_270px_52px] md:py-12">
          <span className="font-mono text-[13px] opacity-60">{pad(i)}</span>

          <div className="min-w-0">
            {/* touch / small screens: screenshot first, revealed with a wipe */}
            <motion.div
              variants={{ hide: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)" } }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
              className="mb-6 border border-ink lg:hidden"
            >
              {p.image ? (
                <img src={p.image} alt={`${p.title} screenshot`} width="1400" height="660" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              ) : (
                <PrivateMock className="aspect-[16/10]" />
              )}
            </motion.div>

            {/* title slides up out of a mask */}
            <h3 className="overflow-hidden pb-[0.06em] font-display text-[clamp(32px,5.4vw,76px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
              <motion.span
                className="block"
                variants={{ hide: { y: "108%" }, show: { y: 0 } }}
                transition={{ duration: 0.9, ease, delay: 0.1 }}
              >
                {p.title}
              </motion.span>
            </h3>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed opacity-75">{p.description}</p>
          </div>

          <div className="font-mono text-[12px]">
            <p className="mono-label mb-3 flex items-center gap-2 text-[10.5px]">
              <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-accent group-hover:bg-on-accent" : "bg-muted"}`} />
              {live ? "Live" : "Private"} · {p.kind}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <li key={t} className="border border-current/40 px-2 py-0.5 text-[11px] leading-5">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <span className="hidden h-12 w-12 place-items-center justify-self-end border border-current transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-bg md:grid">
            <ArrowUpRight size={22} className="transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>
      </button>
    </motion.li>
  );
}

/** Full-screen "case file" for one project. Esc closes, ← → switch project. */
function CaseFile({ index, onClose, onNav }) {
  const p = projects[index];
  const live = Boolean(p.link);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onNav(1);
      else if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} — case file`}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[110] overflow-y-auto bg-bg"
    >
      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-6 sm:px-10">
        {/* top bar */}
        <div className="mono-label flex items-center justify-between border-b border-ink pb-4">
          <span>
            Case file {pad(index)} / {pad(projects.length - 1)}
          </span>
          <button
            onClick={onClose}
            data-cursor="CLOSE"
            className="flex items-center gap-2 border border-ink px-3 py-2 transition hover:bg-ink hover:text-bg"
          >
            Close <kbd className="text-[10px] opacity-60">esc</kbd> <X size={14} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease }}
          >
            <h3 className="mt-10 font-display text-[clamp(44px,9vw,150px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
              {p.title}
            </h3>

            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
              {/* screenshot in a window */}
              <div className="hard-shadow border border-ink bg-bg">
                <div className="flex items-center gap-1.5 border-b border-ink px-3 py-2.5">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2.5 w-2.5 rounded-full border border-ink" />
                  ))}
                  <span className="mono-label ml-3 truncate text-[10.5px] text-muted">{hostOf(p.link)}</span>
                </div>
                {p.image ? (
                  <img src={p.image} alt={`${p.title} screenshot`} width="1400" height="660" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
                ) : (
                  <PrivateMock className="aspect-[16/10]" />
                )}
              </div>

              {/* spec table */}
              <div>
                <p className="text-[18px] leading-[1.7]">{p.description}</p>

                <dl className="mt-8 border-t-2 border-ink font-mono text-[13px]">
                  {[
                    ["Type", p.kind],
                    ["Status", live ? "Live in production" : "Private client build"],
                    ["Stack", p.tech.join(" / ")],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[90px_1fr] gap-4 border-b border-line py-3">
                      <dt className="mono-label text-muted">{k}</dt>
                      <dd className="leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  {live ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="VISIT"
                      className="hard-shadow group inline-flex items-center gap-3 border border-ink bg-accent px-7 py-4 font-semibold text-on-accent transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                    >
                      Visit live site
                      <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <p className="mono-label flex items-center gap-2 text-muted">
                      <Lock size={14} /> Source and demo are not public
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* prev / next */}
        <div className="mt-16 grid grid-cols-2 border border-ink">
          {[-1, 1].map((dir) => {
            const t = projects[(index + dir + projects.length) % projects.length];
            return (
              <button
                key={dir}
                onClick={() => onNav(dir)}
                data-cursor={dir < 0 ? "PREV" : "NEXT"}
                className={`group flex items-center gap-4 p-5 transition-colors hover:bg-ink hover:text-bg ${
                  dir < 0 ? "" : "flex-row-reverse border-l border-ink text-right"
                }`}
              >
                {dir < 0 ? (
                  <ArrowLeft className="shrink-0 transition-transform group-hover:-translate-x-1" />
                ) : (
                  <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-1" />
                )}
                <span className="min-w-0">
                  <span className="mono-label block text-[10.5px] opacity-60">{dir < 0 ? "Previous" : "Next"}</span>
                  <span className="block truncate font-display text-[clamp(18px,2.4vw,30px)] font-bold uppercase leading-tight">
                    {t.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(null);

  // warm the image cache once the browser is idle so the first hover preview doesn't hitch on decode
  useEffect(() => {
    const warm = () => projects.forEach((p) => p.image && Object.assign(new Image(), { src: p.image }));
    const id = window.requestIdleCallback ? window.requestIdleCallback(warm) : setTimeout(warm, 2500);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 });
  // preview sits to the right of the cursor, flipping left near the screen edge
  const x = useTransform(sx, (v) => (v > window.innerWidth - 430 ? v - 390 : v + 40));
  const y = useTransform(sy, (v) => v - 110);
  // the preview card tilts with the cursor's horizontal speed, like a physical print being dragged
  const tilt = useSpring(useTransform(useVelocity(sx), [-1800, 1800], [-10, 10]), { stiffness: 180, damping: 18 });

  const track = (e) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  const close = () => setOpen(null);
  const nav = (dir) => setOpen((i) => (i + dir + projects.length) % projects.length);
  const cur = hover !== null && open === null ? projects[hover] : null;

  return (
    <section id="projects" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10 md:py-36">
      <SectionHead no="04" label={sections.projects.label} title={sections.projects.title} />

      <ul onMouseMove={track}>
        {projects.map((p, i) => (
          <Row key={p.title} p={p} i={i} dim={hover !== null && hover !== i} onHover={setHover} onOpen={setOpen} />
        ))}
        <li className="border-t border-ink" />
      </ul>

      {/* cursor-following preview (desktop) */}
      <AnimatePresence>
        {cur && (
          <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[90] hidden lg:block">
            <motion.div style={{ rotate: tilt }}>
              <motion.div
                key={hover}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease }}
                className="hard-shadow w-[350px] border border-ink bg-bg"
              >
                <div className="flex items-center gap-1.5 border-b border-ink px-3 py-2">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-2 w-2 rounded-full border border-ink" />
                  ))}
                  <span className="mono-label ml-2 truncate text-[10px] text-muted">{hostOf(cur.link)}</span>
                </div>
                <motion.div
                  initial={{ clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                >
                  {cur.image ? (
                    <img src={cur.image} alt="" aria-hidden width="1400" height="660" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
                  ) : (
                    <PrivateMock className="aspect-[16/10]" />
                  )}
                </motion.div>
                <div className="mono-label flex justify-between bg-ink px-3 py-2 text-[10px] text-bg">
                  <span className="truncate">{cur.title}</span>
                  <span>Open ↗</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{open !== null && <CaseFile index={open} onClose={close} onNav={nav} />}</AnimatePresence>
    </section>
  );
}
