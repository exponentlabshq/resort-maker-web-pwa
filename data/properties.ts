import { IProperty } from "../types";

export const mockProperties: IProperty[] = [
  {
    id: "1",
    name: "Boracay Beach Villa",
    location: "Boracay, Philippines",
    price: 250000,
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    ],
    roi: 8.5,
    tokensAvailable: 1200,
    totalTokens: 5000,
    bedrooms: 4,
    bathrooms: 3,
    features: ["Private Infinity Pool", "Direct Beach Access", "Modern Amenities"],
    description:
      "Stunning luxury villa with panoramic ocean views located on the pristine beaches of Boracay. This modern property features 4 bedrooms, 3 bathrooms, private infinity pool, and direct beach access. Perfect for vacation rentals or personal retreat.",
  },
  {
    id: "2",
    name: "Tagaytay Retreat",
    location: "Tagaytay, Philippines",
    price: 180000,
    tokensAvailable: 2500,
    totalTokens: 4000,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    ],
    roi: 7.2,
    bedrooms: 5,
    bathrooms: 4,
    features: ["Mountain Views", "Hot Tub", "Game Room", "Garden"],
    description:
      "Luxurious mountain retreat with breathtaking views of Taal Lake. Features modern architecture, spacious interiors, and premium amenities perfect for weekend getaways.",
  },
  {
    id: "3",
    name: "Palawan Paradise",
    location: "Palawan, Philippines",
    price: 320000,
    tokensAvailable: 800,
    totalTokens: 6000,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
    ],
    roi: 9.5,
    bedrooms: 6,
    bathrooms: 5,
    features: ["Private Beach", "Spa", "Tennis Court", "Helipad"],
    description:
      "Ultra-luxury beachfront estate in pristine Palawan. This exclusive property offers unparalleled privacy, world-class amenities, and stunning natural beauty.",
  },
  {
    id: "4",
    name: "Siargao Surf House",
    location: "Siargao, Philippines",
    price: 150000,
    tokensAvailable: 3200,
    totalTokens: 3500,
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    ],
    roi: 6.8,
    bedrooms: 3,
    bathrooms: 2,
    features: ["Surf Break Access", "Outdoor Kitchen", "Yoga Deck"],
    description:
      "Charming surf house perfectly positioned near Cloud 9. Ideal for surf enthusiasts and vacation rental business with consistent bookings year-round.",
  },
  {
    id: "5",
    name: "Batangas Lake House",
    location: "Batangas, Philippines",
    price: 200000,
    tokensAvailable: 1800,
    totalTokens: 4500,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    ],
    roi: 7.5,
    bedrooms: 4,
    bathrooms: 3,
    features: ["Lake Access", "Boat Dock", "BBQ Area", "Fire Pit"],
    description:
      "Serene lakefront property offering tranquil living and excellent rental potential. Features private dock, expansive outdoor spaces, and modern interiors.",
  },
];
