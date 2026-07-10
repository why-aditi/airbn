import { Star, MapPin, GraduationCap, ShieldCheck } from "lucide-react";
import Avatar from "../ui/Avatar";
import type { Host } from "@/lib/types";

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="border-b border-border-light py-3 last:border-0">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-xs text-secondary">{label}</div>
    </div>
  );
}

export default function MeetYourHost({ host }: { host: Host }) {
  return (
    <section className="border-t border-border-light pt-12">
      <h2 className="text-h2 font-semibold">Meet your host</h2>

      <div className="mt-6 grid grid-cols-[340px_1fr] gap-10">
        {/* left column: host card + personal details */}
        <div>
          <div className="rounded-card border border-border-light p-6 shadow-card">
            <div className="flex">
              {/* avatar + name */}
              <div className="flex flex-1 flex-col items-center justify-center pr-6 text-center">
                <div className="relative">
                  <Avatar name={host.name} src="/host.jpeg" size={88} />
                  <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-pink text-white ring-2 ring-white">
                    <svg viewBox="0 0 32 32" aria-hidden fill="currentColor" className="h-6 w-6">
                      <path d="M16 1a15 15 0 1 1 0 30 15 15 0 0 1 0-30zm0 2a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm7 7.59L24.41 12 13.5 22.91 7.59 17 9 15.59l4.5 4.5z" />
                    </svg>
                  </span>
                </div>
                <div className="mt-4 text-2xl font-bold leading-tight">{host.name}</div>
                <div className="mt-1 text-xs text-secondary">{host.subtitle}</div>
              </div>
              {/* stats */}
              <div className="flex flex-col justify-center border-l border-border-light pl-6">
                <Stat value={host.reviews.toLocaleString()} label="Reviews" />
                <Stat
                  value={
                    <span className="flex items-center gap-1">
                      {host.rating} <Star size={14} className="fill-primary text-primary" />
                    </span>
                  }
                  label="Rating"
                />
                <Stat value={host.yearsHosting} label="Years hosting" />
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <p className="flex items-center gap-3"><MapPin size={18} className="shrink-0" /> {host.bornDecade}</p>
            <p className="flex items-center gap-3"><GraduationCap size={18} className="shrink-0" /> Where I went to school: {host.school}</p>
          </div>
        </div>

        {/* right column: co-hosts + host details */}
        <div>
          <h3 className="text-lg font-semibold">Co-Hosts</h3>
          <div className="mt-3 grid grid-cols-3 gap-x-6 gap-y-4">
            {host.coHosts.map((c) => (
              <div key={c.name} className="flex items-center gap-2">
                <Avatar name={c.name} src={c.avatar} color={c.color ?? "#767676"} textColor={c.textColor} size={36} />
                <span className="text-sm">{c.name}</span>
              </div>
            ))}
          </div>

          <h3 className="mt-8 text-lg font-semibold">Host details</h3>
          <div className="mt-2 space-y-1 text-sm">
            <p>Response rate: {host.responseRate}</p>
            <p>Responds {host.responseTime}</p>
          </div>

          <button className="mt-6 rounded-lg bg-panel px-6 py-3 text-sm font-semibold hover:bg-border-light">
            Message host
          </button>

          <div className="mt-6 flex items-start gap-3 text-xs text-secondary">
            <ShieldCheck size={18} className="shrink-0" />
            <p>To help protect your payment, always use Airbnb to send money and communicate with hosts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
