import { profile } from "../data/portfolio";

const cell = "border-b border-r border-ink p-3 sm:p-4";

/** Footer styled as the title block in the corner of an engineering drawing. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-[1400px] px-5 pb-12 sm:px-10">
      <div className="grid grid-cols-2 border-l border-t border-ink font-mono md:grid-cols-6">
        {[
          ["Drawn by", profile.name],
          ["Date", String(year)],
          ["Scale", "1 : 1"],
          ["Sheet", "05 / 05"],
          ["Revision", "C"],
          ["Built with", "React · Tailwind · Motion"],
        ].map(([k, v]) => (
          <div key={k} className={cell}>
            <p className="mono-label text-[10px] text-muted">{k}</p>
            <p className="mt-1 text-[13px] font-medium">{v}</p>
          </div>
        ))}
        <div className={`${cell} col-span-2 flex flex-wrap items-center justify-between gap-3 md:col-span-6 print:hidden`}>
          <span className="mono-label text-muted">
            Keys: <kbd className="border border-ink/30 px-1">1</kbd>–<kbd className="border border-ink/30 px-1">5</kbd> jump to a sheet ·{" "}
            <kbd className="border border-ink/30 px-1">⌘K</kbd> command palette
          </span>
          <button
            onClick={() => window.print()}
            data-cursor="PRINT"
            className="mono-label border border-ink px-3 py-3 transition-colors hover:bg-ink hover:text-bg sm:py-1.5"
          >
            Plot this sheet ⎙
          </button>
        </div>
        <a
          href="#home"
          data-cursor="TOP"
          className={`${cell} group col-span-2 flex items-center justify-between bg-ink text-bg transition-colors hover:bg-accent hover:text-on-accent md:col-span-6`}
        >
          <span className="mono-label">© {year} {profile.name} — all rights reserved</span>
          <span className="mono-label transition-transform group-hover:-translate-y-0.5">Back to top ↑</span>
        </a>
      </div>
    </footer>
  );
}
