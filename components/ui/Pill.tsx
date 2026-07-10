import type { ButtonHTMLAttributes } from "react";

// White bordered pill button ("Show all N …"). Reused across sections.
export default function Pill({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-5 py-3 text-base font-semibold text-primary transition hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
