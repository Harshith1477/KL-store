export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  featured?: boolean;
  rating?: number;
}

export const CATEGORIES = [
  { id: "all", label: "All Categories", icon: "🏪" },
  { id: "Electronics", label: "Electronics", icon: "📱" },
  { id: "Home Appliances", label: "Home Appliances", icon: "🏠" },
  { id: "Fashion", label: "Fashion & Clothing", icon: "👗" },
  { id: "Shoes", label: "Shoes & Footwear", icon: "👟" },
  { id: "Daily Needs", label: "Daily Needs", icon: "🛒" },
  { id: "Beauty", label: "Beauty & Personal Care", icon: "💄" },
  { id: "Sports", label: "Sports & Fitness", icon: "⚽" },
  { id: "Kitchen", label: "Kitchen & Dining", icon: "🍳" },
  { id: "Handcraft", label: "Handcraft & Art", icon: "🎨" },
  { id: "Books", label: "Books & Stationery", icon: "📚" },
  { id: "Toys", label: "Toys & Games", icon: "🎮" },
  { id: "Garden", label: "Garden & Outdoors", icon: "🌿" },
  { id: "Furniture", label: "Furniture & Decor", icon: "🛋️" },
  { id: "Automotive", label: "Automotive", icon: "🚗" },
  { id: "Health", label: "Health & Wellness", icon: "💊" },
  { id: "Pets", label: "Pets & Supplies", icon: "🐾" },
  { id: "Grocery", label: "Grocery & Food", icon: "🥗" },
  { id: "Jewellery", label: "Jewellery & Watches", icon: "💍" },
  { id: "Baby", label: "Baby & Kids", icon: "🍼" },
];

