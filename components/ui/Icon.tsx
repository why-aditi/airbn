import * as Lucide from "lucide-react";
import type { LucideProps } from "lucide-react";

// ponytail: whole-lib import for string-keyed icons; swap to explicit imports
// if client bundle size ever matters.
type IconName = keyof typeof Lucide;

export default function Icon({
  name,
  ...props
}: { name: string } & LucideProps) {
  const Cmp = (Lucide as Record<string, unknown>)[name] as
    | React.ComponentType<LucideProps>
    | undefined;
  if (!Cmp) return null;
  return <Cmp aria-hidden strokeWidth={1.8} {...props} />;
}

export type { IconName };
