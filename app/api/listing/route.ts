import { getListing } from "@/lib/listing-data";

// Node.js API route serving the listing JSON — the page fetches this over HTTP,
// giving a real client/server boundary. Static dataset, so cache it.
export const dynamic = "force-static";

export async function GET() {
  return Response.json(getListing());
}
