export const navItems = [
  {
    label: "RESORTS",
    href: "/resort",
    active: true,
    icon: (
      <path d="M6.5 18.5c3.8-6.1 6.9-10.4 11-13.1m-2 5.2c-2.5-1.8-5.8-2.3-9.2-1.4m5.1 2.7c-2.9.2-5.7 1.4-8 3.7m9.1-4.8c.7-2.9.1-5.5-1.9-7.8m2.9 7.6c2-1.5 4.4-2.3 7.1-2.3M5 21h14" />
    ),
  },
  {
    label: "BOATS",
    href: "/ships",
    icon: <path d="M12 3v12m0-12 6.5 9H12m0-9-6.5 9H12M4 17h16l-2 4H6z" />,
  },
  {
    label: "SHIPS",
    href: "/ships",
    icon: <path d="M4 14h16l-2.2 5H6.2zm4-4h8v4H8zm2-4h4v4h-4zm-4 8v-3m12 3v-3M7 21h10" />,
  },
  {
    label: "TRIPS",
    href: "/resort#trips",
    icon: <path d="M7 18.5 4 20V6.5L7 5m0 13.5V5m0 13.5 6-3m-6-10 6-3m0 13V2.5m0 13 4 2m-4-15 4 2m0 13V4.5" />,
  },
];

export const destinationOptions = [
  "Sreemangal",
  "Cox's Bazar",
  "Saint Martin",
  "Bandarban",
  "Sylhet",
  "Rangamati",
  "Kuakata",
  "Netrokona",
];

export const heroImageUrl =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=80";

export type ResortOffer = {
  id: string;
  slug: string;
  name: string;
  location: string;
  rating: number;
  price: number;
  discount: string;
  image: string;
};

export const specialOffers: ResortOffer[] = [
   {
    id: "banabash-eco",
    slug: "banabash-eco-village",
    name: "Banabash Eco Village",
    location: "Sundarban - West Dhangmari, Mongla",
    rating: 5.0,
    price: 4875,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sunset-bay",
    slug: "sunset-bay-resort",
    name: "Sunset Bay Resort",
    location: "Cox's Bazar",
    rating: 4.9,
    price: 7200,
    discount: "Hot",
    image:
      "https://images.unsplash.com/photo-1571008887538-b36bb687f378?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "tea-garden",
    slug: "tea-garden-resort",
    name: "Tea Garden Resort",
    location: "Sreemangal",
    rating: 4.7,
    price: 4200,
    discount: "Popular",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "island-bliss",
    slug: "island-bliss-resort",
    name: "Island Bliss Resort",
    location: "Saint Martin",
    rating: 4.8,
    price: 8900,
    discount: "Trending",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mountain-crown",
    slug: "mountain-crown-resort",
    name: "Mountain Crown Resort",
    location: "Bandarban",
    rating: 4.6,
    price: 5800,
    discount: "New",
    image:
      "https://images.unsplash.com/photo-1564501049422-2656f9c8f9f0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lake-side",
    slug: "lake-side-resort",
    name: "Lake Side Resort",
    location: "Rangamati",
    rating: 4.5,
    price: 4100,
    discount: "Best",
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "triton-eco",
    slug: "triton-eco-village",
    name: "Triton Eco Village",
    location: "Sreemangal",
    rating: 4.5,
    price: 4000,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "coral-paradise",
    slug: "coral-paradise-resort",
    name: "Coral Paradise Resort",
    location: "Cox's Bazar",
    rating: 4.8,
    price: 6500,
    discount: "15% OFF",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "hilltop-retreat",
    slug: "hilltop-retreat",
    name: "Hilltop Retreat",
    location: "Bandarban",
    rating: 4.6,
    price: 5200,
    discount: "12% OFF",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "river-view",
    slug: "river-view-resort",
    name: "River View Resort",
    location: "Sylhet",
    rating: 4.4,
    price: 3800,
    discount: "8% OFF",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sea-breeze",
    slug: "sea-breeze-villa",
    name: "Sea Breeze Villa",
    location: "Kuakata",
    rating: 4.7,
    price: 4500,
    discount: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1618773928122-c32242e63f39?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "green-valley",
    slug: "green-valley-lodge",
    name: "Green Valley Lodge",
    location: "Rangamati",
    rating: 4.3,
    price: 3500,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbcc29?auto=format&fit=crop&w=900&q=80",
  },
];

