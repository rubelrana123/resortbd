export const navItems = [
  {
    label: "RESORTS",
    href: "/resort",
    icon: (
      <path d="M6.5 18.5c3.8-6.1 6.9-10.4 11-13.1m-2 5.2c-2.5-1.8-5.8-2.3-9.2-1.4m5.1 2.7c-2.9.2-5.7 1.4-8 3.7m9.1-4.8c.7-2.9.1-5.5-1.9-7.8m2.9 7.6c2-1.5 4.4-2.3 7.1-2.3M5 21h14" />
    ),
  },
  {
    label: "BOATS",
    href: "/ships",
    active: true,
    icon: <path d="M12 3v12m0-12 6.5 9H12m0-9-6.5 9H12M4 17h16l-2 4H6z" />,
  },
  {
    label: "SHIPS",
    href: "/ships",
    icon: <path d="M4 14h16l-2.2 5H6.2zm4-4h8v4H8zm2-4h4v4h-4zm-4 8v-3m12 3v-3M7 21h10" />,
  },
  {
    label: "TRIPS",
    href: "/boardtrips",
    icon: <path d="M7 18.5 4 20V6.5L7 5m0 13.5V5m0 13.5 6-3m-6-10 6-3m0 13V2.5m0 13 4 2m-4-15 4 2m0 13V4.5" />,
  },
];

export const destinationOptions = [
  "Tanguar Haor",
  "Sundarbans river cruise",
  "Cox's Bazar bay trip",
  "Saint Martin island route",
  "Kaptai Lake",
];

export const shipVideoUrl =
  "https://resortsbd.com/upload/hero_videos/1780730958_boats_hero_video.mp4";

export type BoatPackage = {
  id: string;
  slug: string;
  title: string;
  dateLabel: string;
  location: string;
  boatName: string;
  originalPrice: number;
  price: number;
  discount: string;
  image: string;
};

export const popularPackages: BoatPackage[] = [
  {
    id: "tanguar-june",
    slug: "16-17-june-2026",
    title: "23-24 June Tanguar Haor Package",
    dateLabel: "23-24 Jun",
    location: "Tanguar Haor",
    boatName: "MB SHIKHORE",
    originalPrice: 6000,
    price: 5400,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sundarbans-july",
    slug: "sundarbans-july",
    title: "12-13 July Sundarbans Cruise",
    dateLabel: "12-13 Jul",
    location: "Sundarbans",
    boatName: "MV BANGLA",
    originalPrice: 8500,
    price: 7650,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kaptai-aug",
    slug: "kaptai-august",
    title: "5-6 August Kaptai Lake Trip",
    dateLabel: "5-6 Aug",
    location: "Kaptai Lake",
    boatName: "MT AVANTIKA",
    originalPrice: 7200,
    price: 6480,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "cox-trip",
    slug: "cox-bazar-trip",
    title: "18-19 June Bay Explorer",
    dateLabel: "18-19 Jun",
    location: "Cox's Bazar",
    boatName: "SEA QUEEN",
    originalPrice: 5500,
    price: 4950,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1569263979104-865ab7f7a277?auto=format&fit=crop&w=900&q=80",
  },
];

export type BoatOffer = {
  id: string;
  slug: string;
  name: string;
  location: string;
  rating: number;
  image: string;
};

export const specialBoatOffers: BoatOffer[] = [
  {
    id: "majestic-tangua",
    slug: "16-17-june-2026",
    name: "Majestic Tangua",
    location: "Tanguar Haor",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1569263979104-865ab7f7a277?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "river-king",
    slug: "river-king",
    name: "River King Deluxe",
    location: "Sundarbans",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "haor-prince",
    slug: "haor-prince",
    name: "Haor Prince",
    location: "Sunamganj",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "blue-wave",
    slug: "blue-wave",
    name: "Blue Wave Cruiser",
    location: "Kaptai Lake",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=900&q=80",
  },
];

