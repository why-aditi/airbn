// Letter-initial avatar (spec shows several reviewers/co-hosts as colored
// initial circles; we use this everywhere rather than fabricating faces).
export default function Avatar({
  name,
  color = "#717171",
  textColor = "#ffffff",
  size = 40,
  src,
}: {
  name: string;
  color?: string;
  textColor?: string;
  size?: number;
  src?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{ width: size, height: size, backgroundColor: color, color: textColor, fontSize: size * 0.42 }}
      aria-hidden
    >
      {initial}
    </span>
  );
}
