import type { Listing, Photo, Room } from "./types";

// Real listing photos live in public/photos (the listing's own images, placed
// locally — see README). Distributed across the 9 Photo-Tour categories.
const FILES = [
  "0622ab42-b851-4d55-9d9f-df3143bc5909.jpeg",
  "090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg",
  "153aa732-4935-48b8-a6fe-b469b6af5efc.jpeg",
  "1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg",
  "2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
  "23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg",
  "246bd88d-4dd6-4117-a401-02a36ebfcf16.jpeg",
  "30ad93b2-293f-494d-b645-626303c6cb93.jpeg",
  "34529829-a971-44d3-ac2f-90ea3678a34d.jpeg",
  "3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg",
  "3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg",
  "3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg",
  "42befad7-fb29-473d-91db-b03e7a544d1d.jpeg",
  "48a8ffbc-fbf7-4f84-bc29-ee400da3f08b.jpeg",
  "4fede77d-7a71-446f-89e3-263af937f3fa.jpeg",
  "56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg",
  "5adfdf3e-d497-4efc-ab8c-fc559dab311e.jpeg",
  "5b856fde-a393-41bf-b373-c9d02e64221f.jpeg",
  "608748cd-6ee7-4a71-88a2-ba79d3ddba5a.jpeg",
  "67c61c6f-6260-4809-9510-0360e58a345d.jpeg",
  "70325367-cbae-4993-b560-18cd3f6edd53.jpeg",
  "79addceb-8c2d-419b-80ff-e29af426a94c.jpeg",
  "79f59adb-5a5f-4d6c-8109-1f01f4ca0d03.jpeg",
  "862d936c-0f34-4e50-af87-b519e2781d19.jpeg",
  "8eb65a8b-e795-4870-b141-6f63b1be24ae.jpeg",
  "929545d3-e241-46c0-8a70-c24531ce7b54.jpeg",
  "9642a60d-e9de-4e1a-89c2-9ebd230f4a74.jpeg",
  "97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg",
  "9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg",
  "9be71047-fc52-438a-9270-75cb470f6752.jpeg",
  "a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg",
  "a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg",
  "b6599f26-d65c-4df0-baf2-ef18c82a86a3.jpeg",
  "cc7a56bd-242c-498a-9aef-0cffac619e54.jpeg",
  "dc01fd46-b119-48d3-a43b-f6c093e26eca.jpeg",
  "ddc853d7-e658-405c-bedc-8f31106c447e.jpeg",
  "f19d8c0a-1d88-42a4-9218-686d4f0db7e4.jpeg",
  "f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg",
  "f6de1663-4e9c-4414-b63b-29a154a92ee1.jpeg",
  "fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg",
  "fe37b80e-da8a-4225-b27b-dfbb5d763c01.jpeg",
];

