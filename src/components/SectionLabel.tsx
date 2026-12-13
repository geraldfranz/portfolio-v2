import type { ReactNode } from "react";

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-mono text-xs text-[var(--text-subtle)]">{children}</h2>
  );
}
