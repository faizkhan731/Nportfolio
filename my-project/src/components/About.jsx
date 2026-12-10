import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { about, experiences, projects, sections, stackGroups } from "../data/portfolio";
import { CountUp, SectionHead, ease } from "../ui/motion";
import Schematic from "./Schematic";

// facts are derived from the data file, so they can never drift out of date
const since = Math.min(...experiences.map((e) => Number(e.duration.match(/\d{4}/)[0])));
const facts = [
  { label: "Building since", value: String(since), raw: true },
  { label: "Roles held", value: experiences.length },
  { label: "Projects built", value: projects.length },
  { label: "Live in production", value: projects.filter((p) => p.link).length },
];

const highlight = new Set(about.highlight.map((w) => w.toLowerCase()));

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.24em] inline-block will-change-[opacity] ${highlight.has(word.toLowerCase()) ? "text-accent-ink" : ""}`}
    >
      {word}
    </motion.span>
  );
}

/** Words light up one by one as you scroll through the paragraph. */
function ScrubStatement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = about.statement.split(" ");
  return (
    <p ref={ref} className="font-display text-[clamp(30px,5vw,68px)] font-bold leading-[1.08] tracking-[-0.025em]">
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

export default function About() {
  // shared with the schematic: hovering a bill-of-materials row lights up its node in the diagram (and vice versa)
  const [group, setGroup] = useState(null);
  const total = stackGroups.reduce((n, g) => n + g.items.length, 0);
  const groupToNode = ["client", "api", "db", null];
  const nodeToGroup = { client: 0, api: 1, auth: 1, db: 2 };

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10 md:py-36">
      <SectionHead no="02" total="05" label={sections.about.label} title={sections.about.title} />

      <ScrubStatement />

      <div className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        {/* left: copy + bill of materials */}
        <div>
          <div className="space-y-5 text-[17px] leading-[1.75] text-muted">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className={i === 0 ? "border-l-2 border-accent pl-5 text-[19px] leading-[1.7] text-ink" : ""}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* facts strip */}
          <dl className="mt-10 grid grid-cols-2 border border-ink sm:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`p-4 ${i % 2 === 1 ? "border-l border-ink" : ""} ${i > 1 ? "border-t border-ink sm:border-t-0" : ""} ${i > 0 ? "sm:border-l sm:border-ink" : ""}`}
              >
                <dd className="font-display text-[38px] font-extrabold leading-none tracking-tight tabular-nums">
                  {f.raw ? f.value : <CountUp to={f.value} pad={1} />}
                </dd>
                <dt className="mono-label mt-2 text-[10.5px] text-muted">{f.label}</dt>
              </div>
            ))}
          </dl>

          {/* how I work */}
          <p className="mono-label mt-12 flex justify-between border-b-2 border-ink pb-2 text-muted">
            <span>How I work</span>
            <span>4 rules</span>
          </p>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2">
            {about.principles.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
                className="group relative overflow-hidden border border-ink bg-surface/60 p-5 transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface hover:shadow-[5px_5px_0_var(--ink)]"
              >
                <span className="pointer-events-none absolute -right-1 -top-4 select-none font-display text-[84px] font-extrabold leading-none text-ink/[0.07] transition-colors duration-300 group-hover:text-accent/30">
                  {i + 1}
                </span>
                <span className="mono-label text-[11px] text-accent-ink">P{i + 1}</span>
                <p className="mt-3 font-display text-[21px] font-bold leading-tight tracking-tight">{p.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </motion.li>
            ))}
          </ol>

        </div>

        {/* right: system diagram + bill of materials, pinned while the left column scrolls */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mono-label mb-4 flex justify-between text-muted">
            <span>Fig. 02 — System overview</span>
            <span>Hover a node</span>
          </p>
          <div className="border border-ink bg-surface/70 p-3 sm:p-5">
            <Schematic
              active={group === null ? null : groupToNode[group]}
              onActive={(id) => setGroup(id ? nodeToGroup[id] : null)}
            />
          </div>

          <div className="mt-8">
            <p className="mono-label flex justify-between border-b-2 border-ink pb-2 text-muted">
              <span>Bill of materials</span>
              <span>Qty {total}</span>
            </p>
            {stackGroups.map((g, i) => (
              <div
                key={g.title}
                onMouseEnter={() => setGroup(i)}
                onMouseLeave={() => setGroup(null)}
                className={`grid grid-cols-[34px_120px_1fr] items-baseline gap-x-3 border-b border-line py-3 text-[15px] transition-colors sm:grid-cols-[40px_140px_1fr] ${group === i ? "bg-accent/15" : ""}`}
              >
                <span className="font-mono text-[12px] text-accent-ink">0{i + 1}</span>
                <span className="font-semibold">{g.title}</span>
                <span className="font-mono text-[12px] leading-relaxed text-muted">{g.items.join(" / ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
