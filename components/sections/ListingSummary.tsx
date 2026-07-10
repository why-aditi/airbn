export default function ListingSummary({
  heading,
  meta,
}: {
  heading: string;
  meta: string;
}) {
  return (
    <div>
      <h2 className="text-h2 font-semibold">{heading}</h2>
      <p className="mt-1 text-base text-primary">{meta}</p>
    </div>
  );
}