export const popularResorts: ResortOffer[] = [
  {
    id: "banabash-eco",
    slug: "banabash-eco-village",
    name: "Banabash Eco Village",
    location: "Sundarban - West Dhangmari, Mongla",
    rating: 5.0,
    price: 4875,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sunset-bay",
    slug: "sunset-bay-resort",
    name: "Sunset Bay Resort",
    location: "Cox's Bazar",
    rating: 4.9,
    price: 7200,
    discount: "Hot",
    image:
      "https://images.unsplash.com/photo-1571008887538-b36bb687f378?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "tea-garden",
    slug: "tea-garden-resort",
    name: "Tea Garden Resort",
    location: "Sreemangal",
    rating: 4.7,
    price: 4200,
    discount: "Popular",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "island-bliss",
    slug: "island-bliss-resort",
    name: "Island Bliss Resort",
    location: "Saint Martin",
    rating: 4.8,
    price: 8900,
    discount: "Trending",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mountain-crown",
    slug: "mountain-crown-resort",
    name: "Mountain Crown Resort",
    location: "Bandarban",
    rating: 4.6,
    price: 5800,
    discount: "New",
    image:
      "https://images.unsplash.com/photo-1564501049422-2656f9c8f9f0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lake-side",
    slug: "lake-side-resort",
    name: "Lake Side Resort",
    location: "Rangamati",
    rating: 4.5,
    price: 4100,
    discount: "Best",
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",
  },
   {
    id: "banabash-eco",
    slug: "banabash-eco-village",
    name: "Banabash Eco Village",
    location: "Sundarban - West Dhangmari, Mongla",
    rating: 5.0,
    price: 4875,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sunset-bay",
    slug: "sunset-bay-resort",
    name: "Sunset Bay Resort",
    location: "Cox's Bazar",
    rating: 4.9,
    price: 7200,
    discount: "Hot",
    image:
      "https://images.unsplash.com/photo-1571008887538-b36bb687f378?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "tea-garden",
    slug: "tea-garden-resort",
    name: "Tea Garden Resort",
    location: "Sreemangal",
    rating: 4.7,
    price: 4200,
    discount: "Popular",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "island-bliss",
    slug: "island-bliss-resort",
    name: "Island Bliss Resort",
    location: "Saint Martin",
    rating: 4.8,
    price: 8900,
    discount: "Trending",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mountain-crown",
    slug: "mountain-crown-resort",
    name: "Mountain Crown Resort",
    location: "Bandarban",
    rating: 4.6,
    price: 5800,
    discount: "New",
    image:
      "https://images.unsplash.com/photo-1564501049422-2656f9c8f9f0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lake-side",
    slug: "lake-side-resort",
    name: "Lake Side Resort",
    location: "Rangamati",
    rating: 4.5,
    price: 4100,
    discount: "Best",
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",
  },
];

export type Destination = {
  properties: number;
  id: string;
  name: string;
  image: string;
};

export const popularDestinations: Destination[] = [
  {
    id: "netrokona",
    name: "NETROKONA",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    properties: 0
  },
  {
    id: "tetulia",
    name: "TETULIA",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80",
    properties: 0
  },
  {
    id: "coxs-bazar",
    name: "COX'S BAZAR",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    properties: 0
  },
  {
    id: "sreemangal",
    name: "SREEMANGAL",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80",
    properties: 0
  },
  {
    id: "bandarban",
    name: "BANDARBAN",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    properties: 0
  },
  {
    id: "sylhet",
    name: "SYLHET",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80",
    properties: 0
  },
];

export type ResortRoom = {
  id: string;
  name: string;
  roomType: string;
  adults: string;
  extraAllowed: string;
  breakfastIncluded: boolean;
  originalPrice: number;
  price: number;
  discount: string;
  image: string;
};

export type ResortDetail = {
  slug: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  heroImages: string[];
  featureTags: string[];
  availableRooms: number;
  rooms: ResortRoom[];
};

const defaultRooms: ResortRoom[] = [
  {
    id: "nil-komul",
    name: "Nil Komul",
    roomType: "Special Couple Cottage",
    adults: "2 Adults",
    extraAllowed: "+1 extra allowed",
    breakfastIncluded: true,
    originalPrice: 7500,
    price: 4875,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "kokil-muni",
    name: "Kokil Muni",
    roomType: "Special Couple Cottage",
    adults: "2 Adults",
    extraAllowed: "+1 extra allowed",
    breakfastIncluded: true,
    originalPrice: 7500,
    price: 4875,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1611892440502-42a792e24d32?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "shapla",
    name: "Shapla",
    roomType: "Eco Cottage",
    adults: "2 Adults",
    extraAllowed: "+1 extra allowed",
    breakfastIncluded: true,
    originalPrice: 6500,
    price: 4200,
    discount: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=500&q=80",
  },
];

export const resortDetails: Record<string, ResortDetail> = {
  "banabash-eco-village": {
    slug: "banabash-eco-village",
    name: "Banabash Eco Village",
    location: "Sundarban - West Dhangmari, Mongla",
    rating: 5.0,
    reviews: 1240,
    heroImages: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80",
    ],
    featureTags: [
      "Forest & River View Resort",
      "AC Room",
      "Eco Cottage",
      "Restaurant",
    ],
    availableRooms: 12,
    rooms: defaultRooms,
  },
};

function buildResortFromOffer(offer: ResortOffer): ResortDetail {
  return {
    slug: offer.slug,
    name: offer.name,
    location: offer.location,
    rating: offer.rating,
    reviews: 860,
    heroImages: [offer.image.replace("w=900", "w=1600")],
    featureTags: ["AC Room", "Restaurant", "Free WiFi", "Parking"],
    availableRooms: 8,
    rooms: defaultRooms.map((room) => ({
      ...room,
      price: offer.price,
      originalPrice: Math.round(offer.price * 1.35),
    })),
  };
}

export function getResortDetail(slug: string): ResortDetail | undefined {
  if (resortDetails[slug]) {
    return resortDetails[slug];
  }

  const offer =
    [...specialOffers, ...popularResorts].find((item) => item.slug === slug);
  if (offer) return buildResortFromOffer(offer);

  return undefined;
}
