import { headers } from "next/headers";
import type { Listing } from "./types";

// The page fetches the Node API route over HTTP (real client/server boundary).
// Next 16: server-side fetch needs an absolute URL and request APIs are async,
// so we build the origin from the incoming request headers. Page is
// force-dynamic (no build-time prerender of a self-fetch).
export async function fetchListing(): Promise<Listing> {
  const h = await headers();
  const host = h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";
  const res = await fetch(`${proto}://${host}/api/listing`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to load listing: ${res.status}`);
  return res.json();
}
