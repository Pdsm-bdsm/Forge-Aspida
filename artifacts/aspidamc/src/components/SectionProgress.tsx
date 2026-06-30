const SECTIONS = [
  { num: "01", label: "FORGE" },
  { num: "02", label: "PANTHEON" },
  { num: "03", label: "GATES" },
];

export function SectionProgress({ active }: { active: number }) {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[90] flex-col items-end gap-0 hidden md:flex">
      {SECTIONS.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <span
              className="font-mono text-[10px] tracking-widest transition-all duration-300"
              style={{ color: i === active ? "#D4B14A" : "#2A2620", lineHeight: "2.5" }}
            >
              {s.num} — {s.label}
            </span>
          </div>
          <div
            className="w-px transition-all duration-300"
            style={{
              height: 32,
              background: i === active ? "#D4B14A" : "#2A2620",
            }}
          />
        </div>
      ))}
    </div>
  );
}