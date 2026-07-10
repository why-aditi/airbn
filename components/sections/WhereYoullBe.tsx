import { ChevronRight } from "lucide-react";
import IllustratedMap from "../ui/IllustratedMap";

export default function WhereYoullBe({
  location,
  neighbourhood,
}: {
  location: string;
  neighbourhood: string;
}) {
  return (
    <section id="location" className="scroll-mt-20 border-t border-border-light pt-12">
      <h2 className="text-h2 font-semibold">Where you&rsquo;ll be</h2>
      <p className="mb-6 mt-1 text-base text-secondary">{location}</p>
      <IllustratedMap />
      <p className="mt-4 text-sm text-secondary">
        Exact location will be provided after booking.
      </p>
      <h3 className="mt-8 text-lg font-semibold">Neighbourhood highlights</h3>
      <p className="mt-2 text-base leading-relaxed">{neighbourhood}</p>
      <button className="mt-2 inline-flex items-center gap-1 font-semibold underline">
        Show more <ChevronRight size={16} />
      </button>
    </section>
  );
}