const _rawProducts: Product[] = [
  // ─── Electronics ─────────────────────────────────────────────────────────────
  {
    id: "e1", name: "Samsung Galaxy S24 Ultra", price: 1299, category: "Electronics", rating: 5, featured: true,
    description: "200MP camera, Snapdragon 8 Gen 3, 5000mAh battery, built-in S Pen.",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=700&h=700&fit=crop&auto=format&q=90" // Real Samsung phone
  },

  {
    id: "e2", name: "Apple iPhone 15 Pro", price: 1199, category: "Electronics", rating: 5, featured: true,
    description: "Titanium design, A17 Pro chip, 48MP camera system, USB-C connector.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20a5bf616f?w=700&h=700&fit=crop&auto=format&q=90" // Real iPhone 15 Pro
  },

  {
    id: "e3", name: "Sony WH-1000XM5 Headphones", price: 349, category: "Electronics", rating: 5,
    description: "Industry-leading noise cancellation, 30-hour battery, Speak-to-Chat.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=700&h=700&fit=crop&auto=format&q=90" // Real Sony headphones
  },

  {
    id: "e4", name: "Apple MacBook Air M3", price: 1099, category: "Electronics", rating: 5,
    description: "13.6-inch Liquid Retina, M3 chip, 18-hour battery, fanless design.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&h=700&fit=crop&auto=format&q=90" // Real Macbook
  },

  {
    id: "e5", name: "iPad Pro 12.9-inch", price: 1099, category: "Electronics", rating: 4,
    description: "M2 chip, Liquid Retina XDR display, Thunderbolt 4, ProRes video.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "e6", name: "DJI Mini 4 Pro Drone", price: 759, category: "Electronics", rating: 5,
    description: "4K HDR video, omnidirectional obstacle sensing, 34-min flight time.",
    image: "https://images.unsplash.com/photo-1506947411487-a56738267384?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "e7", name: "Sony Alpha A7 IV Camera", price: 2499, category: "Electronics", rating: 5,
    description: "33MP full-frame sensor, 4K 60fps, real-time eye AF, 10fps burst.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "e8", name: "Samsung 65\" QLED 4K TV", price: 1299, category: "Electronics", rating: 4,
    description: "Neo QLED, Quantum HDR 2000, 144Hz panel, Gaming Hub.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "e9", name: "Apple AirPods Pro 2", price: 249, category: "Electronics", rating: 5,
    description: "Active noise cancellation, Transparency mode, Adaptive Audio, MagSafe.",
    image: "https://images.unsplash.com/photo-1606220588913-b3eea41b6c77?w=700&h=700&fit=crop&auto=format&q=90" // Real airpods pro
  },

  {
    id: "e10", name: "PlayStation 5 Console", price: 499, category: "Electronics", rating: 5,
    description: "Ultra-high-speed SSD, 4K 120fps, ray tracing, DualSense controller.",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=700&h=700&fit=crop&auto=format&q=90" // Real ps5
  },

  {
    id: "e11", name: "Kindle Paperwhite", price: 139, category: "Electronics", rating: 4,
    description: "6.8-inch display, adjustable warm light, waterproof, 10-week battery.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "e12", name: "GoPro Hero 12 Black", price: 399, category: "Electronics", rating: 4,
    description: "5.3K video, HyperSmooth 6.0, waterproof to 10m, 27MP photos.",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Home Appliances ──────────────────────────────────────────────────────────
  {
    id: "ha1", name: "Dyson V15 Detect Vacuum", price: 749, category: "Home Appliances", rating: 5,
    description: "Laser detects invisible dust, HEPA filtration, 60-min battery.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "ha2", name: "LG Front Load Washing Machine", price: 899, category: "Home Appliances", rating: 4,
    description: "9kg capacity, AI Direct Drive, Steam wash, TurboWash 360.",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "ha3", name: "Instant Pot Duo 7-in-1", price: 99, category: "Home Appliances", rating: 5,
    description: "Pressure cooker, slow cooker, steamer, sauté, yogurt maker and more.",
    image: "https://images.unsplash.com/photo-1584281729090-e79e604f8574?w=700&h=700&fit=crop&auto=format&q=90" // Real multicooker
  },

  {
    id: "ha4", name: "Dyson HP09 Air Purifier", price: 649, category: "Home Appliances", rating: 5,
    description: "HEPA + activated carbon, captures 99.95% of pollutants, 360° filtration.",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=700&h=700&fit=crop&auto=format&q=90" // Air purifier
  },

  {
    id: "ha5", name: "KitchenAid Stand Mixer", price: 449, category: "Home Appliances", rating: 5,
    description: "5-quart bowl, 10-speed settings, 59 touchpoints, tilt-head design.",
    image: "https://images.unsplash.com/photo-1594244583196-03fcb5be2d32?w=700&h=700&fit=crop&auto=format&q=90" // Kitchenaid mixer exactly
  },

  {
    id: "ha6", name: "Nespresso Vertuo Next", price: 179, category: "Home Appliances", rating: 4,
    description: "Barcode-reading Centrifusion technology, 5 cup sizes, 15-bar pump.",
    image: "https://images.unsplash.com/photo-1502473465492-4fdbcfda343b?w=700&h=700&fit=crop&auto=format&q=90" // Real nespresso machine
  },

  {
    id: "ha7", name: "Samsung French Door Refrigerator", price: 1799, category: "Home Appliances", rating: 4,
    description: "27 cu ft, Family Hub display, Flex Zone drawer, SpaceMax tech.",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "ha8", name: "Ninja AF101 Air Fryer", price: 99, category: "Home Appliances", rating: 5,
    description: "4-quart basket, 4 cooking programs, up to 75% less fat.",
    image: "https://images.unsplash.com/photo-1585184394271-4c0a47dc59c9?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Fashion ──────────────────────────────────────────────────────────────────
  {
    id: "f1", name: "Classic Linen Blazer", price: 129, category: "Fashion", rating: 4,
    description: "Premium linen, relaxed fit, perfect for smart-casual occasions.",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&h=700&fit=crop&auto=format&q=90" // Real blazer
  },

  {
    id: "f2", name: "Slim Fit Chino Pants", price: 69, category: "Fashion", rating: 4,
    description: "Stretch cotton blend, slim tapered cut, wrinkle-resistant fabric.",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "f3", name: "Floral Wrap Dress", price: 79, category: "Fashion", rating: 5,
    description: "Lightweight crepe fabric, adjustable wrap tie, midi length.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "f4", name: "Merino Wool Sweater", price: 149, category: "Fashion", rating: 5,
    description: "100% fine merino wool, ultra-soft, temperature-regulating.",
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "f5", name: "Leather Weekend Bag", price: 199, category: "Fashion", rating: 5,
    description: "Full-grain leather, 40L capacity, detachable shoulder strap.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "f6", name: "Silk Scarf Collection", price: 59, category: "Fashion", rating: 4,
    description: "100% pure silk, hand-rolled edges, vibrant printed patterns.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "f7", name: "Denim Jacket Vintage", price: 99, category: "Fashion", rating: 4,
    description: "Heavy-wash denim, distressed details, relaxed oversized silhouette.",
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "f8", name: "Trench Coat Classic", price: 249, category: "Fashion", rating: 5,
    description: "Water-resistant cotton gabardine, belted waist, removable liner.",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Shoes ────────────────────────────────────────────────────────────────────
  {
    id: "s1", name: "Nike Air Max 270", price: 150, category: "Shoes", rating: 5, featured: true,
    description: "Iconic Air Max cushioning with breathable mesh upper.",
    image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=700&h=700&fit=crop&auto=format&q=90" // Real nike sneakers
  },

  {
    id: "s2", name: "Adidas Ultraboost 23", price: 180, category: "Shoes", rating: 5, featured: true,
    description: "Responsive Boost midsole and Primeknit upper for all-day comfort.",
    image: "https://images.unsplash.com/photo-1588665792271-e23a595156bc?w=700&h=700&fit=crop&auto=format&q=90" // Real Adidas
  },

  {
    id: "s3", name: "Jordan 1 Retro High OG", price: 170, category: "Shoes", rating: 5,
    description: "Legendary basketball silhouette, full-grain leather and Air-Sole unit.",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=700&h=700&fit=crop&auto=format&q=90" // Real jordans
  },

  {
    id: "s4", name: "Hoka Clifton 9", price: 145, category: "Shoes", rating: 4,
    description: "Legendary daily runner, full-compression EVA foam, Meta-Rocker.",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "s5", name: "Common Projects Achilles Low", price: 495, category: "Shoes", rating: 5,
    description: "Minimalist Italian-made leather sneaker with gold serial number.",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "s6", name: "Timberland 6-Inch Premium Boot", price: 198, category: "Shoes", rating: 4,
    description: "Waterproof leather, rustproof hardware, lug outsole.",
    image: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "s7", name: "Converse Chuck Taylor 70", price: 85, category: "Shoes", rating: 4,
    description: "Heritage canvas upper with vintage details and ortholite insole.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "s8", name: "New Balance 990v5", price: 185, category: "Shoes", rating: 5,
    description: "Made in USA with ENCAP midsole and pigskin suede.",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Daily Needs ──────────────────────────────────────────────────────────────
  {
    id: "dn1", name: "Organic Cotton Towel Set", price: 49, category: "Daily Needs", rating: 5,
    description: "600 GSM Egyptian cotton, quick-dry, OEKO-TEX certified set of 6.",
    image: "https://images.unsplash.com/photo-1616627547584-bf28cee26dd8?w=700&h=700&fit=crop&auto=format&q=90" // Real towels
  },

  {
    id: "dn2", name: "Bamboo Toothbrush Set", price: 12, category: "Daily Needs", rating: 4,
    description: "100% biodegradable bamboo handle, BPA-free bristles, pack of 4.",
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "dn3", name: "Stainless Steel Water Bottle", price: 35, category: "Daily Needs", rating: 5,
    description: "1L insulated bottle — cold 24hr / hot 12hr, leak-proof lid.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "dn4", name: "Glass Meal Prep Containers", price: 45, category: "Daily Needs", rating: 4,
    description: "10-piece borosilicate glass set, airtight lids, oven-safe to 450°F.",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "dn5", name: "Reusable Shopping Bags Set", price: 18, category: "Daily Needs", rating: 5,
    description: "Set of 5 heavy-duty tote bags, 20kg capacity each, foldable.",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "dn6", name: "Umbrella Windproof", price: 29, category: "Daily Needs", rating: 4,
    description: "Double-canopy windproof design, auto open/close, UV protection.",
    image: "https://images.unsplash.com/photo-1508028339507-ff30e5b2d025?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "dn7", name: "Alarm Clock Digital LED", price: 25, category: "Daily Needs", rating: 4,
    description: "Large LED display, USB charging port, adjustable brightness, snooze.",
    image: "https://images.unsplash.com/photo-1546961343-a63e8df34fe5?w=700&h=700&fit=crop&auto=format&q=90" // Real clock face
  },

  {
    id: "dn8", name: "Air Freshener Diffuser Set", price: 32, category: "Daily Needs", rating: 4,
    description: "Ultrasonic diffuser + 6 essential oils, 7 LED colours, 400ml tank.",
    image: "https://images.unsplash.com/photo-1608620857321-df62eb02061f?w=700&h=700&fit=crop&auto=format&q=90" // Real diffuser
  },

  // ─── Beauty ───────────────────────────────────────────────────────────────────
  {
    id: "b1", name: "Vitamin C Serum 20%", price: 49, category: "Beauty", rating: 5,
    description: "L-Ascorbic Acid 20%, hyaluronic acid, ferulic acid, brightening formula.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "b2", name: "Retinol Night Cream", price: 65, category: "Beauty", rating: 5,
    description: "0.1% encapsulated retinol, peptides, ceramides, anti-aging.",
    image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=700&h=700&fit=crop&auto=format&q=90" // Skincare jar
  },

  {
    id: "b3", name: "SPF 50 Sunscreen Fluid", price: 34, category: "Beauty", rating: 4,
    description: "Lightweight, non-greasy, PA++++, broad spectrum UVA/UVB protection.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=700&h=700&fit=crop&auto=format&q=90" // Skincare bottle
  },

  {
    id: "b4", name: "Argan Oil Hair Serum", price: 28, category: "Beauty", rating: 5,
    description: "Pure Moroccan argan oil, frizz control, heat protection to 230°C.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "b5", name: "Hyaluronic Acid Moisturizer", price: 42, category: "Beauty", rating: 5,
    description: "5 types of hyaluronic acid, 72-hour hydration, visible plumping effect.",
    image: "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "b6", name: "Rose Quartz Facial Roller", price: 25, category: "Beauty", rating: 4,
    description: "Genuine rose quartz, dual-ended, reduces puffiness, improves glow.",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "b7", name: "Niacinamide 10% Toner", price: 19, category: "Beauty", rating: 4,
    description: "Zinc 1%, minimizes pores, controls sebum, evens skin tone.",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "b8", name: "Lip Care Balm Set", price: 22, category: "Beauty", rating: 4,
    description: "SPF 30, vitamin E, shea butter, 5 shades, moisturizes and protects.",
    image: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Sports ───────────────────────────────────────────────────────────────────
  {
    id: "sp1", name: "Yoga Mat Premium 6mm", price: 79, category: "Sports", rating: 5,
    description: "Non-slip NBR foam, alignment guides, carrying strap, 183×61cm.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "sp2", name: "Adjustable Dumbbell Set", price: 299, category: "Sports", rating: 5,
    description: "5–52.5 lbs in one set, dial selector, space-saving, commercial grade.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "sp3", name: "Resistance Bands Set", price: 35, category: "Sports", rating: 4,
    description: "5 resistance levels 10–50 lbs, latex loops, includes carry bag.",
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "sp4", name: "Garmin Forerunner 945 GPS Watch", price: 599, category: "Sports", rating: 5,
    description: "GPS, heart rate, VO2 Max, recovery advisor, music storage.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&h=700&fit=crop&auto=format&q=90" // Sports watch
  },

  {
    id: "sp5", name: "Gymshark Vital Seamless Set", price: 119, category: "Sports", rating: 5,
    description: "Leggings + sports bra, 4-way stretch, moisture-wicking fabric.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "sp6", name: "Foam Roller Deep Tissue", price: 39, category: "Sports", rating: 4,
    description: "High-density EVA foam, trigger point grid, 33cm length.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "sp7", name: "Cycling Helmet MIPS", price: 129, category: "Sports", rating: 5,
    description: "MIPS safety system, 25 vents, lightweight EPS, unisex sizing.",
    image: "https://images.unsplash.com/photo-1557473049-3b0cbfb26b40?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "sp8", name: "Tennis Racket Babolat Pure Drive", price: 229, category: "Sports", rating: 5,
    description: "300g, FSI Power technology, graphite frame, string pattern 16×19.",
    image: "https://images.unsplash.com/photo-1617870952058-202d09c6cdb9?w=700&h=700&fit=crop&auto=format&q=90" // Real tennis racket close up
  },

  // ─── Kitchen ──────────────────────────────────────────────────────────────────
  {
    id: "k1", name: "Zwilling Chef's Knife 8-inch", price: 149, category: "Kitchen", rating: 5,
    description: "German steel, ice-hardened blade, ergonomic handle, precision forged.",
    image: "https://images.unsplash.com/photo-1589531195663-8ef4a428c067?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "k2", name: "Le Creuset Dutch Oven 5.5Qt", price: 449, category: "Kitchen", rating: 5,
    description: "Enameled cast iron, even heat distribution, oven-safe to 500°F.",
    image: "https://images.unsplash.com/photo-1549646875-1e359a35e729?w=700&h=700&fit=crop&auto=format&q=90" // Real dutch oven
  },

  {
    id: "k3", name: "Bamboo Cutting Board Set", price: 45, category: "Kitchen", rating: 4,
    description: "3-piece set, juice groove, handles, antibacterial, dishwasher-safe.",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "k4", name: "Vitamix Professional Blender", price: 449, category: "Kitchen", rating: 5,
    description: "2.2 HP motor, 64oz container, 10 speeds, self-cleaning cycle.",
    image: "https://images.unsplash.com/photo-1582227181165-f9be8e9d35c4?w=700&h=700&fit=crop&auto=format&q=90" // Real blender
  },

  {
    id: "k5", name: "Cast Iron Skillet 12-inch", price: 59, category: "Kitchen", rating: 5,
    description: "Pre-seasoned Lodge cast iron, oven-safe, lasts a lifetime.",
    image: "https://images.unsplash.com/photo-1583095116790-2ff5861bf004?w=700&h=700&fit=crop&auto=format&q=90" // Real cast iron skillet
  },

  {
    id: "k6", name: "Ceramic Dinnerware Set 16pc", price: 129, category: "Kitchen", rating: 4,
    description: "4 place settings, microwave/dishwasher-safe, minimalist white.",
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "k7", name: "Herb Garden Starter Kit", price: 35, category: "Kitchen", rating: 4,
    description: "Basil, mint, cilantro seeds, organic soil pods, pots included.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "k8", name: "Glass Mason Jar Storage Set", price: 39, category: "Kitchen", rating: 5,
    description: "10-piece wide-mouth mason jars, airtight lids, dishwasher-safe.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Handcraft ────────────────────────────────────────────────────────────────
  {
    id: "hc1", name: "Macramé Wall Hanging", price: 75, category: "Handcraft", rating: 5,
    description: "Hand-knotted cotton rope, boho aesthetic, 45×90cm, natural color.",
    image: "https://images.unsplash.com/photo-1598550476439-6a9ca36f6c9e?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "hc2", name: "Hand-Thrown Ceramic Mug Set", price: 89, category: "Handcraft", rating: 5,
    description: "Set of 4 wheel-thrown stoneware mugs, food-safe glaze, unique patterns.",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=700&h=700&fit=crop&auto=format&q=90" // Real ceramic mugs
  },

  {
    id: "hc3", name: "Artisan Soy Candle Set", price: 65, category: "Handcraft", rating: 5,
    description: "3 candles, natural cotton wick, 45hr burn each – lavender, sandalwood, vanilla.",
    image: "https://images.unsplash.com/photo-1602685956037-336c1e330d21?w=700&h=700&fit=crop&auto=format&q=90" // Real candle
  },

  {
    id: "hc4", name: "Handmade Leather Journal", price: 49, category: "Handcraft", rating: 5,
    description: "Genuine leather cover, 200 pages acid-free paper, stitched binding.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "hc5", name: "Terracotta Planter Set", price: 42, category: "Handcraft", rating: 4,
    description: "Hand-painted terracotta, 3 sizes, drainage holes, saucers included.",
    image: "https://images.unsplash.com/photo-1463154545680-d59320fd685d?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "hc6", name: "Acacia Wood Cheese Board Set", price: 69, category: "Handcraft", rating: 5,
    description: "3-piece acacia wood serving boards, hand-finished with mineral oil.",
    image: "https://images.unsplash.com/photo-1600348759986-8e5e524e9edc?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "hc7", name: "Hand-Woven Rattan Basket", price: 55, category: "Handcraft", rating: 4,
    description: "Natural rattan, storage basket, 30cm diameter, fair-trade made.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "hc8", name: "Block Print Linen Tote Bag", price: 38, category: "Handcraft", rating: 4,
    description: "Hand block-printed by artisans, natural linen, 45×50cm with inner pocket.",
    image: "https://images.unsplash.com/photo-1591294397665-de4c9cd07aa3?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Books & Stationery ───────────────────────────────────────────────────────
  {
    id: "bk1", name: "Leuchtturm1917 Bullet Journal", price: 29, category: "Books", rating: 5,
    description: "A5 dotted, 240 pages, numbered pages, 2 bookmarks, sewn binding.",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "bk2", name: "Lamy Safari Fountain Pen", price: 35, category: "Books", rating: 5,
    description: "ABS plastic body, Z28 converter included, multiple nib sizes available.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "bk3", name: "Faber-Castell 72 Colour Pencil Set", price: 49, category: "Books", rating: 5,
    description: "72 colored pencils, water-soluble, artists' grade, premium tin case.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "bk4", name: "Watercolour Paint Set 48 Colours", price: 45, category: "Books", rating: 4,
    description: "48 vibrant watercolour pans, travel case, 3 brushes included.",
    image: "https://images.unsplash.com/photo-1490299516897-0aa34a3a9bc5?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Toys & Games ─────────────────────────────────────────────────────────────
  {
    id: "tg1", name: "LEGO Technic Bugatti Chiron", price: 349, category: "Toys", rating: 5,
    description: "3599 pieces, authentic functions, V16 piston engine, rubber tires.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "tg2", name: "Nintendo Switch OLED", price: 349, category: "Toys", rating: 5,
    description: "7-inch OLED screen, wide adjustable stand, 64GB storage, LAN port.",
    image: "https://images.unsplash.com/photo-1617260533036-e82df4143a57?w=700&h=700&fit=crop&auto=format&q=90" // Real nintendo switch
  },

  {
    id: "tg3", name: "Ravensburger Puzzle 3000 Pieces", price: 45, category: "Toys", rating: 4,
    description: "3000-piece Van Gogh panorama, premium quality die-cut pieces.",
    image: "https://images.unsplash.com/photo-1585862705497-bca9cb0949d6?w=700&h=700&fit=crop&auto=format&q=90" // Real puzzle peice
  },

  {
    id: "tg4", name: "Catan Board Game", price: 55, category: "Toys", rating: 5,
    description: "Classic strategy game, 3–4 players, expansion-compatible, ages 10+.",
    image: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Jewellery & Watches ──────────────────────────────────────────────────────
  {
    id: "jw1", name: "Classic Chronograph Watch", price: 299, category: "Jewellery", rating: 5,
    description: "45mm case, sapphire crystal, 200m water resistant, automatic movement.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "jw2", name: "Gold Plated Tennis Bracelet", price: 89, category: "Jewellery", rating: 4,
    description: "18K gold plate, cubic zirconia, 7.5-inch adjustable, hypoallergenic.",
    image: "https://images.unsplash.com/photo-1573408301185-9519f94f4d04?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "jw3", name: "Freshwater Pearl Earrings", price: 65, category: "Jewellery", rating: 5,
    description: "Freshwater cultured pearls 7–8mm, sterling silver posts, gift box.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "jw4", name: "Minimalist Gold Ring Set", price: 49, category: "Jewellery", rating: 5,
    description: "Set of 5 stackable rings, 14K gold-filled, sizes 5–9.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "jw5", name: "Sterling Silver Chain Necklace", price: 79, category: "Jewellery", rating: 4,
    description: "Sterling silver 925, 18-inch cable chain, lobster clasp, 2.5mm width.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "jw6", name: "Apple Watch Series 9", price: 399, category: "Jewellery", rating: 5,
    description: "Blood oxygen, ECG, always-on display, 18-hr battery, GPS.",
    image: "https://images.unsplash.com/photo-1434493789847-2902a52dda56?w=700&h=700&fit=crop&auto=format&q=90" // Real apple watch
  },

  // ─── Garden & Outdoors ────────────────────────────────────────────────────────
  {
    id: "g1", name: "Succulent Garden Set 12pc", price: 49, category: "Garden", rating: 5,
    description: "12 assorted succulents in ceramic pots, care guide included.",
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "g2", name: "Solar Pathway Lights 10pc", price: 35, category: "Garden", rating: 4,
    description: "Solar powered, 8-hour runtime, IP65 waterproof, warm white LED.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "g3", name: "Garden Tool Set 6-Piece", price: 69, category: "Garden", rating: 4,
    description: "Shovel, rake, cultivator, trowel – ergonomic handles, rust-resistant steel.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Furniture & Decor ────────────────────────────────────────────────────────
  {
    id: "fd1", name: "Artificial Monstera Plant 120cm", price: 89, category: "Furniture", rating: 5,
    description: "Lifelike 120cm monstera, UV-resistant leaves, weighted pot, no watering.",
    image: "https://images.unsplash.com/photo-1545241047-6083a36db158?w=700&h=700&fit=crop&auto=format&q=90" // Real plant
  },

  {
    id: "fd2", name: "Hexagonal Wall Mirror Set", price: 79, category: "Furniture", rating: 4,
    description: "Set of 3 hexagonal mirrors, gold metal frame, adhesive mounting.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "fd3", name: "LED Arc Floor Lamp", price: 129, category: "Furniture", rating: 5,
    description: "Arc floor lamp, 3000–6500K tunable white, touch dimmer, USB charging.",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?w=700&h=700&fit=crop&auto=format&q=90" // Real lamp
  },

  // ─── Health & Wellness ────────────────────────────────────────────────────────
  {
    id: "h1", name: "Theragun Prime Massager", price: 299, category: "Health", rating: 5,
    description: "16mm amplitude, 5 speeds, 3 attachments, quiet force technology.",
    image: "https://images.unsplash.com/photo-1612965607446-25e3e1928a58?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "h2", name: "Omega-3 Fish Oil 1000mg 120caps", price: 28, category: "Health", rating: 4,
    description: "120 softgels, EPA/DHA 300mg combined, mercury-tested, lemon flavored.",
    image: "https://images.unsplash.com/photo-1550572017-edb7cb30feab?w=700&h=700&fit=crop&auto=format&q=90" // Real bottle
  },

  {
    id: "h3", name: "Digital Blood Pressure Monitor", price: 55, category: "Health", rating: 5,
    description: "Clinically validated, irregular heartbeat detection, 2-user memory.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&h=700&fit=crop&auto=format&q=90" // Real health device
  },

  // ─── Pets ─────────────────────────────────────────────────────────────────────
  {
    id: "p1", name: "Furbo Dog Camera", price: 169, category: "Pets", rating: 5,
    description: "1080p HD, 2-way audio, treat toss, dog barking alerts to your phone.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=700&h=700&fit=crop&auto=format&q=90" // Real dog camera/toy
  },

  {
    id: "p2", name: "Catit Flower Fountain 3L", price: 39, category: "Pets", rating: 5,
    description: "Triple-action filter, encourages hydration, quiet pump, 3L capacity.",
    image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "p3", name: "Dog Harness No-Pull Vest", price: 45, category: "Pets", rating: 4,
    description: "Front clip no-pull design, reflective strips, padded chest plate.",
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Baby & Kids ──────────────────────────────────────────────────────────────
  {
    id: "bb1", name: "Ergobaby 360 Baby Carrier", price: 179, category: "Baby", rating: 5,
    description: "3 carry positions, newborn-ready, lumbar support, machine washable.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "bb2", name: "Wooden Alphabet Letter Puzzle", price: 29, category: "Baby", rating: 5,
    description: "26 letters, 4-layer pine wood, non-toxic paint, ages 2+.",
    image: "https://images.unsplash.com/photo-1596461404969-9ce20c718f98?w=700&h=700&fit=crop&auto=format&q=90" // Real puzzle
  },

  {
    id: "bb3", name: "Kids Washable Watercolour Set", price: 22, category: "Baby", rating: 4,
    description: "24 vibrant washable colours, professional quality brushes included.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Grocery & Food ───────────────────────────────────────────────────────────
  {
    id: "gr1", name: "Cold Brew Coffee Kit", price: 45, category: "Grocery", rating: 5,
    description: "1-gallon glass jar, stainless mesh filter, brews 1.2L concentrate.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "gr2", name: "Raw Organic Wildflower Honey 1kg", price: 25, category: "Grocery", rating: 5,
    description: "Raw unfiltered wildflower honey, cold-extracted, no additives.",
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=700&h=700&fit=crop&auto=format&q=90"
  },

  {
    id: "gr3", name: "Artisan Bronze-Cut Italian Pasta", price: 35, category: "Grocery", rating: 5,
    description: "6 shapes of bronze-die-cut pasta from Abruzzo, Italy, 500g each.",
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=700&h=700&fit=crop&auto=format&q=90"
  },

  // ─── Automotive ───────────────────────────────────────────────────────────────
  {
    id: "au1", name: "Dash Cam 4K Ultra HD", price: 149, category: "Automotive", rating: 5,
    description: "4K front + 1080p rear, night vision, GPS, parking mode, WiFi.",
    image: "https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?w=700&h=700&fit=crop&auto=format&q=90" // Real Car interior cam
  },

  {
    id: "au2", name: "Car Leather Seat Covers Set", price: 89, category: "Automotive", rating: 4,
    description: "PU leather, universal fit, airbag compatible, 5-seat full set.",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=700&h=700&fit=crop&auto=format&q=90" // Car seats
  },

  {
    id: "au3", name: "Jump Starter 2000A Peak", price: 89, category: "Automotive", rating: 5,
    description: "2000A peak, 12V lithium, USB-C charging, LED flashlight, carry case.",
    image: "https://images.unsplash.com/photo-1621252179027-94459d278660?w=700&h=700&fit=crop&auto=format&q=90" // Real engine bay / starter pack context
  },
];

// Convert all prices from USD to INR (1 USD ≈ ₹83)
export const products: Product[] = _rawProducts.map(p => ({
  ...p,
  price: Math.round(p.price * 83),
}));

