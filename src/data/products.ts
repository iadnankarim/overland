export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  inStock: boolean;
  isNew?: boolean;
  rating: number;
  vehicle?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Headlight Assembly Set",
    description: "OEM quality headlight assembly for Toyota Hilux 2018-2023",
    price: 245,
    originalPrice: 299,
    image: "/images/headlight.svg",
    category: "Lights",
    brand: "Toyota",
    inStock: true,
    isNew: true,
    rating: 4.8,
    vehicle: "Toyota Hilux",
  },
  {
    id: "2",
    name: "Air Filter - Performance",
    description: "High-flow air filter with washable cotton gauze",
    price: 89,
    image: "/images/filter.svg",
    category: "Filters",
    brand: "Nissan",
    inStock: true,
    rating: 4.6,
    vehicle: "Nissan Navara",
  },
  {
    id: "3",
    name: "Shock Absorber Kit",
    description: "Heavy duty shock absorbers for off-road use. Front pair.",
    price: 320,
    originalPrice: 380,
    image: "/images/shock.svg",
    category: "Suspension & Steering",
    brand: "Toyota",
    inStock: true,
    isNew: true,
    rating: 4.9,
    vehicle: "Toyota Land Cruiser",
  },
  {
    id: "4",
    name: "Brake Pad Set - Front",
    description: "Semi-metallic brake pads with low dust formula",
    price: 65,
    image: "/images/brake.svg",
    category: "Body & Bull Bars",
    brand: "Mitsubishi",
    inStock: true,
    rating: 4.5,
    vehicle: "Mitsubishi Pajero",
  },
  {
    id: "5",
    name: "Radiator - Complete",
    description: "Aluminium core radiator, direct fit replacement",
    price: 410,
    originalPrice: 480,
    image: "/images/radiator.svg",
    category: "Cooling & Radiators",
    brand: "Ford",
    inStock: false,
    rating: 4.7,
    vehicle: "Ford Ranger",
  },
  {
    id: "6",
    name: "Tail Light Assembly",
    description: "LED tail light assembly with smoked lens finish",
    price: 175,
    image: "/images/taillight.svg",
    category: "Lights",
    brand: "Isuzu",
    inStock: true,
    isNew: true,
    rating: 4.4,
    vehicle: "Isuzu D-Max",
  },
  {
    id: "7",
    name: "Oil Filter Pack (3)",
    description: "Genuine spec oil filter triple pack",
    price: 42,
    image: "/images/oilfilter.svg",
    category: "Filters",
    brand: "Toyota",
    inStock: true,
    rating: 4.3,
    vehicle: "Toyota Hilux",
  },
  {
    id: "8",
    name: "CV Joint Boot Kit",
    description: "Complete CV joint boot replacement kit with grease",
    price: 55,
    image: "/images/cvjoint.svg",
    category: "Diffs & Axles",
    brand: "Mazda",
    inStock: true,
    rating: 4.2,
    vehicle: "Mazda BT-50",
  },
  {
    id: "9",
    name: "Alternator 12V 120A",
    description: "High output alternator for dual battery systems",
    price: 350,
    originalPrice: 420,
    image: "/images/alternator.svg",
    category: "Engine & Turbos",
    brand: "Toyota",
    inStock: true,
    rating: 4.6,
    vehicle: "Toyota Prado",
  },
  {
    id: "10",
    name: "Gearbox Mount",
    description: "Heavy duty polyurethane gearbox mount",
    price: 85,
    image: "/images/gearbox.svg",
    category: "Gearbox & Transfer",
    brand: "Nissan",
    inStock: true,
    rating: 4.1,
    vehicle: "Nissan Patrol",
  },
];

export const categories = [
  { name: "Lights", icon: "💡", count: 245, slug: "lights" },
  { name: "Mirrors & Visors", icon: "🪞", count: 89, slug: "mirrors-visors" },
  { name: "Engines & Turbos", icon: "⚙️", count: 312, slug: "engines-turbos" },
  { name: "Suspension & Steering", icon: "🔧", count: 178, slug: "suspension-steering" },
  { name: "Body & Bull Bars", icon: "🛡️", count: 156, slug: "body-bull-bars" },
  { name: "Cooling & Radiators", icon: "❄️", count: 134, slug: "cooling-radiators" },
  { name: "Gearbox & Transfer", icon: "⚡", count: 98, slug: "gearbox-transfer" },
  { name: "Diffs & Axles", icon: "🔩", count: 87, slug: "diffs-axles" },
  { name: "Wheels & Tyres", icon: "🛞", count: 203, slug: "wheels-tyres" },
  { name: "Interior & Electrical", icon: "💺", count: 167, slug: "interior-electrical" },
];

export const brands = [
  "TOYOTA",
  "NISSAN",
  "MITSUBISHI",
  "ISUZU",
  "FORD",
  "MAZDA",
  "LAND ROVER",
  "JEEP",
];

export interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  items: { name: string; quantity: number; price: number; image: string }[];
  total: number;
  trackingNumber?: string;
}

export const orders: Order[] = [
  {
    id: "ORD-2024-001",
    date: "2024-12-01",
    status: "shipped",
    items: [
      { name: "Headlight assembly set", quantity: 1, price: 245, image: "/images/headlight.svg" },
      { name: "Air filter - Performance", quantity: 2, price: 89, image: "/images/filter.svg" },
    ],
    total: 423,
    trackingNumber: "TRK-98765432",
  },
  {
    id: "ORD-2024-002",
    date: "2024-11-28",
    status: "delivered",
    items: [
      { name: "Fog lights with brackets, pair", quantity: 1, price: 165, image: "/images/taillight.svg" },
    ],
    total: 165,
  },
  {
    id: "ORD-2024-003",
    date: "2024-11-15",
    status: "processing",
    items: [
      { name: "Suspension coil springs", quantity: 1, price: 280, image: "/images/shock.svg" },
    ],
    total: 280,
  },
];
