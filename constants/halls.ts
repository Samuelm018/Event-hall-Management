export interface Hall {
  id: string;
  name: string;
  location: string;
  city: string;
  price: number;
  priceUnit: string;
  capacity: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  category: string;
  tags: string[];
  description: string;
  longDescription: string;
  amenities: string[];
  featured: boolean;
}

export const halls: Hall[] = [
  {
    id: "grand-celestia-ballroom",
    name: "Grand Celestia Ballroom",
    location: "MG Road, Bangalore",
    city: "Bangalore",
    price: 85000,
    priceUnit: "per day",
    capacity: 800,
    rating: 4.9,
    reviewCount: 142,
    image: "/images/marriage.png",
    gallery: ["/images/marriage.png", "/images/party.png", "/images/birthday.png"],
    category: "Wedding",
    tags: ["Wedding", "Reception", "Corporate"],
    description: "An opulent ballroom draped in crystal chandeliers and gilded archways.",
    longDescription:
      "The Grand Celestia Ballroom redefines luxury event hosting in Bangalore. With soaring 30-foot ceilings adorned with bespoke crystal chandeliers, French limestone flooring, and panoramic city views from floor-to-ceiling windows, every event here becomes a timeless memory. Our dedicated event architects work closely with you to craft the perfect ambiance.",
    amenities: [
      "Crystal Chandeliers",
      "Bridal Suite",
      "Valet Parking",
      "In-house Catering",
      "AV System",
      "Climate Control",
      "Floral Decor",
      "Photography Lounge",
    ],
    featured: true,
  },
  {
    id: "aurora-garden-pavilion",
    name: "Aurora Garden Pavilion",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    price: 65000,
    priceUnit: "per day",
    capacity: 500,
    rating: 4.8,
    reviewCount: 98,
    image: "/images/party.png",
    gallery: ["/images/party.png", "/images/marriage.png", "/images/birthday.png"],
    category: "Celebration",
    tags: ["Birthday", "Corporate", "Social"],
    description: "A breathtaking open-air pavilion bathed in golden evening light.",
    longDescription:
      "Set against a lush manicured garden, the Aurora Garden Pavilion offers a seamless blend of nature and sophistication. The retractable glass canopy ensures your event is shielded from the elements while bathing your guests in soft natural light. Perfect for intimate celebrations and grand soirées alike.",
    amenities: [
      "Open Garden",
      "Retractable Canopy",
      "Ambient Lighting",
      "Dance Floor",
      "Outdoor Bar",
      "Live Music Stage",
      "Green Lawn",
      "Parking",
    ],
    featured: true,
  },
  {
    id: "velvet-manor-estate",
    name: "Velvet Manor Estate",
    location: "Anna Salai, Chennai",
    city: "Chennai",
    price: 72000,
    priceUnit: "per day",
    capacity: 650,
    rating: 4.7,
    reviewCount: 115,
    image: "/images/birthday.png",
    gallery: ["/images/birthday.png", "/images/marriage.png", "/images/party.png"],
    category: "Birthday",
    tags: ["Birthday", "Anniversary", "Gala"],
    description: "Heritage-inspired grandeur meets modern luxury at this iconic estate.",
    longDescription:
      "The Velvet Manor Estate is Chennai's most distinguished private event space. Built in the colonial tradition with modern upgrades, the estate features hand-carved teak panels, heritage courtyards, and a recently renovated grand hall with state-of-the-art sound and lighting infrastructure.",
    amenities: [
      "Heritage Courtyard",
      "Grand Piano",
      "Teak Wood Flooring",
      "Premium Bar",
      "Dressing Rooms",
      "Sound System",
      "Custom Lighting",
      "Security",
    ],
    featured: true,
  },
  {
    id: "zenith-sky-lounge",
    name: "Zenith Sky Lounge",
    location: "Bandra Kurla, Mumbai",
    city: "Mumbai",
    price: 120000,
    priceUnit: "per day",
    capacity: 400,
    rating: 5.0,
    reviewCount: 67,
    image: "/images/marriage.png",
    gallery: ["/images/marriage.png", "/images/birthday.png", "/images/party.png"],
    category: "Wedding",
    tags: ["Wedding", "Rooftop", "Luxury"],
    description: "Mumbai's most exclusive rooftop venue with breathtaking skyline vistas.",
    longDescription:
      "Perched atop one of BKC's most prestigious towers, the Zenith Sky Lounge offers an unparalleled 360-degree view of the Mumbai skyline. This ultra-exclusive venue accommodates intimate luxury gatherings and features bespoke cocktail counters, a private elevator, and a dedicated concierge team.",
    amenities: [
      "Rooftop Access",
      "Skyline Views",
      "Private Elevator",
      "Concierge Team",
      "Infinity Edge",
      "Premium Bar",
      "Helipad",
      "VIP Lounge",
    ],
    featured: false,
  },
  {
    id: "sapphire-convention-center",
    name: "Sapphire Convention Center",
    location: "Sector 29, Gurgaon",
    city: "Gurgaon",
    price: 95000,
    priceUnit: "per day",
    capacity: 1200,
    rating: 4.6,
    reviewCount: 203,
    image: "/images/party.png",
    gallery: ["/images/party.png", "/images/birthday.png", "/images/marriage.png"],
    category: "Corporate",
    tags: ["Corporate", "Conference", "Exhibition"],
    description: "North India's premier convention center for large-scale corporate events.",
    longDescription:
      "The Sapphire Convention Center is designed for high-impact corporate events, product launches, and gala dinners. With a modular hall system that can be configured for 200 to 1200 guests, and enterprise-grade AV infrastructure, it is the preferred choice for Fortune 500 companies hosting events in the NCR.",
    amenities: [
      "Modular Hall",
      "4K Projection",
      "Broadband WiFi",
      "Breakout Rooms",
      "Business Center",
      "Catering Kitchen",
      "Exhibition Space",
      "Valet Parking",
    ],
    featured: false,
  },
  {
    id: "ember-terrace-lounge",
    name: "Ember Terrace Lounge",
    location: "Koregaon Park, Pune",
    city: "Pune",
    price: 55000,
    priceUnit: "per day",
    capacity: 350,
    rating: 4.8,
    reviewCount: 89,
    image: "/images/birthday.png",
    gallery: ["/images/birthday.png", "/images/party.png", "/images/marriage.png"],
    category: "Birthday",
    tags: ["Birthday", "Social", "Cocktail"],
    description: "A warm, intimate terrace venue glowing with ember-toned ambient light.",
    longDescription:
      "Ember Terrace Lounge in the heart of Koregaon Park is Pune's most-loved boutique event venue. The space is celebrated for its warm amber lighting, custom copper bar fixtures, and a garden terrace that transforms into a magical setting after dusk. Perfect for birthday galas, cocktail receptions, and intimate weddings.",
    amenities: [
      "Garden Terrace",
      "Copper Bar",
      "Ambient Lighting",
      "Lounge Seating",
      "Fire Pit",
      "Custom Decor",
      "DJ Booth",
      "Parking",
    ],
    featured: false,
  },
];

export const cities = ["All", "Bangalore", "Hyderabad", "Chennai", "Mumbai", "Gurgaon", "Pune"];
export const categories = ["All", "Wedding", "Birthday", "Corporate", "Celebration"];
export const capacityRanges = [
  { label: "All Sizes", min: 0, max: Infinity },
  { label: "Up to 400", min: 0, max: 400 },
  { label: "400–700", min: 400, max: 700 },
  { label: "700+", min: 700, max: Infinity },
];