// [name, key, count-or-explicit-id-list, amenity list]. Total photos = 41.
// A string[] pins exact photos to the room; a number draws that many from the
// remaining files in order. Per-room amenity lists are best-effort, see README.
const ROOM_SPEC: [string, string, number | string[], string[]][] = [
  ["Living room 1", "living-room-1", ["a9831aeb-f441-44f5-a38f-4cf54e3f0fcf", "a45feaa2-b607-4092-83ac-5fd4b2894959", "f1da1c3d-0d10-481e-9b63-c71f9073f30b"], ["Sofa", "Air conditioning", "Ceiling fan", "TV"]],
  ["Living room 2", "living-room-2", ["b6599f26-d65c-4df0-baf2-ef18c82a86a3", "9be71047-fc52-438a-9270-75cb470f6752", "f6de1663-4e9c-4414-b63b-29a154a92ee1", "b6599f26-d65c-4df0-baf2-ef18c82a86a3", "34529829-a971-44d3-ac2f-90ea3678a34d", "153aa732-4935-48b8-a6fe-b469b6af5efc", "34529829-a971-44d3-ac2f-90ea3678a34d"], ["Ceiling fan", "Hot Tub"]],
  ["Full kitchen", "full-kitchen", ["56c44812-52c0-4481-90d8-101ec1f34c7a", "ddc853d7-e658-405c-bedc-8f31106c447e"], ["Freezer", "Fridge", "Blender", "Cooker", "Cooking basics", "Kettle", "Microwave", "Toaster", "Wine glasses", "Coffee", "Crockery and cutlery"]],
  ["Bedroom", "bedroom", ["67c61c6f-6260-4809-9510-0360e58a345d", "1c827136-4a85-4fe0-8e69-3fd8ea19bb17", "0622ab42-b851-4d55-9d9f-df3143bc5909", "67c61c6f-6260-4809-9510-0360e58a345d", "48a8ffbc-fbf7-4f84-bc29-ee400da3f08b", "3cf31697-f3f3-4c60-82c4-029acb119ae4"], ["Double bed", "Air conditioning", "Bed linen", "Ceiling fan", "Clothes storage", "Cot", "Hangers", "Iron", "Room-darkening blinds", "Cleaning available during stay", "Cleaning products", "Long-term stays allowed", "Private entrance", "Wifi"]],
  ["Full bathroom", "full-bathroom", ["97c78f8a-5090-4663-aebc-ba4e13b47092"], ["Hairdryer", "Hot water", "Shampoo", "Shower gel"]],
  ["Gym", "gym", ["9aa8e65f-94ac-4ba0-9a10-9ec91e536d22", "246bd88d-4dd6-4117-a401-02a36ebfcf16", "4fede77d-7a71-446f-89e3-263af937f3fa", "79f59adb-5a5f-4d6c-8109-1f01f4ca0d03", "f19d8c0a-1d88-42a4-9218-686d4f0db7e4"], ["Air conditioning", "Gym", "Exercise equipment", "Ceiling fan"]],
  ["Exterior", "exterior", ["23ea6621-6f74-4baa-acea-2fd03e312b41", "5adfdf3e-d497-4efc-ab8c-fc559dab311e", "608748cd-6ee7-4a71-88a2-ba79d3ddba5a", "5b856fde-a393-41bf-b373-c9d02e64221f", "5b856fde-a393-41bf-b373-c9d02e64221f", "42befad7-fb29-473d-91db-b03e7a544d1d"], ["Free parking on premises", "Alfresco dining", "Exterior security cameras", "Outdoor seating", "Garden", "Building staff"]],
  ["Pool", "pool", ["fc02f48f-a937-42c5-895d-f9cc3113d6ca", "929545d3-e241-46c0-8a70-c24531ce7b54", "8eb65a8b-e795-4870-b141-6f63b1be24ae"], ["Shared pool", "Sun loungers", "Poolside seating", "Outdoor shower", "Pool towels"]],
  ["Additional photos", "additional", ["70325367-cbae-4993-b560-18cd3f6edd53", "cc7a56bd-242c-498a-9aef-0cffac619e54", "30ad93b2-293f-494d-b645-626303c6cb93", "9642a60d-e9de-4e1a-89c2-9ebd230f4a74", "b6599f26-d65c-4df0-baf2-ef18c82a86a3", "dc01fd46-b119-48d3-a43b-f6c093e26eca", "fe37b80e-da8a-4225-b27b-dfbb5d763c01", "3c90338e-86b4-423f-aae1-279e0ccc3a18", "862d936c-0f34-4e50-af87-b519e2781d19", "79addceb-8c2d-419b-80ff-e29af426a94c"], ["Entrance", "Corridor", "Building exterior", "Neighbourhood views"]],
];

