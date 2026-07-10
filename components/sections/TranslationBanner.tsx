import { Languages } from "lucide-react";

export default function TranslationBanner() {
  return (
    <div className="flex items-center gap-3 rounded-card bg-panel px-5 py-4 text-sm">
      <Languages size={18} className="text-secondary" />
      <span>
        Some info has been automatically translated.{" "}
        <button className="font-semibold underline">Show original</button>
      </span>
    </div>
  );
}
