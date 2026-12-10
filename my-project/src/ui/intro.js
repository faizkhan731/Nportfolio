// Show the intro curtain once per browser session (skipped for reduced-motion users).
const KEY = "intro-seen";
const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const seen = typeof sessionStorage !== "undefined" && sessionStorage.getItem(KEY);
if (typeof sessionStorage !== "undefined") sessionStorage.setItem(KEY, "1");

export const showIntro = !seen && !reduce;
/** Seconds the hero should wait before animating in. */
export const introDelay = showIntro ? 1.5 : 0;
