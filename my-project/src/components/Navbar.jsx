import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { nav } from "../data/portfolio";
import { toggleTheme, useTheme } from "../ui/theme";
import { ease } from "../ui/motion";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const dy = y - prev;
    // ignore trackpad jitter: only react to real movement
    if (dy > 6 && y > 240) setHidden(true);
    else if (dy < -6) setHidden(false);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openPalette = () => window.dispatchEvent(new Event("open-palette"));

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : 0 }}
        transition={{ duration: 0.4, ease }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 will-change-transform sm:px-7 sm:pt-6"
      >
        {/* opaque (no backdrop-blur): a fixed blur re-samples the page every scroll frame */}
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between border border-ink bg-bg px-3 py-2 sm:px-4">
          <a href="#home" data-cursor="TOP" className="flex min-h-11 items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center bg-ink font-mono text-[13px] font-semibold text-bg">MF</span>
            <span className="mono-label hidden text-ink sm:inline">Md Faij</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((n, i) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="mono-label relative block px-3.5 py-2 text-muted transition-colors hover:text-ink">
                  <span className={active === n.id ? "text-ink" : ""}>
                    <span className="mr-1.5 text-accent-ink">0{i + 1}</span>
                    {n.label}
                  </span>
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3.5 bottom-0.5 h-0.5 bg-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={openPalette}
              data-cursor="⌘K"
              className="mono-label hidden items-center gap-2 border border-ink/30 px-2.5 py-1.5 text-muted transition hover:border-ink hover:text-ink sm:flex"
            >
              Search <kbd className="border border-ink/30 px-1 text-[10px]">⌘K</kbd>
            </button>
            <button
              onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
              aria-label={`Switch to ${theme === "paper" ? "blueprint" : "paper"} theme`}
              data-cursor={theme === "paper" ? "BLUEPRINT" : "PAPER"}
              className="grid h-11 w-11 place-items-center border border-ink/30 transition hover:border-ink hover:bg-accent hover:text-on-accent sm:h-9 sm:w-9"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === "paper" ? <Moon size={16} /> : <Sun size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center border border-ink/30 sm:h-9 sm:w-9 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-bg px-7 pt-28"
            onClick={() => setOpen(false)}
          >
            <ul>
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }}
                  className="border-t border-ink"
                >
                  <a href={`#${n.id}`} className="flex items-baseline gap-4 py-4 font-display text-[44px] font-extrabold uppercase leading-none tracking-tight">
                    <span className="font-mono text-sm font-medium text-accent-ink">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
