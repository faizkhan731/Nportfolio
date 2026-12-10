import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, profile, projects } from "../data/portfolio";
import { toggleTheme } from "../ui/theme";

/** The palette itself. Mounted only while open, so its query/selection reset on every open. */
function Panel({ onClose }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef(null);

  const items = useMemo(
    () => [
      ...nav.map((n, i) => ({
        group: "Go to",
        label: n.label,
        hint: `Sheet 0${i + 1}`,
        run: () => document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      { group: "Actions", label: "Switch theme", hint: "Paper ⇄ Blueprint", run: () => toggleTheme() },
      { group: "Actions", label: "Copy email", hint: profile.email, run: () => navigator.clipboard?.writeText(profile.email) },
      { group: "Actions", label: "Open résumé", hint: "PDF", run: () => window.open(profile.resume, "_blank") },
      { group: "Actions", label: "Plot this sheet", hint: "Print / save as PDF", run: () => window.print() },
      { group: "Actions", label: "Send an email", hint: "Opens your mail app", run: () => (window.location.href = `mailto:${profile.email}`) },
      ...projects.map((p) => ({
        group: "Projects",
        label: p.title,
        hint: p.link ? "Live" : "Private",
        run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }),
      })),
      { group: "Links", label: "GitHub", hint: "↗", run: () => window.open(profile.socials.github, "_blank") },
      { group: "Links", label: "LinkedIn", hint: "↗", run: () => window.open(profile.socials.linkedin, "_blank") },
    ],
    [],
  );

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    input.current?.focus();
  }, []);

  const run = (item) => {
    onClose();
    setTimeout(item.run, 150);
  };

  const onKeyDown = (e) => {
    const n = Math.max(filtered.length, 1);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => (i + 1) % n);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => (i - 1 + n) % n);
    } else if (e.key === "Enter" && filtered[idx]) run(filtered[idx]);
  };

  return (
    <motion.div
      initial={{ y: -20, scale: 0.97, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      exit={{ y: -20, scale: 0.97, opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => e.stopPropagation()}
      className="hard-shadow w-full max-w-lg border border-ink bg-bg"
    >
      <div className="flex items-center gap-3 border-b border-ink px-4">
        <span className="font-mono text-accent">›</span>
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setIdx(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Type a command…"
          aria-label="Command"
          className="w-full bg-transparent py-4 font-mono text-[14px] outline-none placeholder:text-muted"
        />
        <kbd className="mono-label border border-ink/30 px-1.5 py-0.5 text-[10px] text-muted">esc</kbd>
      </div>
      <ul className="max-h-[50vh] overflow-y-auto p-2">
        {filtered.length === 0 && <li className="px-3 py-6 text-center font-mono text-[13px] text-muted">No results</li>}
        {filtered.map((item, i) => (
          <li key={item.label}>
            {(i === 0 || filtered[i - 1].group !== item.group) && (
              <p className="mono-label px-3 pb-1 pt-3 text-[10px] text-muted">{item.group}</p>
            )}
            <button
              onMouseEnter={() => setIdx(i)}
              onClick={() => run(item)}
              className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-[15px] transition-colors ${
                i === idx ? "bg-accent text-on-accent" : ""
              }`}
            >
              <span className="font-medium">{item.label}</span>
              <span className="font-mono text-[11px] opacity-70">{item.hint}</span>
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/** ⌘K / Ctrl+K palette: jump to sections, switch theme, copy email, open links. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
      else if (/^[1-5]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        // number keys jump between sheets, unless the user is typing or a dialog is open
        const t = e.target;
        if (t.closest?.("input, textarea, select, [contenteditable], [role=dialog]")) return;
        document.getElementById(nav[Number(e.key) - 1]?.id)?.scrollIntoView({ behavior: "smooth" });
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-ink/40 px-4 pt-[16vh]"
        >
          <Panel onClose={() => setOpen(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
