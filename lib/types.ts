export interface Photo {
  id: string;
  src: string;
  alt: string;
  room: string; // category/room name, e.g. "Bedroom"
}

export interface Room {
  key: string;
  name: string;
  amenities: string[];
  photos: Photo[];
}

export interface Amenity {
  label: string;
  icon: string; // lucide icon name
  available: boolean; // false → struck-through/unavailable
}

export interface Highlight {
  icon: string;
  title: string;
  body: string;
}

export interface RatingCategory {
  label: string;
  value: number;
  icon: string;
}

export interface Review {
  id: string;
  name: string;
  avatarColor: string; // for letter-initial avatar
  avatarTextColor?: string; // letter color (defaults to white)
  avatar?: string; // photo URL; falls back to letter-initial when absent
  tenure: string; // "3 years on Airbnb"
  rating: number;
  date: string;
  text: string;
}

export interface ReviewPill {
  label: string;
  icon: string;
  count: number;
}

export interface CoHost {
  name: string;
  avatar?: string; // photo URL; falls back to letter-initial when absent
  color?: string; // letter-initial background
  textColor?: string; // letter color
}

export interface Host {
  name: string;
  subtitle: string;
  reviews: number;
  rating: number;
  yearsHosting: number;
  responseRate: string;
  responseTime: string;
  bornDecade: string;
  school: string;
  coHosts: CoHost[];
}

export interface NearbyListing {
  id: string;
  title: string;
  price: string;
  rating: number;
  src: string;
}

export interface ThingToKnow {
  icon: string;
  title: string;
  lines: string[];
}

export interface Listing {
  title: string;
  summaryHeading: string; // "Entire serviced apartment in Candolim, India"
  meta: string; // "3 guests · 1 bedroom · 1 bed · 1 bathroom"
  rating: number;
  reviewCount: number;
  price: string; // "₹28,499"
  nights: number;
  dateRangeLabel: string; // "18 Oct 2026 - 23 Oct 2026"
  checkIn: string;
  checkOut: string;
  guests: string;
  description: string;
  host: Host;
  highlights: Highlight[];
  amenities: Amenity[];
  amenitiesTotal: number;
  ratingCategories: RatingCategory[];
  ratingHistogram: number[]; // 5→1 star distribution (fractions 0..1)
  reviewPills: ReviewPill[];
  reviews: Review[];
  neighbourhood: string;
  location: string; // "Candolim, Goa, India"
  thingsToKnow: ThingToKnow[];
  nearby: NearbyListing[];
  rooms: Room[];
  photos: Photo[]; // flat, global-index order — backs the Lightbox counter
  heroPhotos: Photo[]; // the 5 photos of the main-page hero grid
}