export const popularBoats: BoatOffer[] = [
  {
    id: "torongo-bilas",
    slug: "torongo-bilas",
    name: "Torongo Bilas",
    location: "Tanguar Haor",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "rongger-khea",
    slug: "rongger-khea",
    name: "RongGer Khea",
    location: "Sundarbans",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "meghna-star",
    slug: "meghna-star",
    name: "Meghna Star",
    location: "Barishal",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
];

export const statsItems = [
  { label: "Daily Visitors", value: "5000+", icon: "visitors" },
  { label: "Our Properties", value: "60+", icon: "properties" },
  { label: "Our Customers", value: "10,500+", icon: "customers" },
  { label: "Our Agents", value: "100+", icon: "agents" },
];

export const footerDiscoverLinks = [
  "Home",
  "About Us",
  "Contact Us",
  "Refund Policy",
  "Privacy Policy",
  "Terms & Conditions",
];

export const footerServiceLinks = ["Resorts", "Boats", "Ships", "Trips"];

export type Cabin = {
  id: string;
  number: string;
  capacity: string;
  roomType: string;
  amenities: string[];
  note: string;
  originalPrice: number;
  price: number;
  discount: string;
  badge: string;
  image: string;
};

export type TripDetail = {
  slug: string;
  title: string;
  boatName: string;
  location: string;
  route: string;
  departure: string;
  returnDate: string;
  rating: number;
  reviews: number;
  discount: string;
  heroImage: string;
  availableCabins: number;
  cabins: Cabin[];
};

export const tripDetails: Record<string, TripDetail> = {
  "16-17-june-2026": {
    slug: "16-17-june-2026",
    title: "16-17 June 2026",
    boatName: "M.V. Shuvra",
    location: "Tangon River",
    route: "Sunamganj - Sylhet",
    departure: "16 Jun 2026",
    returnDate: "17 Jun 2026",
    rating: 5.0,
    reviews: 12276,
    discount: "50% OFF",
    heroImage:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80",
    availableCabins: 8,
    cabins: [
      {
        id: "l01",
        number: "L01",
        capacity: "2 persons",
        roomType: "Attached Couple Room",
        amenities: ["High Commode", "Amenities"],
        note: "Inclusions: Sunamganj - Sylhet",
        originalPrice: 4000,
        price: 3600,
        discount: "10% OFF",
        badge: "Non-AC",
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: "l02",
        number: "L02",
        capacity: "2 persons",
        roomType: "Attached Couple Room",
        amenities: ["High Commode", "Amenities"],
        note: "Inclusions: Sunamganj - Sylhet",
        originalPrice: 4000,
        price: 3600,
        discount: "10% OFF",
        badge: "Non-AC",
        image:
          "https://images.unsplash.com/photo-1611892440502-42a792e24d32?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: "open-bed-l",
        number: "Open Bed - L",
        capacity: "1 person",
        roomType: "Shared Open Bed",
        amenities: ["Shared Bathroom", "Amenities"],
        note: "Inclusions: Sunamganj - Sylhet",
        originalPrice: 2500,
        price: 2250,
        discount: "10% OFF",
        badge: "Non-AC",
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=400&q=80",
      },
    ],
  },
};

const defaultCabins: Cabin[] = [
  {
    id: "101",
    number: "101",
    capacity: "2 persons",
    roomType: "Attached Couple Room",
    amenities: ["High Commode", "Amenities"],
    note: "Welcome aboard — comfortable river cruise cabin",
    originalPrice: 14000,
    price: 12600,
    discount: "10% OFF",
    badge: "Non-AC",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "102",
    number: "102",
    capacity: "2 persons",
    roomType: "Attached Couple Room",
    amenities: ["High Commode", "Amenities"],
    note: "Welcome aboard — comfortable river cruise cabin",
    originalPrice: 14000,
    price: 12600,
    discount: "10% OFF",
    badge: "AC",
    image:
      "https://images.unsplash.com/photo-1611892440502-42a792e24d32?auto=format&fit=crop&w=400&q=80",
  },
];

function buildTripFromPackage(pkg: BoatPackage): TripDetail {
  return {
    slug: pkg.slug,
    title: pkg.dateLabel,
    boatName: pkg.boatName,
    location: pkg.location,
    route: `${pkg.location} Cruise Route`,
    departure: pkg.dateLabel.split("-")[0]?.trim() ?? "TBD",
    returnDate: pkg.dateLabel.split("-")[1]?.trim() ?? "TBD",
    rating: 4.8,
    reviews: 1840,
    discount: pkg.discount,
    heroImage: pkg.image.replace("w=900", "w=1600"),
    availableCabins: 6,
    cabins: defaultCabins,
  };
}

function buildTripFromOffer(offer: BoatOffer): TripDetail {
  return {
    slug: offer.slug,
    title: offer.name,
    boatName: offer.name,
    location: offer.location,
    route: `${offer.location} Route`,
    departure: "Flexible dates",
    returnDate: "Flexible dates",
    rating: offer.rating,
    reviews: 980,
    discount: "10% OFF",
    heroImage: offer.image.replace("w=900", "w=1600"),
    availableCabins: 4,
    cabins: defaultCabins,
  };
}

export function getTripDetail(slug: string): TripDetail | undefined {
  if (tripDetails[slug]) {
    return tripDetails[slug];
  }

  const pkg = popularPackages.find((item) => item.slug === slug);
  if (pkg) return buildTripFromPackage(pkg);

  const offer =
    specialBoatOffers.find((item) => item.slug === slug) ??
    popularBoats.find((item) => item.slug === slug);
  if (offer) return buildTripFromOffer(offer);

  return undefined;
}
