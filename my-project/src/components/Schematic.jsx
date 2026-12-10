import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { id: "client", n: "N1", x: 40, y: 150, w: 170, h: 80, title: "CLIENT", sub: "React · Next.js", tech: "React · Next.js · Vue.js · Tailwind CSS" },
  { id: "api", n: "N2", x: 275, y: 150, w: 170, h: 80, title: "API", sub: "Node · Express", tech: "Node.js · Express.js · REST APIs" },
  { id: "db", n: "N3", x: 530, y: 60, w: 150, h: 80, title: "DATABASE", sub: "MongoDB · MySQL", tech: "MongoDB · MySQL" },
  { id: "auth", n: "N4", x: 530, y: 240, w: 150, h: 80, title: "AUTH", sub: "JWT · sessions", tech: "JWT authentication · role-based access" },
];

const edges = [
  { d: "M210,190 L275,190", dur: 2.0 },
  { d: "M445,190 C492,190 488,100 530,100", dur: 2.4 },
  { d: "M445,190 C492,190 488,280 530,280", dur: 2.7 },
];

/** Animated system diagram: draws itself in, then data packets run along the wires. */
export default function Schematic({ active: controlled, onActive }) {
  const [local, setLocal] = useState(null);
  // controlled by the parent (bill-of-materials hover) when given, otherwise self-managed
  const active = controlled !== undefined ? controlled : local;
  const setActive = (id) => {
    setLocal(id);
    onActive?.(id);
  };
  const reduce = useReducedMotion();
  const current = nodes.find((n) => n.id === active);

  return (
    <div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 720 350" className="h-auto w-full min-w-[540px]" role="img" aria-label="System diagram: client, API, database and auth, deployed on Vercel, Netlify and Render">
          {/* deploy boundary */}
          <motion.rect
            x="10" y="10" width="700" height="330"
            fill="none" strokeDasharray="6 6"
            style={{ stroke: "var(--ink)", strokeOpacity: 0.45 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          <text x="26" y="36" className="fill-muted font-mono text-[12px] uppercase" style={{ letterSpacing: "0.14em" }}>
            Deploy ▸ Vercel · Netlify · Render
          </text>

          {/* wires */}
          {edges.map((e, i) => (
            <motion.path
              key={e.d}
              d={e.d}
              fill="none"
              strokeWidth="1.5"
              style={{ stroke: "var(--ink)" }}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.9 + i * 0.15, ease: "easeInOut" }}
            />
          ))}

          {/* data packets */}
          {!reduce &&
            edges.map((e, i) => (
              <g key={`p${e.d}`}>
                <circle r="4.5" style={{ fill: "var(--accent)" }}>
                  <animateMotion dur={`${e.dur}s`} repeatCount="indefinite" path={e.d} begin={`${1.8 + i * 0.3}s`} />
                </circle>
                <circle r="3" style={{ fill: "var(--ink)" }}>
                  <animateMotion dur={`${e.dur + 0.6}s`} repeatCount="indefinite" path={e.d} keyPoints="1;0" keyTimes="0;1" calcMode="linear" begin={`${2.2 + i * 0.3}s`} />
                </circle>
              </g>
            ))}

          {/* nodes */}
          {nodes.map((n, i) => {
            const on = active === n.id;
            return (
              <g
                key={n.id}
                tabIndex={0}
                role="button"
                aria-label={`${n.title}: ${n.tech}`}
                data-cursor="INSPECT"
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive(null)}
              >
                <motion.rect
                  x={n.x} y={n.y} width={n.w} height={n.h}
                  strokeWidth="1.75"
                  style={{ stroke: "var(--ink)" }}
                  animate={{ fill: on ? "var(--accent)" : "var(--surface)" }}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ pathLength: { duration: 1.1, delay: i * 0.18, ease: "easeInOut" }, fill: { duration: 0.2 } }}
                />
                <motion.g
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + i * 0.18 }}
                  style={{ fill: on ? "var(--on-accent)" : "var(--ink)", pointerEvents: "none" }}
                >
                  <text x={n.x + 14} y={n.y + 30} className="font-mono text-[15px] font-semibold" style={{ letterSpacing: "0.08em" }}>{n.title}</text>
                  <text x={n.x + 14} y={n.y + 55} className="font-mono text-[12px]" opacity="0.75">{n.sub}</text>
                  <text x={n.x + n.w - 12} y={n.y + 20} textAnchor="end" className="font-mono text-[10px]" opacity="0.55">{n.n}</text>
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mono-label mt-4 min-h-[1.5em] text-[11.5px] text-muted">
        <span className="text-accent-ink">›</span> {current ? `${current.title} — ${current.tech}` : "Hover a node to inspect it"}
        <span className="ml-3 sm:hidden">· swipe diagram ↔</span>
      </p>
    </div>
  );
}
