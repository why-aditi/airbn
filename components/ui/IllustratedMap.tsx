import { Search, Plus, Minus, House } from "lucide-react";

// Flat stylized map illustration (not real tiles) — water/land regions, faint
// grid, decorative circles, centered house pin, with zoom + search controls.
export default function IllustratedMap() {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-card">
      <svg viewBox="0 0 800 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-label="Approximate location map">
        <rect width="800" height="450" fill="var(--color-land)" />
        {/* water region, diagonal */}
        <polygon points="0,450 0,250 320,450" fill="var(--color-water)" />
        <polygon points="800,0 800,180 520,0" fill="var(--color-water)" />
        {/* decorative accent circles */}
        <circle cx="150" cy="120" r="60" fill="var(--color-map-accent)" opacity="0.6" />
        <circle cx="640" cy="330" r="80" fill="var(--color-map-accent)" opacity="0.5" />
        <circle cx="470" cy="140" r="40" fill="var(--color-map-accent)" opacity="0.5" />
        {/* faint grid */}
        <g stroke="#ffffff" strokeWidth="1" opacity="0.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="450" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 100} x2="800" y2={i * 100} />
          ))}
        </g>
      </svg>

      {/* center pin */}
      <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-card">
        <House size={20} />
      </div>

      {/* controls */}
      <button aria-label="Search this area" className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-control">
        <Search size={16} />
      </button>
      <div className="absolute right-4 top-4 flex flex-col overflow-hidden rounded-lg bg-white shadow-control">
        <button aria-label="Zoom in" className="flex h-9 w-9 items-center justify-center border-b border-border-light hover:bg-panel">
          <Plus size={16} />
        </button>
        <button aria-label="Zoom out" className="flex h-9 w-9 items-center justify-center hover:bg-panel">
          <Minus size={16} />
        </button>
      </div>
    </div>
  );
}