function buildRooms(): Room[] {
  // Files pinned to a room by explicit id are excluded from the sequential pool.
  const pinned = new Set(
    ROOM_SPEC.flatMap(([, , spec]) => (Array.isArray(spec) ? spec : [])).map((id) => `${id}.jpeg`),
  );
  const pool = FILES.filter((f) => !pinned.has(f));
  const rooms: Room[] = [];
  let i = 0;
  for (const [name, key, spec, amenities] of ROOM_SPEC) {
    const files = Array.isArray(spec) ? spec.map((id) => `${id}.jpeg`) : pool.slice(i, (i += spec));
    const photos: Photo[] = files.map((file, n) => ({
      // position-based id: the same file may appear more than once in a room
      id: `${key}-${n}`,
      src: `/photos/${file}`,
      alt: `${name} — photo ${n + 1}`,
      room: name,
    }));
    rooms.push({ key, name, amenities, photos });
  }
  return rooms;
}

const rooms = buildRooms();
const photos = rooms.flatMap((r) => r.photos); // flat global-index order

export const listing: Listing = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  summaryHeading: "Entire serviced apartment in Candolim, India",
  meta: "3 guests · 1 bedroom · 1 bed · 1 bathroom",
  rating: 4.95,
  reviewCount: 19,
  price: "₹28,499",
  nights: 5,
  dateRangeLabel: "18 Oct 2026 - 23 Oct 2026",
  checkIn: "10/18/2026",
  checkOut: "10/23/2026",
  guests: "2 guests",
  description: "🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it’s ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴",  
  host: {
    name: "Mirashya Homes",
    subtitle: "Host",
    reviews: 1463,
    rating: 4.68,
    yearsHosting: 2,
    responseRate: "100%",
    responseTime: "within an hour",
    bornDecade: "Born in the 80s",
    school: "NICMAR GOA",
    coHosts: [
      { name: "Sharath", avatar: "/co1.jpg" },
      { name: "Aman Dev Pahwa", avatar: "/co2.jpg" },
      { name: "Maria Karen Priyanka", avatar: "/co3.jpg" },
      { name: "Simran", avatar: "/rev5.jpeg" },
      { name: "Pallavi", avatar: "/rev1.jpeg" },
      { name: "Sanyukta", avatar: "/rev2.jpeg" },
      { name: "Shruti", color: "#f7dce7", textColor: "#d6539a" },
      { name: "Amisha", color: "#dbe7fa", textColor: "#5b87e0" },
    ],
  },
  highlights: [
    { icon: "outdoor", title: "Outdoor entertainment", body: "The pool and alfresco dining are great for summer trips." },
    { icon: "cool", title: "Designed for staying cool", body: "Beat the heat with the A/C and ceiling fan." },
    { icon: "checkin", title: "Self check-in", body: "You can check in with the building staff." },
  ],
  amenities: [
    { label: "Kitchen", icon: "CookingPot", available: true },
    { label: "Wifi", icon: "Wifi", available: true },
    { label: "Dedicated workspace", icon: "Laptop", available: true },
    { label: "Free parking on premises", icon: "SquareParking", available: true },
    { label: "Pool", icon: "Waves", available: true },
    { label: "Hot tub", icon: "Bath", available: true },
    { label: "Pets allowed", icon: "PawPrint", available: true },
    { label: "Exterior security cameras on property", icon: "Cctv", available: true },
    { label: "Carbon monoxide alarm", icon: "BellRing", available: false },
    { label: "Smoke alarm", icon: "AlarmSmoke", available: false },
  ],
  amenitiesTotal: 50,
  ratingCategories: [
    { label: "Cleanliness", value: 5.0, icon: "Sparkles" },
    { label: "Accuracy", value: 5.0, icon: "CircleCheck" },
    { label: "Check-in", value: 5.0, icon: "Key" },
    { label: "Communication", value: 5.0, icon: "MessageCircle" },
    { label: "Location", value: 4.8, icon: "MapPin" },
    { label: "Value", value: 4.8, icon: "Tag" },
  ],
  ratingHistogram: [1, 0.04, 0.02, 0, 0.02], // 5★ .. 1★
  reviewPills: [
    { label: "Comfort", icon: "Sofa", count: 6 },
    { label: "Accuracy", icon: "CircleCheck", count: 5 },
    { label: "Hot tub", icon: "Bath", count: 5 },
    { label: "Condition", icon: "Sparkles", count: 4 },
    { label: "Hospitality", icon: "HeartHandshake", count: 8 },
    { label: "Cleanliness", icon: "SprayCan", count: 4 },
    { label: "Check-in", icon: "Key", count: 4 },
  ],
  reviews: [
    { id: "r1", name: "Amit", avatarColor: "#e7d7b8", avatarTextColor: "rgb(193, 133, 42)", tenure: "5 years on Airbnb", rating: 5, date: "1 week ago", text: "Amazing stay! The jacuzzi was the highlight and the place was spotless. Great location, close to the beach and cafés. The host and building staff were very responsive and helpful throughout our stay." },
    { id: "r2", name: "Aheesh", avatarColor: "#059669", avatar: "/rev1.jpeg", tenure: "3 years on Airbnb", rating: 5, date: "2 weeks ago", text: "Beautiful apartment, exactly as pictured. Very comfortable for a couple's getaway. Would definitely book again." },
    { id: "r3", name: "Samiksha", avatarColor: "#db2777", avatar: "/rev2.jpeg", tenure: "2 years on Airbnb", rating: 5, date: "3 weeks ago", text: "Loved the interiors and the pool. Check-in was smooth and self-guided. Highly recommend for a relaxing Goa trip." },
    { id: "r4", name: "Vedant", avatarColor: "#e4dcf5", avatarTextColor: "rgb(139, 111, 196)", tenure: "4 years on Airbnb", rating: 5, date: "1 month ago", text: "Great value for money. Clean, cool and quiet. The A/C and ceiling fan kept us comfortable even in the afternoon heat." },
    { id: "r5", name: "Vaibhav S", avatarColor: "#ea580c", avatar: "/rev3.jpeg", tenure: "1 year on Airbnb", rating: 5, date: "1 month ago", text: "Perfect location, minutes from Candolim Beach. Stylish and cozy. The private jacuzzi made it feel special." },
    { id: "r6", name: "Mohd", avatarColor: "#0891b2", avatar: "/rev4.jpeg", tenure: "6 years on Airbnb", rating: 5, date: "2 months ago", text: "Excellent hospitality and a spotless home. Everything worked as expected and the host was quick to respond to any questions." },
  ],
  location: "Candolim, Goa, India",
  neighbourhood:
    "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.",
  thingsToKnow: [
    { icon: "CalendarX", title: "Cancellation policy", lines: ["Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.", "Review this host's full policy for details."] },
    { icon: "Clock", title: "House rules", lines: ["Check-in after 2:00 pm", "Checkout before 11:00 am", "3 guests maximum"] },
    { icon: "ShieldCheck", title: "Safety & property", lines: ["Carbon monoxide alarm not reported", "Smoke alarm not reported", "Exterior security cameras on property"] },
  ],
  nearby: [
    { id: "n1", title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: 4.91, src: photos[6].src },
    { id: "n2", title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: 4.95, src: photos[19].src },
    { id: "n3", title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: 4.94, src: photos[31].src },
    { id: "n4", title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: 4.96, src: photos[9].src },
    { id: "n5", title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: 4.95, src: photos[27].src },
    { id: "n6", title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool", price: "₹45,648", rating: 5.0, src: photos[13].src },
    { id: "n7", title: "Luxury Apt | Private Pool | 6 Mins from Beach", price: "₹48,786", rating: 4.93, src: photos[24].src },
    { id: "n8", title: "Serendipity Cottage - Calm Stay in Calangute-Baga.", price: "₹22,824", rating: 4.92, src: photos[37].src },
  ],
  rooms,
  photos,
  // hero grid: LR2 pic 4, LR2 pic 1, Bedroom pic 1, LR2 pic 2, Exterior pic 4
  heroPhotos: [
    rooms[1].photos[3],
    rooms[1].photos[0],
    rooms[3].photos[0],
    rooms[1].photos[1],
    rooms[6].photos[3],
  ],
};

// Shared accessor — used by the API route (and directly if ever needed).
export function getListing(): Listing {
  return listing;
}
