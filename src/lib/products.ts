export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  category: string;
  image?: string; // Optional image path
}

export const products: Product[] = [
  {
    id: "corrugated-boxes",
    name: "Corrugated Boxes (Standard Size)",
    description:
      "High-quality corrugated boxes perfect for shipping and storage",
    price: "₹329.00",
    features: [
      "Durable material",
      "Various sizes",
      "Custom printing available",
    ],
    category: "Boxes",
    image:
      "https://static.wixstatic.com/media/17136b_e87ca28a7dcf4feea42f9b88f0cb962e~mv2_d_1800_1201_s_2.jpg/v1/fill/w_640,h_482,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/17136b_e87ca28a7dcf4feea42f9b88f0cb962e~mv2_d_1800_1201_s_2.jpg",
  },
  {
    id: "bopp-tape",
    name: "BOPP Tape (72mm x 65m)",
    description: "Premium quality adhesive tape for secure packaging",
    price: "₹15.00",
    features: ["Strong adhesion", "Clear visibility", "Weather resistant"],
    category: "Tapes",
    image:
      "https://tapeshop.in/cdn/shop/files/Mexim_Blue_BOPP_Packaging_Tapes_72mm_X_65_meters_Brown_4.jpg?v=1745398986",
  },
  {
    id: "bubble-wrap",
    name: "Bubble Wrap Roll (500mm x 100m)",
    description: "Protective bubble wrap for fragile items",
    price: "₹1,200.00",
    features: ["Air-cushioned protection", "Lightweight", "Easy to use"],
    category: "Protective",
    image:
      "https://m.media-amazon.com/images/I/51MTtht5dZL._UF1000,1000_QL80_.jpg",
  },
  {
    id: "stretch-film",
    name: "Stretch Film Roll (23 Micron)",
    description: "Industrial grade stretch film for palletizing",
    price: "₹980.00",
    features: ["High stretch ratio", "Puncture resistant", "UV protection"],
    category: "Films",
    image:
      "https://www.upack.in/media/catalog/product/cache/1b6285b0519a2e4e16a97e58faf7625a/u/p/upsf_4__2.jpg",
  },
  {
    id: "plastic-packaging",
    name: "Plastic Packaging Products (100 pcs)",
    description: "Versatile plastic packaging solutions",
    price: "₹5.00/piece",
    features: ["Food grade", "Customizable", "Multiple sizes"],
    category: "Plastic",
    image: "https://m.media-amazon.com/images/I/61D4OzdFytL.jpg",
  },
  {
    id: "paper-food",
    name: "Paper Food Packaging Products",
    description: "Eco-friendly food packaging solutions",
    price: "₹1.00/piece",
    features: ["Biodegradable", "Food-safe", "Grease-resistant"],
    category: "Food",
    image:
      "https://m.media-amazon.com/images/I/71aR5V3aYfL._UF894,1000_QL80_.jpg",
  },
  {
    id: "pvc-film",
    name: "PVC Shrink Film Roll (500mm)",
    description: "Professional shrink wrap for product packaging",
    price: "₹980.00",
    features: ["Crystal clear", "Heat shrinkable", "Excellent strength"],
    category: "Films",
    image:
      "https://5.imimg.com/data5/HM/UV/PR/SELLER-18989818/pvc-shrink-film-roll-500x500.jpg",
  },
  {
    id: "fibc-bags",
    name: "Ventilated FIBC Bags",
    description: "Heavy-duty bulk bags with ventilation",
    price: "₹280.00",
    features: ["UV treated", "High load capacity", "Breathable design"],
    category: "Bags",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/6/426461426/NQ/ES/WV/74942020/ventilated-fibc-jumbo-bag-for-onion.jpg",
  },
  {
    id: "sealing-tape",
    name: "Sealing Tape (48mm x 65m)",
    description: "Strong adhesive tape for carton sealing",
    price: "₹1.00/piece",
    features: ["Water resistant", "Easy tear", "Strong hold"],
    category: "Tapes",
    image:
      "https://multimedia.3m.com/mws/media/1148247J/7000049663-4411b-bk-extr-sealing-tp-2inx36yd.jpg?width=506",
  },
  {
    id: "kraft-bags",
    name: "Kraft Paper Bags (Large)",
    description: "Eco-friendly paper bags for retail use",
    price: "₹12.00/piece",
    features: ["100% recyclable", "Strong handles", "Custom printing"],
    category: "Bags",
    image: "https://m.media-amazon.com/images/I/7196ULyJnaL._UF1000,1000_QL80_.jpg",
  },
  {
    id: "bubble-sheet",
    name: "Air Bubble Sheet (1.5m x 100m)",
    description: "Protective air bubble sheet for wrapping",
    price: "₹2,500.00",
    features: ["Shock absorbent", "Moisture resistant", "Reusable"],
    category: "Protective",
    image: "https://allprep.com.au/cdn/shop/products/d5634ff1-912a-4d56-8f42-217e68a40138_e3af8f32-4c36-4637-8d3c-c194c898df81.png?v=1699489255",
  },
  {
    id: "pp-bags",
    name: "PP Laminated Bags",
    description: "Durable laminated bags for various uses",
    price: "₹8.00/piece",
    features: ["Water resistant", "High strength", "Custom sizes"],
    category: "Bags",
    image: "https://5.imimg.com/data5/SELLER/Default/2023/4/301531274/NG/FU/HF/28126024/pp-woven-laminated-bag.jpg",
  },
];

// Helper function to get products by category
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

// Helper function to get product by ID
export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};