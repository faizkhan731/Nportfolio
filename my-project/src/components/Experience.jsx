import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experiences, sections } from "../data/portfolio";
import { SectionHead, ease } from "../ui/motion";

const rev = (i) => String.fromCharCode(65 + (experiences.length - 1 - i)); // oldest = A

export default function Experience() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: "-40% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = experiences[active];

  return (
    <section id="experience" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10 md:py-36">
      <SectionHead no="03" label={sections.experience.label} title={sections.experience.title} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-20">
        {/* sticky revision letter */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <p className="mono-label text-muted">Revision</p>
            <div className="relative h-[250px] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  initial={{ y: "70%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-70%", opacity: 0 }}
                  transition={{ duration: 0.65, ease }}
                  className="font-display text-[260px] font-extrabold leading-[0.95] tracking-[-0.06em] text-accent will-change-transform"
                >
                  {rev(active)}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mono-label mt-4 space-y-1.5 border-t border-ink pt-4">
              <p className="text-ink">{cur.duration}</p>
              <p className="text-muted">{cur.company}</p>
            </div>
          </div>
        </aside>

        {/* entries */}
        <ol>
          {experiences.map((e, i) => (
            <li
              key={e.company}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className="border-t border-ink py-10 first:border-t-2 md:py-14 lg:min-h-[44vh]"
            >
              <div className="mono-label mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
                <span className="bg-ink px-2 py-0.5 text-bg lg:hidden">Rev {rev(i)}</span>
                <span className="hidden lg:inline">Rev {rev(i)}</span>
                <span>{e.duration}</span>
                {e.current && (
                  <span className="flex items-center gap-1.5 text-accent-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Current
                  </span>
                )}
              </div>

              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease }}
                className="font-display text-[clamp(34px,5vw,68px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]"
              >
                {e.role}
              </motion.h3>
              <p className="mt-3 text-[18px] font-medium">{e.company}</p>
              <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-muted">{e.description}</p>

              <p className="mt-7 flex flex-wrap font-mono text-[12.5px] leading-[2] text-muted">
                {e.skills.map((s, k) => (
                  <span key={s}>
                    <span className="text-ink">{s}</span>
                    {k < e.skills.length - 1 && <span className="px-2 text-accent-ink">/</span>}
                  </span>
                ))}
              </p>

              {/* revision diff: what this revision adds over the previous (older) one, computed from the data */}
              {experiences[i + 1] && (
                <p className="mono-label mt-4 text-[11px] text-muted">
                  Δ vs Rev {rev(i + 1)}:{" "}
                  {e.skills.filter((s) => !experiences[i + 1].skills.includes(s)).map((s) => (
                    <span key={s} className="mr-2 text-accent-ink">
                      + {s}
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
          <li className="border-t border-ink" />
        </ol>
      </div>
    </section>
  );
}
