"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, HelpCircle, X, ZoomIn, ArrowRight, Download } from "lucide-react";
import dynamic from "next/dynamic";
const QuoteModal = dynamic(() => import("@/components/QuoteModal"), { ssr: false });

// EASY IMAGE REPLACEMENT: Replace these Unsplash URLs with your own product photo URLs.
const PRODUCTS_DATA = [
  // 1. Travel Mugs
  {
    id: "insulated-mug-active",
    name: "Active Insulated Coffee Mug",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-22 at 7.26.58 PM.jpeg",
    desc: "Vacuum-insulated travel mug with standard secure lid. Dual insulation keeps coffee hot for 6 hours.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "450 ml", type: "Vacuum Insulated", weight: "280g" }
  },
  {
    id: "office-mug-thermal",
    name: "Executive Office Thermal Mug",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-22 at 7.51.41 PM (1).jpeg",
    desc: "Bespoke workspace desk mug with splashproof slide lid. Comfortable ergonomic handle.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "400 ml", lid: "Slide-Open PP", handle: "Ergonomic Grip" }
  },
  {
    id: "commuter-tumbler",
    name: "Commuter Series Thermal Tumbler",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-22 at 7.51.41 PM.jpeg",
    desc: "Car cup-holder friendly double-walled insulated coffee mug. Scratch-resistant matte outer finish.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "500 ml", fit: "Standard Auto Cup Holder", lid: "Leakproof Screw Lid" }
  },
  {
    id: "espresso-cup-insulated",
    name: "Insulated Double-Walled Espresso Cup",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-30 at 15.15.59.jpeg",
    desc: "Compact double-walled cup for espresso and short coffee servings. Maintains perfect brewing temperature.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "180 ml", design: "Stackable Compact", exterior: "Thermal Cool-touch" }
  },
  {
    id: "urban-travel-mug",
    name: "Urban Travel Insulated Mug",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-30 at 15.16.00 (1).jpeg",
    desc: "Premium urban travel mug with silicone comfort sleeve. One-handed push-button sip system.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "350 ml", lid: "Push-Button Autoclose", sleeve: "Non-slip Silicone" }
  },
  {
    id: "sleek-coffee-tumbler",
    name: "Sleek Coffee Shop Tumbler",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-30 at 15.16.00.jpeg",
    desc: "Reusable double-walled insulation mug for cafes. Fits standard commercial coffee machine outlets.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "300 ml", height: "125 mm", diameter: "85 mm" }
  },
  {
    id: "wide-mouth-tumbler",
    name: "Wide-Mouth Insulated Travel Tumbler",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-30 at 15.16.01 (1).jpeg",
    desc: "Wide top opening for easy cleaning and ice cube insertion. Leakproof cap with carabiner loop.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "500 ml", mouthWidth: "54 mm", lidType: "Carabiner Handle Lid" }
  },
  {
    id: "ergonomic-coffee-cup",
    name: "Ergonomic Insulated Coffee Cup",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-30 at 15.16.01.jpeg",
    desc: "Designed with a secure grip contour. BPA-free food-safe materials throughout. Hot for 4 hours.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "380 ml", safety: "BPA-Free, Phthalate-Free", grip: "Contoured Waist" }
  },
  {
    id: "ss-commuter-cup",
    name: "Stainless Steel Commuter Cup",
    category: "travel-mugs",
    image: "/products/WhatsApp Image 2025-12-30 at 15.16.02.jpeg",
    desc: "Unbreakable metal travel mug with clear acrylic lid. Perfect for daily office transit.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "400 ml", lid: "Clear View Tritan", base: "Silicone Coaster Base" }
  },

  // 2. Vacuum Flasks
  {
    id: "vacuum-bottle-classic",
    name: "Classic Thermal Vacuum Bottle",
    category: "vacuum-flasks",
    image: "/products/WhatsApp Image 2025-12-22 at 7.51.40 PM.jpeg",
    desc: "Sleek double-walled insulation sports flask. Engineered to prevent outer surface condensation.",
    specs: { grade: "SUS 304 (18/8)", capacity: "600 ml", retention: "Hot 12h / Cold 24h", base: "Non-slip" }
  },
  {
    id: "vacuum-bottle-minimal",
    name: "Minimalist Brushed Steel Flask",
    category: "vacuum-flasks",
    image: "/products/WhatsApp Image 2025-12-26 at 4.24.04 PM.jpeg",
    desc: "Pure stainless steel finish vacuum bottle. Eco-friendly, chemical-free, electro-polished interior.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "500 ml", finish: "Brushed Matte", seal: "Food-grade Silicone" }
  },

  // 3. Sports Bottles
  {
    id: "sports-flask-rugged",
    name: "Rugged Outdoor Sports Flask",
    category: "sports-bottles",
    image: "/products/WhatsApp Image 2025-12-22 at 7.50.17 PM.jpeg",
    desc: "Heavy-duty thermal flask featuring a textured outer grip and premium strap. Impact resistant.",
    specs: { grade: "SUS 304 (18/8)", capacity: "750 ml", strap: "High-Strength Nylon", coating: "Powder Coated" }
  },
  {
    id: "sports-flask-adventure",
    name: "Adventure Series Insulated Flask",
    category: "sports-bottles",
    image: "/products/WhatsApp Image 2025-12-22 at 7.51.43 PM.jpeg",
    desc: "High capacity thermal bottle with integrated loop cap. Ideal for hiking, gym, and outdoor travel.",
    specs: { grade: "SUS 304 / 316", capacity: "1000 ml", cap: "Leakproof Loop Cap", finish: "Brushed Steel" }
  },
  {
    id: "sports-flask-tactical",
    name: "Tactical Outdoors Sports Flask",
    category: "sports-bottles",
    image: "/products/WhatsApp Image 2025-12-26 at 4.24.37 PM.jpeg",
    desc: "All-terrain double-walled thermal flask with carry ring. Superior scratch-guard exterior.",
    specs: { grade: "SUS 304 Stainless Steel", capacity: "800 ml", cap: "Dual-opening Sport Lid", insulation: "Copper-coated Vacuum" }
  },

  // 4. OEM Custom Sourcing
  {
    id: "oem-engraved-flask",
    name: "Laser-Engraved Corporate Flasks",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.46.23.jpeg",
    desc: "Premium corporate gifting collection. High-fidelity fiber laser engraving for sharp logo details.",
    specs: { minOrder: "500 pcs", method: "Laser Fiber Engraving", leadTime: "15 Days", logoFormat: "AI / CAD / PDF" }
  },
  {
    id: "oem-powder-mug",
    name: "Custom Powder-Coated Mugs",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.47.17.jpeg",
    desc: "Premium sweat-free powder coat in custom Pantone shades. High resistance to peeling and scratching.",
    specs: { minOrder: "1,000 pcs", customization: "Pantone Color Match", coatingType: "Duracoat Powder", logo: "Silk Screen / Laser" }
  },
  {
    id: "oem-logo-bottle",
    name: "Custom Logo Embossed Bottles",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.47.20.jpeg",
    desc: "OEM custom tooling to emboss brand emblems directly into the metal mold. Premium relief detail.",
    specs: { minOrder: "2,000 pcs", tooling: "Custom Mold Tooling", designAssistance: "CAD Blueprints Provided", testing: "FDA Approved Mold" }
  },
  {
    id: "oem-promo-tumbler",
    name: "Bespoke Retail Brand Tumblers",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.47.21.jpeg",
    desc: "Complete private labeling and retail packaging solutions (custom printed cylinders/boxes) for brands.",
    specs: { minOrder: "1,000 pcs", packageType: "Rigid Cardboard Tubes", customInsert: "Instruction Cards", barcoding: "UPC / EAN Printing" }
  },
  // 5. Drinkware
  { id: "kitchen-1",  name: "Slim Square Frosted Insulated Bottle — 6 Colours", category: "drinkware", image: "/products/kitchen/kitchen-(1).jpeg", desc: "Elegant square-profile frosted insulated bottles available in 6 pastel shades. Double-walled construction keeps beverages at the ideal temperature. Perfect for retail gifting and branded B2B orders.", specs: {} },
  { id: "kitchen-2",  name: "FROSTY Square Slim Insulated Bottle Collection", category: "drinkware", image: "/products/kitchen/kitchen-(2).jpeg", desc: "The FROSTY branded slim square bottle in 6 soft pastel colourways. Lightweight, leak-proof, and ideal for daily hydration. Available for custom private label and volume orders.", specs: {} },
  { id: "kitchen-17", name: "Insulated Mug with Angular Handle — Set of 3", category: "drinkware", image: "/products/kitchen/kitchen-(17).jpeg", desc: "Set of 3 double-walled stainless steel mugs in teal, purple, and grey with a textured matte exterior and a flat close-fit lid. Angular handle for a premium grip.", specs: {} },
  { id: "kitchen-15", name: "Flip-Lid Insulated Café Mug (White & Navy)", category: "drinkware", image: "/products/kitchen/kitchen-(15).jpeg", desc: "Compact cylindrical stainless steel mug with a two-tone white and dark navy finish. Flip-open lid and side handle — ideal for café use, office environments, and branded gifting.", specs: {} },

  // 6. Lunch Boxes & Tiffins
  { id: "kitchen-6",  name: "Double-Layer Stainless Steel Bento Box — Lifestyle", category: "lunch-boxes", image: "/products/kitchen/kitchen-(6).jpeg", desc: "Premium two-tier stainless steel bento box with a clear divided lid and side latch clasps. Available in teal, pink, and lavender. Shown filled with fresh fruit — ideal for schools, offices, and hospitality.", specs: {} },
  { id: "kitchen-9",  name: "Single-Layer Stainless Steel Lunch Box (Teal)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(9).jpeg", desc: "Sleek single-compartment stainless steel lunch box in vivid teal with a smoked hinged lid and push-button latch. Lightweight, hygienic, and built for daily commercial use.", specs: {} },
  { id: "kitchen-10", name: "Double-Layer Stainless Steel Lunch Box with Handle", category: "lunch-boxes", image: "/products/kitchen/kitchen-(10).jpeg", desc: "Two-tier stainless steel lunch box in bright teal with a carry handle, smoked clear lid, and side clip latch. Compact and stackable — suited for school canteens and meal-prep services.", specs: {} },
  { id: "kitchen-14", name: "Stainless Steel Divided Bento Box Set (Blue & Pink)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(14).jpeg", desc: "Set of two stainless steel divided bento boxes — navy blue and pink — with yellow and white clip latches respectively. Includes spoon and chopsticks. Ideal for Asian-style meal service and corporate gifting.", specs: {} },
  { id: "kitchen-13", name: "Stainless Steel Divided Serving Tray (Pink)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(13).jpeg", desc: "Flat wide rectangular stainless steel tray with 3 divided compartments in a pink plastic frame with white side clips. Perfect for canteen meal service, school catering, and institutional supply.", specs: {} },
  { id: "kitchen-11", name: "Stainless Steel Lunch Box with Clip-Lock Lid (Pink)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(11).jpeg", desc: "Single-layer stainless steel tiffin box with a brushed silver body and a pink clip-lock plastic lid. Minimalist and hygienic — well-suited for B2B canteen and food-service supply.", specs: {} },
  { id: "kitchen-12", name: "Double-Layer Square Lunch Box (Mint Green)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(12).jpeg", desc: "Two-tier square plastic lunch box in soft mint green with a charcoal lid and side latch. Includes a matching black spoon. Compact, modern, and ideal for school and office meal kits.", specs: {} },
  { id: "kitchen-7",  name: "Double-Stack Compact Plastic Lunch Box", category: "lunch-boxes", image: "/products/kitchen/kitchen-(7).jpeg", desc: "Two-tier square plastic lunch boxes in olive green and coral with a charcoal locking band and clear top lid. Built-in cutlery slot — suitable for meal-prep and institutional supply chains.", specs: {} },
  { id: "kitchen-8",  name: "Two-Tier Pastel Bento Box with Clips", category: "lunch-boxes", image: "/products/kitchen/kitchen-(8).jpeg", desc: "Stacked rectangular lunch containers in soft pink and sage green with transparent lids and yellow locking clips. Includes a white fork. Ideal for gift kits and lifestyle retail.", specs: {} },
  { id: "kitchen-5",  name: "Colour Plastic Lunch Box Set — 3-Piece", category: "lunch-boxes", image: "/products/kitchen/kitchen-(5).jpeg", desc: "Three-piece rectangular lunch box set in coral, teal, and white. Includes a sauce container and fork/spoon utensils. Clean, minimal design suited for canteen and office meal-kit programs.", specs: {} },
  { id: "kitchen-3",  name: "Hungry Kids Lunch Box Set (Purple)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(3).jpeg", desc: "Playful kids-oriented bento set in lavender — includes a divided square container with a clear lid, a matching tumbler with carry strap, and a fork/spoon set. Great for school supply programs.", specs: {} },
  { id: "kitchen-4",  name: "Hungry Kids Lunch Box Set (Peach/Coral)", category: "lunch-boxes", image: "/products/kitchen/kitchen-(4).jpeg", desc: "Bright peach/coral edition of the Hungry kids bento set — divided container, printed tumbler, and spork. Fun, casual style ideal for children's retail and institutional gifting.", specs: {} },

  // 7. Food Storage
  { id: "kitchen-37", name: "Marvella Multipurpose Condiment Set — With Packaging", category: "kitchen-accessories", image: "/products/kitchen/kitchen-(37).jpeg", desc: "The Marvella 4-piece rotating round condiment set in teal and coral, shown with retail packaging boxes. Three individual bowls with clear lids on a handled carrier tray — ideal for branded gifting and retail.", specs: {} },
  { id: "kitchen-33", name: "Vintage House Coffee, Tea & Sugar Canister Set", category: "kitchen-accessories", image: "/products/kitchen/kitchen-(33).jpeg", desc: "Set of 3 cylindrical kitchen canisters in pastel yellow and powder blue with black lids, labelled Coffee, Tea, and Sugar. Presented in a gift box — ideal for retail, corporate gifting, and hospitality kits.", specs: {} },
  { id: "kitchen-35", name: "Vintage House Classic White Canister Set", category: "kitchen-accessories", image: "/products/kitchen/kitchen-(35).jpeg", desc: "Elegant set of 3 white/off-white cylindrical canisters with grey metallic lids, labelled Sugar, Tea, and Coffee. Gift-box presentation — a premium corporate gifting and hospitality product.", specs: {} },
  { id: "kitchen-19", name: "Revolving Masala / Spice Organiser Box (Teal)", category: "kitchen-accessories", image: "/products/kitchen/kitchen-(19).jpeg", desc: "Round flat circular spice box in modern teal with a clear acrylic lid and central knob. Features 7 pie-shaped internal compartments — a functional and aesthetically premium masala organiser for home and commercial kitchens.", specs: {} },
  { id: "kitchen-36", name: "Marvella Round Condiment Serving Set", category: "kitchen-accessories", image: "/products/kitchen/kitchen-(36).jpeg", desc: "Marvella 4-piece rotating condiment tray with 3 round lidded bowls on a handled carrier. Available in teal and coral colourways — suitable for table service in restaurants, hotels, and catering.", specs: {} },
  { id: "kitchen-20", name: "Marvella Clover Condiment Set with Glass Jars", category: "kitchen-accessories", image: "/products/kitchen/kitchen-(20).jpeg", desc: "Decorative 4-piece clover/flower-shaped tray holding three glass jars with silver lids. Available in pink and mint green — a premium gifting set for hospitality and retail environments.", specs: {} },
  { id: "kitchen-30", name: "Nested Food Storage Container Set — 3 Sizes", category: "food-storage", image: "/products/kitchen/kitchen-(30).jpeg", desc: "Set of 3 graduated rounded-square containers (600ml, 1000ml, 1600ml) in mint green with dark green lids featuring a clear window. Nests for compact storage — great for B2B meal-prep kits.", specs: {} },
  { id: "kitchen-31", name: "Stackable Nested Food Storage Set (Mint Green)", category: "food-storage", image: "/products/kitchen/kitchen-(31).jpeg", desc: "Matching mint green nested food storage set in three sizes, stacked neatly for display. Clean, minimalist design suited for retail gifting and commercial food-prep supply.", specs: {} },
  { id: "kitchen-32", name: "Divided Dry Food Container Set with Coral Lids", category: "food-storage", image: "/products/kitchen/kitchen-(32).jpeg", desc: "Clear rectangular containers with coral snap-on lids — one double-partitioned and one large. Ideal for nuts, pulses, and dry goods. Suited for pantry retail programs and commercial supply.", specs: {} },
  { id: "kitchen-34", name: "Airtight Premium Cherry Food Storage Set", category: "food-storage", image: "/products/kitchen/kitchen-(34).jpeg", desc: "Set of 3 clear rectangular containers with teal snap-on lids in varying sizes — two compact square and one large flat. Airtight seal for freshness — suitable for bulk food storage and retail.", specs: {} },
  { id: "kitchen-29", name: "Multi-Compartment Fridge Organiser with Baskets", category: "food-storage", image: "/products/kitchen/kitchen-(29).jpeg", desc: "Large clear rectangular container with 3–4 removable slotted white inner baskets for herbs, vegetables, and produce. Designed for commercial refrigerator organisation in hotels and catering.", specs: {} },
  { id: "kitchen-24", name: "Clear Food Storage Container Set with Colour Lids", category: "food-storage", image: "/products/kitchen/kitchen-(24).jpeg", desc: "Set of rectangular clear plastic containers with coloured ribbed lids (green, beige, maroon). Rounded corners, BPA-free — suitable for fruits, vegetables, and dry goods in retail and food-service.", specs: {} },
  { id: "kitchen-28", name: "Rectangular Airtight Food Container Set", category: "food-storage", image: "/products/kitchen/kitchen-(28).jpeg", desc: "Clear rectangular containers with coloured ribbed snap-on lids, available in red, green, and beige. Airtight seal for grains and pulses — ideal for pantry organisation and bulk supply orders.", specs: {} },
  { id: "kitchen-16", name: "Wide-Mouth Clear Kitchen Storage Canister", category: "food-storage", image: "/products/kitchen/kitchen-(16).jpeg", desc: "Tall cylindrical clear plastic canister with a dark brown screw-on lid. Transparent body for easy content visibility — a functional pantry storage item for commercial and institutional kitchens.", specs: {} },

  // 8. Home Storage
  { id: "kitchen-22", name: "Multi-Drawer Home Storage Tower", category: "home-storage", image: "/products/kitchen/kitchen-(22).jpeg", desc: "Tall plastic storage tower with 3–6 pull-out drawers in a black frame with grey textured drawer fronts. Versatile for home entrance, bedroom, and bathroom organisation. Available for bulk institutional supply.", specs: {} },
  { id: "kitchen-26", name: "Rattan-Style 5-Drawer Storage Tower", category: "home-storage", image: "/products/kitchen/kitchen-(26).jpeg", desc: "Tall pull-out drawer cabinet with brown woven rattan-textured plastic drawers on an orange/tan upright frame. Elegant, rustic aesthetic suited for retail and home décor supply chains.", specs: {} },
  { id: "kitchen-25", name: "4-Drawer Compact Colourful Storage Cabinet", category: "home-storage", image: "/products/kitchen/kitchen-(25).jpeg", desc: "Compact vertical plastic drawer cabinet with 4 colourful drawers (green, yellow, blue, red) in a black mosaic-textured frame. Ideal for offices, bedrooms, and educational institutions.", specs: {} },
  { id: "kitchen-27", name: "4-Drawer Vibrant Plastic Drawer Rack", category: "home-storage", image: "/products/kitchen/kitchen-(27).jpeg", desc: "Slim plastic drawer rack with 4 bright individual drawers (yellow, lime green, pink, purple) on a white frame. Playful, vibrant design well-suited for children's rooms and retail gifting.", specs: {} },
  { id: "kitchen-18", name: "Collapsible Telescoping Step Stool (Red & Black)", category: "home-storage", image: "/products/kitchen/kitchen-(18).jpeg", desc: "Tall cylindrical collapsible step stool with a black ribbed accordion body and a bold red top and base. Compact when folded — practical for commercial kitchens, warehouses, and institutional supply.", specs: {} },
  { id: "kitchen-21", name: "Portable Collapsible Step Stool (Blue)", category: "home-storage", image: "/products/kitchen/kitchen-(21).jpeg", desc: "Cylindrical foldable telescoping step stool with a black lattice accordion body and a bright blue round seat. Lightweight and portable — ideal for retail and institutional environments.", specs: {} },
  { id: "kitchen-23", name: "Foldable Heavy-Duty Step Stool (Green & Blue)", category: "home-storage", image: "/products/kitchen/kitchen-(23).jpeg", desc: "Large folding plastic step stool in bright green with blue side panels and hinged collapsible legs. 18\" height — suitable for commercial kitchens, warehouses, and institutional supply orders.", specs: {} },
];

