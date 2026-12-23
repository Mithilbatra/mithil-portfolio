import type { CaseStatus } from "@/lib/data";

const COLOR: Record<CaseStatus, string> = {
  LIVE: "var(--info)",
  SHIPPED: "var(--ok)",
  PROTOTYPE: "var(--warn)",
  RESEARCH: "var(--accent)",
};

export default function StatusChip({ status }: { status: CaseStatus }) {
  const color = COLOR[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
      style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)`, borderColor: `color-mix(in srgb, ${color} 25%, transparent)` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {status}
    </span>
  );
}
