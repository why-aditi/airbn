import { Star } from "lucide-react";

export default function Stars({
  count = 5,
  size = 14,
  className = "",
}: {
  count?: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={size} className="fill-primary text-primary" />
      ))}
    </span>
  );
}
