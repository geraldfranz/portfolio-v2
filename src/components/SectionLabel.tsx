import type { ReactNode } from "react";

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-mono text-xs text-(--text-subtle)">{children}</h3>
  );
}
