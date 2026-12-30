import type { ReactNode } from "react";

/** A glass pane with two more standing behind it. For a single pane, use the `glass` class. */
export function Glass({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="glass-stack">
      <div className="glass-back" aria-hidden="true" />
      <div className="glass-back" aria-hidden="true" />
      <div className={`glass ${className}`}>{children}</div>
    </div>
  );
}
