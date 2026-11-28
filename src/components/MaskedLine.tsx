import type { ReactNode } from "react";

/** A line of display text inside a mask, so it can slide up into view (see useReveal / Hero). */
const MaskedLine = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`line-mask ${className}`}>
    <span className="line-mask-inner">{children}</span>
  </span>
);

export default MaskedLine;
