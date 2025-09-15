export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  brand: string;
  rating: number;
  reviewCount: number;
  isOnSale: boolean;
  isNew: boolean;
  category: string;
  subcategory: string;
  description: string;
  features: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  stockCount: number;
}

// Helper function to create URL-friendly slugs
const createSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
};

// Real Stitch & Stone product data with authentic photos and gallery images
export const products: Product[] = [
  // OUTERWEAR COLLECTION - 11 products
  {
    id: "1",
    slug: createSlug("Kara Quilted Jacket"),
    name: "Kara Quilted Jacket",
    price: 81.00,
    image: "/src/assets/products/kara-quilted-jacket.jpg",
    images: [
      "/src/assets/products/kara-quilted-jacket.jpg", 
      "/src/assets/products/kara-quilted-jacket-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.5,
    reviewCount: 24,
    isOnSale: false,
    isNew: true,
    category: "outerwear",
    subcategory: "jackets",
    description: "Luxurious quilted jacket perfect for transitional weather. Features a classic silhouette with modern details and elegant ivory finish.",
    features: [
      "Quilted design",
      "Lightweight fill",
      "Side pockets", 
      "Zip closure",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Black", "Navy"],
    inStock: true,
    stockCount: 15
  },
  {
    id: "2", 
    slug: createSlug("Nessa Jacket"),
    name: "Nessa Jacket",
    price: 88.00,
    image: "/src/assets/products/nessa-jacket.jpg",
    images: [
      "/src/assets/products/nessa-jacket.jpg",
      "/src/assets/products/nessa-jacket-2.jpg"
    ],
    brand: "In Loom",
    rating: 4.6,
    reviewCount: 18,
    isOnSale: false,
    isNew: true,
    category: "outerwear",
    subcategory: "jackets",
    description: "Sophisticated jacket with elegant design details. Perfect for both casual and dressy occasions with premium fabric blend.",
    features: [
      "Premium fabric blend",
      "Tailored fit",
      "Interior pockets",
      "Button closure",
      "Dry clean recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Beige", "Black"],
    inStock: true,
    stockCount: 12
  },
  {
    id: "3",
    slug: createSlug("Zoe Poncho Sweater"),
    name: "Zoe Poncho Sweater", 
    price: 59.00,
    image: "/src/assets/products/zoe-poncho-sweater.jpg",
    images: [
      "/src/assets/products/zoe-poncho-sweater.jpg",
      "/src/assets/products/zoe-poncho-sweater-2.jpg"
    ],
    brand: "Umgee",
    rating: 4.3,
    reviewCount: 31,
    isOnSale: false,
    isNew: false,
    category: "outerwear",
    subcategory: "ponchos",
    description: "Cozy poncho sweater with a relaxed, oversized fit. Perfect for layering through the seasons with fringe details.",
    features: [
      "Knit construction",
      "Poncho style", 
      "Oversized fit",
      "Fringe details",
      "Hand wash recommended"
    ],
    sizes: ["S/M", "M/L"],
    colors: ["Camel", "Charcoal", "Cream"],
    inStock: true,
    stockCount: 20
  },
  {
    id: "4",
    slug: createSlug("Izzy Trench Coat"),
    name: "Izzy Trench Coat",
    price: 103.00,
    image: "/src/assets/products/izzy-trench-coat.jpg", 
    images: [
      "/src/assets/products/izzy-trench-coat.jpg",
      "/src/assets/products/izzy-trench-coat-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.8,
    reviewCount: 45,
    isOnSale: false,
    isNew: false,
    category: "outerwear",
    subcategory: "coats",
    description: "Classic trench coat with timeless design. Water-resistant and perfect for rainy days with sophisticated styling.",
    features: [
      "Water-resistant fabric",
      "Double-breasted design",
      "Belt included",
      "Storm flaps", 
      "Dry clean only"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Khaki", "Navy", "Black"],
    inStock: true,
    stockCount: 8
  },
  {
    id: "5",
    slug: createSlug("Stars & Moon Denim Jacket"),
    name: "Stars & Moon Denim Jacket",
    price: 88.00,
    image: "/src/assets/products/stars-moon-denim-jacket.jpg",
    images: [
      "/src/assets/products/stars-moon-denim-jacket.jpg", 
      "/src/assets/products/stars-moon-denim-jacket-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.4,
    reviewCount: 67,
    isOnSale: false,
    isNew: false,
    category: "outerwear", 
    subcategory: "jackets",
    description: "Celestial-inspired denim jacket featuring stars and moon embroidery. A unique piece that adds whimsy to any outfit.",
    features: [
      "100% cotton denim",
      "Embroidered details",
      "Button front closure", 
      "Chest pockets",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blue Wash", "Black Wash"],
    inStock: true,
    stockCount: 35
  },
  {
    id: "6",
    slug: createSlug("Amelia Denim Jacket"),
    name: "Amelia Denim Jacket",
    price: 73.00,
    image: "/src/assets/products/amelia-denim-jacket.jpg",
    images: [
      "/src/assets/products/amelia-denim-jacket.jpg",
      "/src/assets/products/amelia-denim-jacket-2.jpg"
    ],
    brand: "Stitch & Stone", 
    rating: 4.7,
    reviewCount: 29,
    isOnSale: false,
    isNew: true,
    category: "outerwear",
    subcategory: "jackets",
    description: "Classic denim jacket with modern updates and clean lines. A versatile piece that pairs beautifully with everything.",
    features: [
      "Premium denim",
      "Tailored fit",
      "Button closure",
      "Multiple pockets",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Classic Blue", "Black", "White"],
    inStock: true,
    stockCount: 18
  },
  {
    id: "7",
    slug: createSlug("Sophia Jacket"),
    name: "Sophia Jacket",
    price: 103.00,
    image: "/src/assets/products/sophia-jacket.jpg",
    images: [
      "/src/assets/products/sophia-jacket.jpg",
      "/src/assets/products/sophia-jacket-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.5,
    reviewCount: 52,
    isOnSale: false,
    isNew: false,
    category: "outerwear",
    subcategory: "blazers",
    description: "Elegant blazer with sophisticated styling. Perfect for professional and social occasions with impeccable tailoring.",
    features: [
      "Tailored fit",
      "Notched lapels",
      "Single button closure",
      "Interior pockets", 
      "Dry clean recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Black", "Charcoal"],
    inStock: true,
    stockCount: 25
  },
  {
    id: "8",
    slug: createSlug("Poppy Quarter Zip"),
    name: "Poppy Quarter Zip",
    price: 81.00,
    image: "/src/assets/products/poppy-quarter-zip.jpg",
    images: [
      "/src/assets/products/poppy-quarter-zip.jpg",
      "/src/assets/products/poppy-quarter-zip-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.8,
    reviewCount: 38,
    isOnSale: false,
    isNew: false,
    category: "outerwear",
    subcategory: "sweaters",
    description: "Comfortable quarter zip sweater perfect for casual wear and layering with soft knit fabric and relaxed fit.",
    features: [
      "Soft knit fabric",
      "Quarter zip design",
      "Relaxed fit", 
      "Ribbed cuffs",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Grey", "Navy"],
    inStock: true,
    stockCount: 12
  },
  {
    id: "9",
    slug: createSlug("Cameron Jacket"),
    name: "Cameron Jacket", 
    price: 73.00,
    image: "/src/assets/products/cameron-jacket.jpg",
    images: [
      "/src/assets/products/cameron-jacket.jpg",
      "/src/assets/products/cameron-jacket-2.jpg"
    ],
    brand: "Pol",
    rating: 4.3,
    reviewCount: 44,
    isOnSale: false,
    isNew: true,
    category: "outerwear",
    subcategory: "jackets",
    description: "Contemporary jacket with modern design elements and versatile styling for everyday wear.",
    features: [
      "Lightweight fabric",
      "Modern cut",
      "Zip closure",
      "Side pockets",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Khaki"],
    inStock: true,
    stockCount: 22
  },
  {
    id: "10",
    slug: createSlug("Stella Duster"),
    name: "Stella Duster",
    price: 103.00,
    image: "/src/assets/products/stella-duster.jpg",
    images: [
      "/src/assets/products/stella-duster.jpg",
      "/src/assets/products/stella-duster-2.jpg"
    ],
    brand: "Pol",
    rating: 4.4,
    reviewCount: 63,
    isOnSale: false,
    isNew: false,
    category: "outerwear",
    subcategory: "dusters",
    description: "Flowing duster coat with elegant drape and sophisticated length. Perfect for layering over dresses and separates.",
    features: [
      "Long length",
      "Flowing silhouette",
      "Open front",
      "Side slits",
      "Dry clean recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Nude", "Black", "Navy"],
    inStock: true,
    stockCount: 30
  },
  {
    id: "11",
    slug: createSlug("Janet Leopard Jacket"),
    name: "Janet Leopard Jacket",
    price: 81.00,
    image: "/src/assets/products/janet-leopard-jacket.jpg",
    images: [
      "/src/assets/products/janet-leopard-jacket.jpg",
      "/src/assets/products/janet-leopard-jacket-2.jpg"
    ],
    brand: "Bibi",
    rating: 4.7,
    reviewCount: 41,
    isOnSale: false,
    isNew: true,
    category: "outerwear",
    subcategory: "jackets",
    description: "Statement leopard print jacket that adds bold style to any outfit. Perfect for making a fashionable impression.",
    features: [
      "Leopard print",
      "Structured fit",
      "Button closure",
      "Long sleeves",
      "Dry clean only"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Leopard Print"],
    inStock: true,
    stockCount: 16
  },

  // DRESSES COLLECTION - 10 products  
  {
    id: "12",
    slug: createSlug("Lorelei Maxi Dress"),
    name: "Lorelei Maxi Dress",
    price: 88.00,
    image: "/src/assets/products/lorelei-maxi-dress.jpg",
    images: [
      "/src/assets/products/lorelei-maxi-dress.jpg",
      "/src/assets/products/lorelei-maxi-dress-2.jpg"
    ],
    brand: "In Loom",
    rating: 4.8,
    reviewCount: 67,
    isOnSale: false,
    isNew: true,
    category: "dresses",
    subcategory: "maxi",
    description: "Flowing maxi dress with elegant draping and sophisticated silhouette. Perfect for special occasions and events.",
    features: [
      "Flowing silhouette",
      "Maxi length",
      "Elegant draping", 
      "Side zip closure",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Black", "Burgundy"],
    inStock: true,
    stockCount: 24
  },
  {
    id: "13", 
    slug: createSlug("Libby Floral Dress"),
    name: "Libby Floral Dress",
    price: 81.00,
    image: "/src/assets/products/libby-floral-dress.jpg",
    images: [
      "/src/assets/products/libby-floral-dress.jpg",
      "/src/assets/products/libby-floral-dress-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.7,
    reviewCount: 52,
    isOnSale: false,
    isNew: true,
    category: "dresses",
    subcategory: "midi",
    description: "Romantic floral dress with feminine details and beautiful print. Perfect for brunches and garden parties.",
    features: [
      "Floral print",
      "Midi length",
      "A-line silhouette",
      "Short sleeves",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Floral Multi", "Navy Floral"],
    inStock: true,
    stockCount: 31
  },
  {
    id: "14",
    slug: createSlug("Arlowe Maxi Dress"),
    name: "Arlowe Maxi Dress",
    price: 88.00, 
    image: "/src/assets/products/arlowe-maxi-dress.jpg",
    images: [
      "/src/assets/products/arlowe-maxi-dress.jpg",
      "/src/assets/products/arlowe-maxi-dress-2.jpg"
    ],
    brand: "In Loom",
    rating: 4.6,
    reviewCount: 43,
    isOnSale: false,
    isNew: false,
    category: "dresses",
    subcategory: "maxi",
    description: "Bohemian-inspired maxi dress with artistic print and free-spirited design. Comfortable and stylish for any occasion.",
    features: [
      "Artistic print",
      "Maxi length",
      "Relaxed fit",
      "Cap sleeves",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Multi Print", "Black Print"],
    inStock: true,
    stockCount: 18
  },
  {
    id: "15",
    slug: createSlug("Atlas Suede Mini"),
    name: "Atlas Suede Mini",
    price: 165.00,
    image: "/src/assets/products/atlas-suede-mini.jpg",
    images: [
      "/src/assets/products/atlas-suede-mini.jpg",
      "/src/assets/products/atlas-suede-mini-2.jpg"
    ],
    brand: "Free People",
    rating: 4.9,
    reviewCount: 78,
    isOnSale: false,
    isNew: false,
    category: "dresses",
    subcategory: "mini",
    description: "Luxurious suede mini dress with vintage-inspired styling and rich texture. Perfect for date nights and special occasions.",
    features: [
      "Genuine suede",
      "Mini length",
      "Vintage styling",
      "Long sleeves",
      "Dry clean only"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Tan", "Black", "Forest Green"],
    inStock: true,
    stockCount: 12
  },
  {
    id: "16",
    slug: createSlug("Olivia Cord Dress"),
    name: "Olivia Cord Dress",
    price: 55.00,
    image: "/src/assets/products/olivia-cord-dress.jpg",
    images: [
      "/src/assets/products/olivia-cord-dress.jpg",
      "/src/assets/products/olivia-cord-dress-2.jpg"
    ],
    brand: "Wishlist",
    rating: 4.5,
    reviewCount: 39,
    isOnSale: false,
    isNew: true,
    category: "dresses",
    subcategory: "midi",
    description: "Corduroy midi dress with retro charm and button-front styling. Comfortable and stylish for everyday wear.",
    features: [
      "Corduroy fabric",
      "Midi length", 
      "Button front",
      "Long sleeves",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Forest Green", "Navy"],
    inStock: true,
    stockCount: 26
  },
  {
    id: "17",
    slug: createSlug("Micah Denim Jumpsuit"),
    name: "Micah Denim Jumpsuit",
    price: 88.00,
    image: "/src/assets/products/micah-denim-jumpsuit.jpg",
    images: [
      "/src/assets/products/micah-denim-jumpsuit.jpg",
      "/src/assets/products/micah-denim-jumpsuit-2.jpg"
    ],
    brand: "BluIvy",
    rating: 4.8,
    reviewCount: 89,
    isOnSale: false,
    isNew: false,
    category: "dresses",
    subcategory: "jumpsuits",
    description: "Classic denim jumpsuit with modern fit and vintage-inspired details. A versatile one-piece that's effortlessly chic.",
    features: [
      "100% cotton denim",
      "Belt included",
      "Button front",
      "Multiple pockets",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Classic Blue", "Light Wash"],
    inStock: true,
    stockCount: 45
  },
  {
    id: "18",
    slug: createSlug("Declan Jumpsuit"),
    name: "Declan Jumpsuit",
    price: 73.00,
    image: "/src/assets/products/declan-jumpsuit.jpg",
    images: [
      "/src/assets/products/declan-jumpsuit.jpg",
      "/src/assets/products/declan-jumpsuit-2.jpg"
    ],
    brand: "BluIvy",
    rating: 4.6,
    reviewCount: 34,
    isOnSale: false,
    isNew: true,
    category: "dresses",
    subcategory: "jumpsuits",
    description: "Contemporary jumpsuit with clean lines and modern silhouette. Perfect for both casual and dressy occasions.",
    features: [
      "Modern silhouette",
      "Wide leg",
      "Zip closure",
      "Adjustable straps",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Olive"],
    inStock: true,
    stockCount: 28
  },
  {
    id: "19",
    slug: createSlug("Jade Midi Dress"),
    name: "Jade Midi Dress",
    price: 73.00,
    image: "/src/assets/products/olivia-cord-dress.jpg", // Using similar image temporarily
    images: [
      "/src/assets/products/olivia-cord-dress.jpg",
      "/src/assets/products/olivia-cord-dress-2.jpg"
    ],
    brand: "Umgee",
    rating: 4.4,
    reviewCount: 56,
    isOnSale: false,
    isNew: false,
    category: "dresses",
    subcategory: "midi",
    description: "Elegant midi dress with sophisticated styling and comfortable fit. Perfect for work or weekend occasions.",
    features: [
      "Midi length",
      "A-line silhouette",
      "Three-quarter sleeves",
      "Side zip",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Jade", "Navy", "Black"],
    inStock: true,
    stockCount: 33
  },
  {
    id: "20",
    slug: createSlug("Samuel Romper"),
    name: "Samuel Romper",
    price: 30.00,
    originalPrice: 59.00,
    image: "/src/assets/products/declan-jumpsuit.jpg", // Using similar image temporarily
    images: [
      "/src/assets/products/declan-jumpsuit.jpg",
      "/src/assets/products/declan-jumpsuit-2.jpg"
    ],
    brand: "Bibi",
    rating: 4.2,
    reviewCount: 27,
    isOnSale: true,
    isNew: false,
    category: "dresses",
    subcategory: "rompers",
    description: "Playful romper with comfortable fit and casual styling. Perfect for summer days and beach vacations.",
    features: [
      "Romper style",
      "Elastic waist",
      "Short sleeves",
      "Pockets",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Navy", "Coral"],
    inStock: true,
    stockCount: 19
  },
  {
    id: "21",
    slug: createSlug("Amber Plaid Dress"),
    name: "Amber Plaid Dress",
    price: 30.00,
    originalPrice: 59.00,
    image: "/src/assets/products/libby-floral-dress.jpg", // Using similar image temporarily
    images: [
      "/src/assets/products/libby-floral-dress.jpg",
      "/src/assets/products/libby-floral-dress-2.jpg"
    ],
    brand: "Easel",
    rating: 4.3,
    reviewCount: 41,
    isOnSale: true,
    isNew: false,
    category: "dresses",
    subcategory: "mini",
    description: "Classic plaid dress with autumn-inspired print and comfortable fit. Perfect for casual fall occasions.",
    features: [
      "Plaid pattern",
      "Mini length",
      "Long sleeves",
      "Button details",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Amber Plaid", "Navy Plaid"],
    inStock: true,
    stockCount: 22
  },

  // SWEATERS COLLECTION - 10 products
  {
    id: "22",
    slug: createSlug("Home Office Cardi"),
    name: "Home Office Cardi",
    price: 191.00,
    image: "/src/assets/products/home-office-cardi.jpg",
    images: [
      "/src/assets/products/home-office-cardi.jpg",
      "/src/assets/products/home-office-cardi-2.jpg"
    ],
    brand: "Free People",
    rating: 4.8,
    reviewCount: 56,
    isOnSale: false,
    isNew: true,
    category: "sweaters",
    subcategory: "cardigans",
    description: "Cozy cardigan perfect for work-from-home comfort and style. Luxurious knit with sophisticated design details.",
    features: [
      "Premium knit",
      "Open front",
      "Long sleeves",
      "Side pockets",
      "Hand wash recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Grey", "Camel"],
    inStock: true,
    stockCount: 18
  },
  {
    id: "23",
    slug: createSlug("Bold Bowery Cuff Sweater"),
    name: "Bold Bowery Cuff Sweater",
    price: 88.00,
    image: "/src/assets/products/bold-bowery-cuff-sweater.jpg",
    images: [
      "/src/assets/products/bold-bowery-cuff-sweater.jpg",
      "/src/assets/products/bold-bowery-cuff-sweater-2.jpg"
    ],
    brand: "Free People",
    rating: 4.6,
    reviewCount: 43,
    isOnSale: false,
    isNew: false,
    category: "sweaters",
    subcategory: "pullovers",
    description: "Statement sweater with bold cuff details and contemporary design. Perfect for making a stylish impression.",
    features: [
      "Bold cuff design",
      "Crew neckline",
      "Relaxed fit",
      "Knit construction",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Black", "Navy"],
    inStock: true,
    stockCount: 25
  },
  {
    id: "24",
    slug: createSlug("Opal Rollneck Sweater"),
    name: "Opal Rollneck Sweater",
    price: 110.00,
    image: "/src/assets/products/opal-rollneck-sweater.jpg",
    images: [
      "/src/assets/products/opal-rollneck-sweater.jpg",
      "/src/assets/products/opal-rollneck-sweater-2.jpg"
    ],
    brand: "Free People",
    rating: 4.7,
    reviewCount: 38,
    isOnSale: false,
    isNew: true,
    category: "sweaters",
    subcategory: "turtlenecks",
    description: "Elegant rollneck sweater with luxurious feel and classic styling. Perfect for sophisticated everyday wear.",
    features: [
      "Rollneck design",
      "Soft knit",
      "Long sleeves",
      "Regular fit",
      "Hand wash recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Opal", "Black", "Camel"],
    inStock: true,
    stockCount: 20
  },
  {
    id: "25",
    slug: createSlug("Corey Crochet Sweater"),
    name: "Corey Crochet Sweater",
    price: 59.00,
    image: "/src/assets/products/corey-crochet-sweater.jpg",
    images: [
      "/src/assets/products/corey-crochet-sweater.jpg",
      "/src/assets/products/corey-crochet-sweater-2.jpg"
    ],
    brand: "Pol",
    rating: 4.4,
    reviewCount: 62,
    isOnSale: false,
    isNew: false,
    category: "sweaters",
    subcategory: "pullovers",
    description: "Handcrafted crochet sweater with artisanal details and bohemian charm. Perfect for casual, relaxed styling.",
    features: [
      "Crochet construction",
      "Crew neckline", 
      "Three-quarter sleeves",
      "Relaxed fit",
      "Hand wash only"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Natural", "Sage", "Cream"],
    inStock: true,
    stockCount: 30
  },
  {
    id: "26",
    slug: createSlug("Chanelle Cardigan"),
    name: "Chanelle Cardigan",
    price: 88.00,
    image: "/src/assets/products/chanelle-cardigan.jpg",
    images: [
      "/src/assets/products/chanelle-cardigan.jpg",
      "/src/assets/products/chanelle-cardigan-2.jpg"
    ],
    brand: "Pol",
    rating: 4.5,
    reviewCount: 47,
    isOnSale: false,
    isNew: true,
    category: "sweaters",
    subcategory: "cardigans",
    description: "Classic cardigan with timeless appeal and versatile styling. Perfect for layering over dresses and tops.",
    features: [
      "Button front",
      "V-neckline",
      "Long sleeves",
      "Ribbed trim",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Navy", "Black"],
    inStock: true,
    stockCount: 28
  },
  {
    id: "27",
    slug: createSlug("Charlotte Henley"),
    name: "Charlotte Henley",
    price: 55.00,
    image: "/src/assets/products/charlotte-henley.jpg",
    images: [
      "/src/assets/products/charlotte-henley.jpg",
      "/src/assets/products/charlotte-henley-2.jpg"
    ],
    brand: "Umgee",
    rating: 4.3,
    reviewCount: 35,
    isOnSale: false,
    isNew: false,
    category: "sweaters",
    subcategory: "henleys",
    description: "Casual henley sweater with comfortable fit and everyday appeal. Perfect for relaxed weekends and casual outings.",
    features: [
      "Henley neckline",
      "Button placket",
      "Long sleeves",
      "Soft knit",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Stone", "White", "Navy"],
    inStock: true,
    stockCount: 32
  },
  {
    id: "28",
    slug: createSlug("Take Care Perfect Crew"),
    name: "Take Care Perfect Crew",
    price: 81.00,
    image: "/src/assets/products/take-care-perfect-crew.jpg",
    images: [
      "/src/assets/products/take-care-perfect-crew.jpg",
      "/src/assets/products/take-care-perfect-crew-2.jpg"
    ],
    brand: "Brunette The Label",
    rating: 4.8,
    reviewCount: 89,
    isOnSale: false,
    isNew: true,
    category: "sweaters",
    subcategory: "crewnecks",
    description: "Oversized crew neck sweater with cozy fit and inspirational messaging. Perfect for self-care and comfort days.",
    features: [
      "Oversized fit",
      "Crew neckline",
      "Drop shoulders",
      "Soft fleece",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sand", "Pink", "Sage"],
    inStock: true,
    stockCount: 42
  },
  {
    id: "29",
    slug: createSlug("Margot Sweater Tee"),
    name: "Margot Sweater Tee",
    price: 110.00,
    image: "/src/assets/products/opal-rollneck-sweater.jpg",
    images: [
      "/src/assets/products/opal-rollneck-sweater.jpg",
      "/src/assets/products/opal-rollneck-sweater-2.jpg"
    ],
    brand: "Free People",
    rating: 4.6,
    reviewCount: 54,
    isOnSale: false,
    isNew: false,
    category: "sweaters",
    subcategory: "tees",
    description: "Elevated sweater tee with luxe knit and relaxed styling. Perfect for elevated casual looks and easy layering.",
    features: [
      "Sweater knit",
      "Relaxed fit",
      "Short sleeves",
      "Crew neckline",
      "Hand wash recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Grey", "Black"],
    inStock: true,
    stockCount: 26
  },
  {
    id: "30",
    slug: createSlug("Allison Cardigan"),
    name: "Allison Cardigan",
    price: 59.00,
    image: "/src/assets/products/chanelle-cardigan.jpg",
    images: [
      "/src/assets/products/chanelle-cardigan.jpg",
      "/src/assets/products/chanelle-cardigan-2.jpg"
    ],
    brand: "Pol",
    rating: 4.4,
    reviewCount: 37,
    isOnSale: false,
    isNew: true,
    category: "sweaters",
    subcategory: "cardigans",
    description: "Lightweight cardigan with easy styling and comfortable fit. Perfect for transitional seasons and layering.",
    features: [
      "Lightweight knit",
      "Open front",
      "Long sleeves",
      "Relaxed fit",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Beige", "Black", "Navy"],
    inStock: true,
    stockCount: 31
  },
  {
    id: "31",
    slug: createSlug("Mary Sweater"),
    name: "Mary Sweater",
    price: 73.00,
    image: "/src/assets/products/bold-bowery-cuff-sweater.jpg",
    images: [
      "/src/assets/products/bold-bowery-cuff-sweater.jpg",
      "/src/assets/products/bold-bowery-cuff-sweater-2.jpg"
    ],
    brand: "Davi & Dani",
    rating: 4.5,
    reviewCount: 48,
    isOnSale: false,
    isNew: false,
    category: "sweaters",
    subcategory: "pullovers",
    description: "Classic pullover sweater with timeless design and cozy comfort. Perfect for everyday wear and casual styling.",
    features: [
      "Classic fit",
      "Crew neckline",
      "Long sleeves",
      "Ribbed trim",
      "Machine washable"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Charcoal", "Wine"],
    inStock: true,
    stockCount: 24
  },

  // ACCESSORIES COLLECTION - 5 products
  {
    id: "32",
    slug: createSlug("Luxury Leather Handbag"),
    name: "Luxury Leather Handbag",
    price: 195.00,
    image: "/src/assets/products/luxury-leather-handbag.jpg",
    images: [
      "/src/assets/products/luxury-leather-handbag.jpg",
      "/src/assets/products/luxury-leather-handbag-2.jpg"
    ],
    brand: "Stitch & Stone",
    rating: 4.8,
    reviewCount: 67,
    isOnSale: false,
    isNew: true,
    category: "accessories",
    subcategory: "handbags",
    description: "Luxurious leather handbag crafted from premium camel brown leather. Features spacious interior compartments and elegant gold hardware for the modern woman.",
    features: [
      "Premium leather construction",
      "Multiple interior compartments",
      "Gold-tone hardware",
      "Adjustable shoulder strap",
      "Dust bag included"
    ],
    sizes: ["One Size"],
    colors: ["Camel Brown", "Black", "Navy"],
    inStock: true,
    stockCount: 8
  },
  {
    id: "33",
    slug: createSlug("Gold Chain Necklace"),
    name: "Gold Chain Necklace",
    price: 89.00,
    image: "/src/assets/products/gold-chain-necklace.jpg",
    images: [
      "/src/assets/products/gold-chain-necklace.jpg",
      "/src/assets/products/gold-chain-necklace-2.jpg"
    ],
    brand: "Elegant Jewelry Co.",
    rating: 4.9,
    reviewCount: 124,
    isOnSale: false,
    isNew: true,
    category: "accessories",
    subcategory: "jewelry",
    description: "Delicate gold-plated chain necklace with elegant pendant. Perfect for layering or wearing alone for a minimalist look.",
    features: [
      "Gold-plated finish",
      "Adjustable chain length",
      "Hypoallergenic materials",
      "Elegant pendant design",
      "Gift box included"
    ],
    sizes: ["16-18 inches"],
    colors: ["Gold", "Silver", "Rose Gold"],
    inStock: true,
    stockCount: 25
  },
  {
    id: "34",
    slug: createSlug("Cashmere Scarf"),
    name: "Cashmere Scarf",
    price: 135.00,
    image: "/src/assets/products/cashmere-scarf.jpg",
    images: [
      "/src/assets/products/cashmere-scarf.jpg",
      "/src/assets/products/cashmere-scarf-2.jpg"
    ],
    brand: "Luxury Knits",
    rating: 4.7,
    reviewCount: 89,
    isOnSale: false,
    isNew: false,
    category: "accessories",
    subcategory: "scarves",
    description: "Ultra-soft cashmere scarf in neutral beige. Lightweight yet warm, perfect for transitional seasons and adding elegance to any outfit.",
    features: [
      "100% pure cashmere",
      "Lightweight and warm",
      "Versatile neutral color",
      "Fringed edges",
      "Hand wash recommended"
    ],
    sizes: ["70\" x 28\""],
    colors: ["Beige", "Cream", "Charcoal", "Burgundy"],
    inStock: true,
    stockCount: 15
  },
  {
    id: "35",
    slug: createSlug("Classic Leather Belt"),
    name: "Classic Leather Belt",
    price: 75.00,
    image: "/src/assets/products/leather-belt.jpg",
    images: [
      "/src/assets/products/leather-belt.jpg",
      "/src/assets/products/leather-belt-2.jpg"
    ],
    brand: "Heritage Leather",
    rating: 4.6,
    reviewCount: 156,
    isOnSale: false,
    isNew: false,
    category: "accessories",
    subcategory: "belts",
    description: "Timeless leather belt in classic black with polished gold buckle. Crafted from genuine leather for durability and style.",
    features: [
      "Genuine leather construction",
      "Polished gold buckle",
      "Multiple hole adjustments",
      "Classic width design",
      "Leather care included"
    ],
    sizes: ["S (28-30\")", "M (32-34\")", "L (36-38\")", "XL (40-42\")"],
    colors: ["Black", "Brown", "Tan"],
    inStock: true,
    stockCount: 32
  },
  {
    id: "36",
    slug: createSlug("Wide-Brim Felt Hat"),
    name: "Wide-Brim Felt Hat",
    price: 98.00,
    image: "/src/assets/products/felt-hat.jpg",
    images: [
      "/src/assets/products/felt-hat.jpg",
      "/src/assets/products/felt-hat-2.jpg"
    ],
    brand: "Millinery House",
    rating: 4.5,
    reviewCount: 73,
    isOnSale: false,
    isNew: true,
    category: "accessories",
    subcategory: "hats",
    description: "Sophisticated wide-brim felt hat in charcoal gray. Perfect for adding a touch of elegance to any ensemble while providing stylish sun protection.",
    features: [
      "100% wool felt",
      "Wide protective brim",
      "Adjustable inner band",
      "Water-resistant finish",
      "Hat box included"
    ],
    sizes: ["S (22\")", "M (22.5\")", "L (23\")"],
    colors: ["Charcoal Gray", "Black", "Camel", "Navy"],
    inStock: true,
    stockCount: 18
  }
];

// Helper functions for retrieving product data
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.isNew || product.rating >= 4.5).slice(0, 8);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};