const CATEGORIES = [
  { id: "all", name: "All Products" },
  { id: "travel-mugs", name: "Travel Mugs" },
  { id: "vacuum-flasks", name: "Vacuum Flasks" },
  { id: "sports-bottles", name: "Sports Bottles" },
  { id: "oem", name: "Custom OEM" },
  { id: "drinkware", name: "Drinkware" },
  { id: "lunch-boxes", name: "Lunch Boxes" },
  { id: "food-storage", name: "Food Storage" },
  { id: "kitchen-accessories", name: "Kitchen Accessories" },
  { id: "home-storage", name: "Home Storage" }
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [previewProduct, setPreviewProduct] = useState<typeof PRODUCTS_DATA[0] | null>(null);

  // Filter products inline during rendering
  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });



  // Handle direct hash navigation if user clicks a category from homepage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (hash && CATEGORIES.some((c) => c.id === hash)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setActiveCategory(hash);
      }
    }
  }, []);

  const handleOpenQuote = (productName: string) => {
    setSelectedProduct(productName);
    setPreviewProduct(null);
    setIsQuoteOpen(true);
  };

  const CATEGORY_LABELS: Record<string, string> = {
    "travel-mugs": "Travel Mug",
    "vacuum-flasks": "Vacuum Flask",
    "sports-bottles": "Sports Bottle",
    "oem": "OEM Sourcing",
    "drinkware": "Drinkware",
    "lunch-boxes": "Lunch Box",
    "food-storage": "Food Storage",
    "kitchen-accessories": "Kitchen",
    "home-storage": "Home Storage",
  };

  return (
    <div className="bg-white min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
            PREMIUM KITCHENWARE
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Explore Our Product Collection
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Discover premium-quality kitchenware products manufactured for bulk orders. We offer durable, stylish, and reliable solutions for wholesalers, distributors, retailers, hotels, restaurants, and corporate buyers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="/ortex-catalogue-01.pdf"
              download="Ortex_Product_Catalog.pdf"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark bg-primary-light/60 hover:bg-primary-light px-4 py-2.5 rounded-full transition-colors cursor-pointer shadow-sm hover:shadow"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Product Catalog</span>
            </a>
            <a
              href="/10-ortex-lunch-box-with-price.pdf"
              download="10_Ortex_Lunch_Box_With_Price.pdf"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark bg-primary-light/60 hover:bg-primary-light px-4 py-2.5 rounded-full transition-colors cursor-pointer shadow-sm hover:shadow"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Lunch Box Price List</span>
            </a>
          </div>
        </div>

        {/* Filter & Search Bar Area */}
        <div className="bg-slate-50 border border-slate-100 p-4 md:p-6 rounded-2xl shadow-sm mb-10 space-y-4">
          {/* Search Box */}
          <div className="relative w-full md:w-[340px]">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-slate-800 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
          {/* Categories — wrapping grid */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  window.location.hash = cat.id === "all" ? "" : cat.id;
                }}
                className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-slate-600 hover:text-primary hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.08)" }}
                  key={product.id}
                  className="bg-white border border-slate-100/80 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full group cursor-pointer transition-all duration-300"
                  onClick={() => setPreviewProduct(product)}
                >
                  {/* Image Container */}
                  <div className="relative h-56 bg-slate-50 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Zoom hint */}
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-all duration-300 flex items-center justify-center">
                      <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                        {product.desc}
                      </p>
                    </div>

                    {/* Button */}
                    <button
                      onClick={(e) => { e.stopPropagation(); handleOpenQuote(product.name); }}
                      className="w-full py-2.5 bg-white border border-primary text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-slate-50 border border-slate-100 rounded-2xl max-w-md mx-auto"
            >
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No specifications found</h3>
              <p className="text-xs text-slate-500 mt-1 px-4">
                We couldn&apos;t find any products matching your query. Please clear your search filter or select another category.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} selectedProduct={selectedProduct} />

      {/* Product Preview Lightbox */}
      <AnimatePresence>
        {previewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setPreviewProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-2xl w-full flex flex-col max-h-[92vh]"
            >
              {/* Image Panel */}
              <div className="relative w-full bg-slate-100" style={{ minHeight: "60vh" }}>
                <Image
                  src={previewProduct.image}
                  alt={previewProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-4"
                />

                <div className="absolute top-3 right-3">
                  <button
                    onClick={() => setPreviewProduct(null)}
                    className="p-2 rounded-full bg-white/90 hover:bg-white shadow-md transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4 text-slate-700" />
                  </button>
                </div>
              </div>

              {/* Info Panel */}
              <div className="p-6 border-t border-slate-100 bg-white">
                <h2 className="text-lg font-extrabold text-slate-900 leading-snug mb-1">
                  {previewProduct.name}
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                  {previewProduct.desc}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleOpenQuote(previewProduct.name)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPreviewProduct(null)}
                    className="flex-1 py-3 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
