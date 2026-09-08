import type { ReactNode } from "react";

export function DemoShell({
  title,
  status,
  children,
  accent = "text-neon",
  dot = "bg-neon",
}: {
  title: string;
  status: string;
  children: ReactNode;
  accent?: string;
  dot?: string;
}) {
  return (
    <div className="glass-strong overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 animate-pulse rounded-full ${dot}`} />
          <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${accent}`}>
            {title}
          </span>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-mist">
          {status}
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}