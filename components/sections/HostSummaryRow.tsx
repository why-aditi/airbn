import Avatar from "../ui/Avatar";

export default function HostSummaryRow({
  name,
  yearsHosting,
}: {
  name: string;
  yearsHosting: number;
}) {
  return (
    <div className="flex items-center gap-4">
      <Avatar name={name} src="/host.jpeg" size={48} />
      <div>
        <div className="text-base font-semibold">Hosted by {name}</div>
        <div className="text-sm text-secondary">{yearsHosting} years hosting</div>
      </div>
    </div>
  );
}
