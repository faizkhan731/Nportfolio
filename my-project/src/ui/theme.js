import { useSyncExternalStore } from "react";

const subs = new Set();
const get = () => document.documentElement.dataset.theme || "paper";

export function useTheme() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    get,
    () => "paper",
  );
}

/** Toggle paper <-> blueprint, with a circular wipe from (x, y) where supported. */
export function toggleTheme(origin) {
  const next = get() === "paper" ? "blueprint" : "paper";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    subs.forEach((f) => f());
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) return apply();

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}
