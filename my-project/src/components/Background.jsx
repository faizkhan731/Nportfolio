const cols = ["A", "B", "C", "D", "E", "F"];
const rows = ["1", "2", "3", "4"];

/** Fixed drafting-sheet backdrop: grid, border frame, corner marks and A–F / 1–4 zone labels. */
export default function Background() {
  const corner = "absolute h-4 w-4 border-ink";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="sheet-grid absolute inset-0" />
      <div className="sheet-fade absolute inset-0" />
      <div className="absolute inset-2 border border-ink/30 sm:inset-3">
        <span className={`${corner} -left-px -top-px border-l-2 border-t-2`} />
        <span className={`${corner} -right-px -top-px border-r-2 border-t-2`} />
        <span className={`${corner} -bottom-px -left-px border-b-2 border-l-2`} />
        <span className={`${corner} -bottom-px -right-px border-b-2 border-r-2`} />

        {/* zone labels, like the grid references on a real drawing sheet */}
        <div className="absolute inset-x-8 top-0.5 hidden justify-around font-mono text-[9px] text-muted sm:flex">
          {cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className="absolute inset-y-16 left-1 hidden flex-col justify-around font-mono text-[9px] text-muted sm:flex">
          {rows.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
