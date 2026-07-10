import { Share, Heart } from "lucide-react";

export default function TitleBlock({ title }: { title: string }) {
  return (
    <div className="flex items-end justify-between gap-6 pt-8">
      <h1 className="text-h1 font-semibold">{title}</h1>
      <div className="flex shrink-0 items-center gap-1">
        <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold underline hover:bg-panel">
          <Share size={16} /> Share
        </button>
        <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold underline hover:bg-panel">
          <Heart size={16} /> Save
        </button>
      </div>
    </div>
  );
}
