"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, HelpCircle, X, ZoomIn, ArrowRight, Download } from "lucide-react";
import dynamic from "next/dynamic";
const QuoteModal = dynamic(() => import("@/components/QuoteModal"), { ssr: false });

// EASY IMAGE REPLACEMENT: Replace these Unsplash URLs with your own product photo URLs.
const PRODUCTS_DATA = [
  {
    id: "kitchen-2",
    name: "Ortex Brown Drawer (5 Layer)",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(2).jpeg",
    desc: "Premium multi-layer modular drawer cabinet. Durable plastic structure ideal for home, office, and kitchen organization.",
    specs: {"pages":"3 of 40","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-3",
    name: "Ortex Brown Multi Drawer",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(3).jpeg",
    desc: "Multi-layered storage rack with individual drawers. Excellent space-saving solution with a modern brown finish.",
    specs: {"pages":"4 of 40","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-4",
    name: "Ortex A4 Size Drawer",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(4).jpeg",
    desc: "Compact vertical desk drawer organizer for documents, stationery, and small office accessories.",
    specs: {"pages":"5 of 40","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-5",
    name: "Ortex Stone Gray Drawer (Multi-Color)",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(5).jpeg",
    desc: "Modular cabinet with stone-textured drawer panels in vibrant multi-colors. Durable and stylish.",
    specs: {"pages":"6 of 40","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-6",
    name: "Ortex Brown Cream Drawer",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(6).jpeg",
    desc: "Double-tone brown and cream drawer cabinet. Premium finish for home storage and organization.",
    specs: {"pages":"7 of 40","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-7",
    name: "Ortex Black & White Drawer",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(7).jpeg",
    desc: "Classic black and white modular drawer chest. Sleek design for bedroom, office, and living spaces.",
    specs: {"pages":"8 of 40","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-8",
    name: "Little Champ Study Table (Big Size)",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(8).jpeg",
    desc: "Durable kids study table. Spacious surface area with built-in utility compartments. Master pack contains 12 pcs.",
    specs: {"pages":"9 of 40","size":"60 x 82 x 33 cm","masterPack":"12 pcs"}
  },
  {
    id: "kitchen-9",
    name: "Ortex Bucket Mop (Steel Jali / Plastic Jali)",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(9).jpeg",
    desc: "Premium spin bucket mop with a heavy-duty wringer. Easy-to-use manual spin mechanism for dry/wet use.",
    specs: {"pages":"10 of 40","masterPack":"18 pcs"}
  },
  {
    id: "kitchen-10",
    name: "Ortex Folding Stool (Multiple Sizes)",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(10).jpeg",
    desc: "Picnic and home folding stool available in 7, 12, and 18-inch variants. Picnic Round and Picnic Square designs.",
    specs: {"pages":"11 of 40","masterPack":"30-68 pcs"}
  },
  {
    id: "kitchen-11",
    name: "Ortex Dori Chopper (450ml / 1000ml)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(11).jpeg",
    desc: "Manual pull-string food chopper. Fast, efficient chopping for vegetables, herbs, and nuts. Square and round versions.",
    specs: {"pages":"12 of 40","capacities":"450ml, 1000ml, 600ml, 1100ml"}
  },
  {
    id: "kitchen-12",
    name: "Ortex Push Chopper Square (650ml / 1150ml)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(12).jpeg",
    desc: "Premium manual press-down chopper. Dual-action blades for quick vegetable prep. Master pack contains 144-216 pcs.",
    specs: {"pages":"13 of 40","capacity":"650ml / 1150ml"}
  },
  {
    id: "kitchen-13",
    name: "Ortex Push Chopper Round (500ml / 1000ml)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(13).jpeg",
    desc: "Classic round push chopper with an ergonomic plunger. Easy cleaning and storage.",
    specs: {"pages":"14 of 40","capacity":"500ml / 1000ml"}
  },
  {
    id: "kitchen-14",
    name: "Ortex Square Chopper (750ml / 1100ml / 1200ml)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(14).jpeg",
    desc: "Large capacity manual food chopper with stainless steel blades and anti-skid base.",
    specs: {"pages":"15 of 40","capacity":"750ml / 1100ml / 1200ml"}
  },
  {
    id: "kitchen-20",
    name: "Ortex Masala Box Series (Revolving / Square / Round)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(20).jpeg",
    desc: "Revolving spice organizer with individual cups. Rajwadi, Square, and Round designs with transparent lids.",
    specs: {"pages":"21 of 40","design":"Revolving / Square / Round / Rajwadi"}
  },
  {
    id: "kitchen-21",
    name: "Ortex Marvela Dry Fruit Box",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(21).jpeg",
    desc: "Premium dry fruit serving tray. Marvela Square, Marvela Round, and Rajwadi jar set configurations.",
    specs: {"pages":"22 of 40","options":"Marvela Square / Marvela Round / Rajwadi Jar"}
  },
  {
    id: "kitchen-27",
    name: "Ortex Veg. Cutter & Nicer Dicer (13 in 1)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(27).jpeg",
    desc: "All-in-one vegetable dicer, slicer, and mandoline. Knife cutter, wooden mesar, and 2-in-1 veg cutters.",
    specs: {"pages":"28 of 40","features":"13-in-1 Nicer Dicer, Grater, Slicer"}
  },
  {
    id: "kitchen-29",
    name: "Ortex Oil Pump (Steel / Plastic) & Apple Cutter",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(29).jpeg",
    desc: "Heavy-duty steel/plastic oil siphon pump and high-grade plastic apple corer/slicer tool.",
    specs: {"pages":"30 of 40","masterPack":"216-324 pcs"}
  },
  {
    id: "kitchen-32",
    name: "Ortex Potato Chipser & Chilli Cutter",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(32).jpeg",
    desc: "Commercial-grade potato french fry cutter and premium dry fruit/chilli mincer tools.",
    specs: {"pages":"33 of 40","tools":"Potato Chipser, Dry Fruit Cutter, Chilli Cutter"}
  },
  {
    id: "kitchen-36",
    name: "Ortex Oil Dispenser Series (Indie / Silk / Regular)",
    category: "kitchen-accessories",
    image: "/products/kitchen/kitchen-(36).jpeg",
    desc: "High-quality oil and liquid pourer bottle with an airtight flip lid. Indie and Silk designs available.",
    specs: {"pages":"37 of 40","capacity":"500ml / 650ml / 1000ml"}
  },
  {
    id: "kitchen-15",
    name: "Ortex Bento & Baby Lunch Box Series",
    category: "lunch-boxes",
    image: "/products/kitchen/kitchen-(15).jpeg",
    desc: "Leakproof multi-compartment lunch box. Includes Bento, Baby, Divine, and Ben Duck designs.",
    specs: {"pages":"16 of 40","types":"Bento / The Lunch Box / Baby / Divine / Ben Duck"}
  },
  {
    id: "kitchen-16",
    name: "Ortex Tasty & Tokyo Lunch Box Series",
    category: "lunch-boxes",
    image: "/products/kitchen/kitchen-(16).jpeg",
    desc: "Durable school and office bento box. Tasty, Tokyo, and Quick Bite lunch box configurations.",
    specs: {"pages":"17 of 40","capacity":"900ml / 1200ml"}
  },
  {
    id: "kitchen-17",
    name: "Ortex Double Decor Yummy Lunch Box Set",
    category: "lunch-boxes",
    image: "/products/kitchen/kitchen-(17).jpeg",
    desc: "Two-tier lunch box with insulated layer. Includes Tiffin Round/Capsule bag and heavy tiffin boxes.",
    specs: {"pages":"18 of 40","options":"Yummy Double Decor / Capsule Bag / Round Bag"}
  },
  {
    id: "kitchen-18",
    name: "Ortex Easy Lunch Box (Steel Inner) & Buddy Lunch Box",
    category: "lunch-boxes",
    image: "/products/kitchen/kitchen-(18).jpeg",
    desc: "Hygiene-first lunch box with a stainless steel inner tray and airtight lock. Buddy, Classy, and Spicey Bite options.",
    specs: {"pages":"19 of 40","models":"Easy Steel / Buddy / Classy / Spicey Bite"}
  },
  {
    id: "kitchen-19",
    name: "Ortex Canva (2 Layer) & Steelo Lunch Box Series",
    category: "lunch-boxes",
    image: "/products/kitchen/kitchen-(19).jpeg",
    desc: "Double-layer lunch box with insulated carry bag. Steelo and Tokyo Steel lunch box models.",
    specs: {"pages":"20 of 40","designs":"Canva 2 Layer / Tokyo Steel / Steelo / Super"}
  },
  {
    id: "kitchen-33",
    name: "Ortex Food Container & Orion Container Series",
    category: "food-storage",
    image: "/products/kitchen/kitchen-(33).jpeg",
    desc: "Food storage canisters with airtight lock lids. Orion Container 2 pcs / 3 pcs combos (500ml, 1000ml).",
    specs: {"pages":"34 of 40","capacity":"500ml / 800ml / 1000ml / 1600ml"}
  },
  {
    id: "kitchen-34",
    name: "Ortex Lock & Seal & Feelfresh Container Set",
    category: "food-storage",
    image: "/products/kitchen/kitchen-(34).jpeg",
    desc: "4-way leakproof lock containers. Feelfresh 3-piece sets and 4-section square containers.",
    specs: {"pages":"35 of 40","sets":"Lock & Seal 2/3 pcs, Feelfresh 3 pcs"}
  },
  {
    id: "kitchen-35",
    name: "Ortex Kitkat Container Set & Jelly Bottle",
    category: "food-storage",
    image: "/products/kitchen/kitchen-(35).jpeg",
    desc: "Ribbed dry food storage containers (600ml, 1100ml) and transparent Jelly water bottles.",
    specs: {"pages":"36 of 40","quantity":"2 pcs / 4 pcs sets"}
  },
  {
    id: "kitchen-22",
    name: "Ortex Insulated Coffee Mug Series (300ml / 200ml)",
    category: "travel-mugs",
    image: "/products/kitchen/kitchen-(22).jpeg",
    desc: "Double-walled coffee mugs. Includes Coffee Mug Happy, Coffee Mug Pop, and Maggie Bowls.",
    specs: {"pages":"23 of 40","capacity":"200ml / 300ml"}
  },
  {
    id: "kitchen-23",
    name: "Ortex Aqua Jug (Nion / Reflect / Mocktail)",
    category: "vacuum-flasks",
    image: "/products/kitchen/kitchen-(23).jpeg",
    desc: "Large capacity plastic serving jug (1800ml/2000ml). Nion, Reflect, Mocktail Square, and Carnival Round.",
    specs: {"pages":"24 of 40","capacity":"1800ml / 2000ml"}
  },
  {
    id: "kitchen-24",
    name: "Ortex Insulated Water Jug Series",
    category: "vacuum-flasks",
    image: "/products/kitchen/kitchen-(24).jpeg",
    desc: "High-retention thermal water jug with dispenser tap and carry handle. Keeps drinks cold for 12 hours.",
    specs: {"pages":"25 of 40","capacity":"2.5L / 4L / 5.5L / 7.5L / 18L"}
  },
  {
    id: "kitchen-25",
    name: "Ortex Insulated Water Bottle Series",
    category: "sports-bottles",
    image: "/products/kitchen/kitchen-(25).jpeg",
    desc: "Durable double-walled sports flask. Condensation-free powder-coated surface.",
    specs: {"pages":"26 of 40","capacity":"500ml / 1000ml / 1100ml / 1400ml / 1700ml"}
  },
  {
    id: "kitchen-1",
    name: "Ortex Premium Manual Juicer",
    category: "drinkware",
    image: "/products/kitchen/kitchen-(1).jpeg",
    desc: "Made of high-quality plastic and stainless steel. Does not require electricity. Detachable parts for easy manual wash.",
    specs: {"pages":"2 of 40","power":"None (Manual)","masterPack":"48 pcs"}
  },
  {
    id: "kitchen-30",
    name: "Ortex Nano Juicer & Vibration Pad",
    category: "drinkware",
    image: "/products/kitchen/kitchen-(30).jpeg",
    desc: "Compact manual juice extractor and shock-absorbing non-slip washing machine vibration pads.",
    specs: {"pages":"31 of 40","options":"Nano Juicer / Aluminum Juicer / Vibration Pad"}
  },
  {
    id: "kitchen-31",
    name: "Ortex Gas Trolley & Hand Blender",
    category: "drinkware",
    image: "/products/kitchen/kitchen-(31).jpeg",
    desc: "Heavy-duty gas cylinder trolley wheels and manual gear-operated hand food blender.",
    specs: {"pages":"32 of 40","options":"Square Trolley / Round Trolley / Manual Blender"}
  },
  {
    id: "kitchen-26",
    name: "Ortex Soap & Liquid Dispenser (Cleanwave)",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(26).jpeg",
    desc: "Multi-purpose liquid dispenser with built-in sponge holder. Diamond dishwasher, 3-in-1, and 2-in-1 models.",
    specs: {"pages":"27 of 40","types":"Cleanwave / Diamond / 3-in-1 / 2-in-1"}
  },
  {
    id: "kitchen-28",
    name: "Ortex Matka Stand & Cleaning Wiper",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(28).jpeg",
    desc: "Heavy-duty clay pot (Matka) stand and dynamic cleaning floor wiper. Ring, Heavy, and Unique matka stands.",
    specs: {"pages":"29 of 40","items":"Matka Stand (Handi/Heavy/Unique), Floor Wiper"}
  },
  {
    id: "kitchen-37",
    name: "Ortex Folding Clothe Stand Series",
    category: "home-storage",
    image: "/products/kitchen/kitchen-(37).jpeg",
    desc: "Folding laundry stands in plastic and stainless steel. Umbrella and regular multi-tier designs.",
    specs: {"pages":"38 of 40","materials":"Stainless Steel & Premium Plastic"}
  },
  {
    id: "oem-engraved-flask",
    name: "Laser-Engraved Corporate Gift Ware",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.46.23.jpeg",
    desc: "Premium B2B corporate gifting collections. Fiber laser engraving for sharp, permanent logos and brand text.",
    specs: {"minOrder":"500 pcs","method":"Fiber Laser Engraving","formats":"AI / CAD / PDF"}
  },
  {
    id: "oem-powder-mug",
    name: "Custom Colored Plastics & Steel Moldings",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.47.17.jpeg",
    desc: "Custom color injection moldings and powder coatings matched exactly to corporate Pantone shades.",
    specs: {"minOrder":"1000 pcs","customization":"Pantone Color Match","coating":"Duracoat Powder"}
  },
  {
    id: "oem-logo-bottle",
    name: "Custom Embossed Plastic & Metal Ware",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.47.20.jpeg",
    desc: "OEM custom tooling to emboss brand emblems directly into plastic and metal molds.",
    specs: {"minOrder":"2000 pcs","tooling":"Custom Mold Tooling","design":"CAD Blueprints Provided"}
  },
  {
    id: "oem-promo-tumbler",
    name: "Bespoke Branding & Package Gifting",
    category: "oem",
    image: "/products/WhatsApp Image 2025-12-30 at 15.47.21.jpeg",
    desc: "Complete private labeling and retail packaging solutions (custom printed gift cylinders and boxes).",
    specs: {"minOrder":"1000 pcs","packaging":"Rigid Cardboard Tubes","codes":"UPC / EAN Printing"}
  },
  {
    id: "new-prod-1784528728478-0",
    name: "1l Steel Bottle",
    category: "sports-bottles",
    image: "/products/1L Steel bottle.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"1L Steel bottle.png"}
  },
  {
    id: "new-prod-1784528728478-1",
    name: "3 Compartment Lunch Box",
    category: "lunch-boxes",
    image: "/products/3 compartment lunch box.png",
    desc: "Leak-proof multi-compartment lunch box. Keeps meals fresh and secure for office, school, or travel. Durable locking clips.",
    specs: {"source":"New Catalog Upload","filename":"3 compartment lunch box.png"}
  },
  {
    id: "new-prod-1784528728478-2",
    name: "3 Compartment Plastic Lunch Box",
    category: "lunch-boxes",
    image: "/products/3 compartment plastic lunch box.png",
    desc: "Leak-proof multi-compartment lunch box. Keeps meals fresh and secure for office, school, or travel. Durable locking clips.",
    specs: {"source":"New Catalog Upload","filename":"3 compartment plastic lunch box.png"}
  },
  {
    id: "new-prod-1784528728479-3",
    name: "5 Set Lunch Box",
    category: "lunch-boxes",
    image: "/products/5 set lunch box.png",
    desc: "Leak-proof multi-compartment lunch box. Keeps meals fresh and secure for office, school, or travel. Durable locking clips.",
    specs: {"source":"New Catalog Upload","filename":"5 set lunch box.png"}
  },
  {
    id: "new-prod-1784528728479-4",
    name: "5 Set Lunch Box2",
    category: "lunch-boxes",
    image: "/products/5 set lunch box2.png",
    desc: "Leak-proof multi-compartment lunch box. Keeps meals fresh and secure for office, school, or travel. Durable locking clips.",
    specs: {"source":"New Catalog Upload","filename":"5 set lunch box2.png"}
  },
  {
    id: "new-prod-1784528728479-5",
    name: "HelloDream Tritan Sports Water Bottle",
    category: "sports-bottles",
    image: "/products/ChatGPT Image Mar 3, 2026, 09_37_14 PM.png",
    desc: "Premium Tritan sports water bottle with measurement markings, leakproof cap and carry loop.",
    specs: {"source":"New Catalog Upload","filename":"ChatGPT Image Mar 3, 2026, 09_37_14 PM.png"}
  },
  {
    id: "new-prod-1784528728479-6",
    name: "Circular Water Bottle",
    category: "sports-bottles",
    image: "/products/Circular Water Bottle.jpg",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Circular Water Bottle.jpg"}
  },
  {
    id: "new-prod-1784528728479-7",
    name: "Coffe Mug",
    category: "travel-mugs",
    image: "/products/Coffe mug.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Coffe mug.png"}
  },
  {
    id: "new-prod-1784528728479-8",
    name: "Coffee Mug 300ml",
    category: "travel-mugs",
    image: "/products/Coffee Mug 300ml.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Coffee Mug 300ml.png"}
  },
  {
    id: "new-prod-1784528728479-9",
    name: "Coffee Mug 400ml With Lid",
    category: "travel-mugs",
    image: "/products/coffee mug 400ml with lid.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"coffee mug 400ml with lid.png"}
  },
  {
    id: "new-prod-1784528728479-10",
    name: "Coffee Mug With Lid",
    category: "travel-mugs",
    image: "/products/cOFFEE MUG WITH LID.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"cOFFEE MUG WITH LID.png"}
  },
  {
    id: "new-prod-1784528728479-11",
    name: "Coffee Mug3",
    category: "travel-mugs",
    image: "/products/coffee mug3.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"coffee mug3.png"}
  },
  {
    id: "new-prod-1784528728479-12",
    name: "Coffee Mug4",
    category: "travel-mugs",
    image: "/products/Coffee mug4.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Coffee mug4.png"}
  },
  {
    id: "new-prod-1784528728479-13",
    name: "Coffee Mug5",
    category: "travel-mugs",
    image: "/products/Coffee mug5.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Coffee mug5.png"}
  },
  {
    id: "new-prod-1784528728479-14",
    name: "Coffee Mug6",
    category: "travel-mugs",
    image: "/products/Coffee mug6.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Coffee mug6.png"}
  },
  {
    id: "new-prod-1784528728479-15",
    name: "Cool And Cool 1000ml Red And Black Water Bottle",
    category: "sports-bottles",
    image: "/products/Cool and Cool 1000ml red and black water bottle.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Cool and Cool 1000ml red and black water bottle.png"}
  },
  {
    id: "new-prod-1784528728479-16",
    name: "Cool And Cool 1000ml Water Bottle",
    category: "sports-bottles",
    image: "/products/Cool and Cool 1000ml water bottle.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Cool and Cool 1000ml water bottle.png"}
  },
  {
    id: "new-prod-1784528728479-17",
    name: "Cool And Cool Water Bottle 500ml",
    category: "sports-bottles",
    image: "/products/Cool and cool water bottle 500ml.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Cool and cool water bottle 500ml.png"}
  },
  {
    id: "new-prod-1784528728479-18",
    name: "Cool Water Bottle 1000ml Mehroon",
    category: "sports-bottles",
    image: "/products/cool water bottle 1000ml mehroon.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"cool water bottle 1000ml mehroon.png"}
  },
  {
    id: "new-prod-1784528728479-19",
    name: "Dimond Water Bottle",
    category: "sports-bottles",
    image: "/products/Dimond Water Bottle.jpg",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Dimond Water Bottle.jpg"}
  },
  {
    id: "new-prod-1784528728479-20",
    name: "Dry Fruit Container",
    category: "food-storage",
    image: "/products/dry fruit container.png",
    desc: "Airtight food storage container. Stackable, space-saving nested design to keep dry goods fresh and pantry organized.",
    specs: {"source":"New Catalog Upload","filename":"dry fruit container.png"}
  },
  {
    id: "new-prod-1784528728479-21",
    name: "Glass",
    category: "travel-mugs",
    image: "/products/Glass.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Glass.png"}
  },
  {
    id: "new-prod-1784528728479-22",
    name: "Gym Water Bottle",
    category: "sports-bottles",
    image: "/products/Gym water bottle.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Gym water bottle.png"}
  },
  {
    id: "new-prod-1784528728479-23",
    name: "Jug2",
    category: "vacuum-flasks",
    image: "/products/jUG2.png",
    desc: "High-retention thermal water flask / jug. Features premium insulation to keep beverages hot or cold for hours.",
    specs: {"source":"New Catalog Upload","filename":"jUG2.png"}
  },
  {
    id: "new-prod-1784528728479-24",
    name: "Jug4",
    category: "vacuum-flasks",
    image: "/products/Jug4.png",
    desc: "High-retention thermal water flask / jug. Features premium insulation to keep beverages hot or cold for hours.",
    specs: {"source":"New Catalog Upload","filename":"Jug4.png"}
  },
  {
    id: "new-prod-1784528728480-25",
    name: "Kids Water Bottle",
    category: "sports-bottles",
    image: "/products/kids water bottle.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"kids water bottle.png"}
  },
  {
    id: "new-prod-1784528728480-26",
    name: "Lunch Box With Water Bottle",
    category: "sports-bottles",
    image: "/products/Lunch box with water bottle.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Lunch box with water bottle.png"}
  },
  {
    id: "new-prod-1784528728480-27",
    name: "Lunch Box With Water Bottle2",
    category: "sports-bottles",
    image: "/products/Lunch box with water bottle2.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Lunch box with water bottle2.png"}
  },
  {
    id: "new-prod-1784528728480-28",
    name: "Lunch Box With Water Bottle3",
    category: "sports-bottles",
    image: "/products/lunch box with water bottle3.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"lunch box with water bottle3.png"}
  },
  {
    id: "new-prod-1784528728480-29",
    name: "Lunch Box1",
    category: "lunch-boxes",
    image: "/products/Lunch Box1.png",
    desc: "Leak-proof multi-compartment lunch box. Keeps meals fresh and secure for office, school, or travel. Durable locking clips.",
    specs: {"source":"New Catalog Upload","filename":"Lunch Box1.png"}
  },
  {
    id: "new-prod-1784528728480-30",
    name: "Modern Shoes Rack",
    category: "home-storage",
    image: "/products/modern shoes rack.png",
    desc: "Multi-purpose home and office organization utility. Durable structure built for reliable storage and clean space organization.",
    specs: {"source":"New Catalog Upload","filename":"modern shoes rack.png"}
  },
  {
    id: "new-prod-1784528728480-31",
    name: "Motivational Water Bottle 6",
    category: "sports-bottles",
    image: "/products/Motivational water bottle 6.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Motivational water bottle 6.png"}
  },
  {
    id: "new-prod-1784528728480-32",
    name: "Motivational Water Bottle2",
    category: "sports-bottles",
    image: "/products/Motivational water bottle2.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Motivational water bottle2.png"}
  },
  {
    id: "new-prod-1784528728480-33",
    name: "Mug3",
    category: "travel-mugs",
    image: "/products/Mug3.png",
    desc: "Premium B2B travel cup / coffee mug. Built from high-quality food-grade materials. Elegant design suited for corporate branding and wholesale supply.",
    specs: {"source":"New Catalog Upload","filename":"Mug3.png"}
  },
  {
    id: "new-prod-1784528728480-34",
    name: "Oil Dispenser",
    category: "home-storage",
    image: "/products/Oil Dispenser.png",
    desc: "Multi-purpose home and office organization utility. Durable structure built for reliable storage and clean space organization.",
    specs: {"source":"New Catalog Upload","filename":"Oil Dispenser.png"}
  },
  {
    id: "new-prod-1784528728480-35",
    name: "Round Frosty Water Bottle",
    category: "sports-bottles",
    image: "/products/Round Frosty Water Bottle.jpg",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Round Frosty Water Bottle.jpg"}
  },
  {
    id: "new-prod-1784528728480-36",
    name: "Set Of 2 Container 1200ml",
    category: "food-storage",
    image: "/products/Set of 2 container 1200ml.png",
    desc: "Airtight food storage container. Stackable, space-saving nested design to keep dry goods fresh and pantry organized.",
    specs: {"source":"New Catalog Upload","filename":"Set of 2 container 1200ml.png"}
  },
  {
    id: "new-prod-1784528728480-37",
    name: "Set Of 2 Transparent Container",
    category: "food-storage",
    image: "/products/SET OF 2 Transparent container.png",
    desc: "Airtight food storage container. Stackable, space-saving nested design to keep dry goods fresh and pantry organized.",
    specs: {"source":"New Catalog Upload","filename":"SET OF 2 Transparent container.png"}
  },
  {
    id: "new-prod-1784528728480-38",
    name: "Set Of 3 Container",
    category: "food-storage",
    image: "/products/set of 3 container.png",
    desc: "Airtight food storage container. Stackable, space-saving nested design to keep dry goods fresh and pantry organized.",
    specs: {"source":"New Catalog Upload","filename":"set of 3 container.png"}
  },
  {
    id: "new-prod-1784528728480-39",
    name: "Set Of 3 Transparent Container 1200ml",
    category: "food-storage",
    image: "/products/Set of 3 transparent container 1200ml.png",
    desc: "Airtight food storage container. Stackable, space-saving nested design to keep dry goods fresh and pantry organized.",
    specs: {"source":"New Catalog Upload","filename":"Set of 3 transparent container 1200ml.png"}
  },
  {
    id: "new-prod-1784528728480-40",
    name: "Square Water Bottle1",
    category: "sports-bottles",
    image: "/products/Square Water bottle1.jpeg",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Square Water bottle1.jpeg"}
  },
  {
    id: "new-prod-1784528728480-41",
    name: "Storage 4compartment",
    category: "food-storage",
    image: "/products/Storage 4compartment.png",
    desc: "Airtight food storage container. Stackable, space-saving nested design to keep dry goods fresh and pantry organized.",
    specs: {"source":"New Catalog Upload","filename":"Storage 4compartment.png"}
  },
  {
    id: "new-prod-1784528728480-42",
    name: "Untitled",
    category: "kitchen-accessories",
    image: "/products/Untitled.jpg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"Untitled.jpg"}
  },
  {
    id: "new-prod-1784528728480-43",
    name: "Water Bottle11",
    category: "sports-bottles",
    image: "/products/water bottle11.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"water bottle11.png"}
  },
  {
    id: "new-prod-1784528728480-44",
    name: "Water Bottle2",
    category: "sports-bottles",
    image: "/products/Water bottle2.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"Water bottle2.png"}
  },
  {
    id: "new-prod-1784528728480-45",
    name: "Water Bottle3",
    category: "sports-bottles",
    image: "/products/water bottle3.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"water bottle3.png"}
  },
  {
    id: "new-prod-1784528728481-46",
    name: "Water Bottle4",
    category: "sports-bottles",
    image: "/products/water bottle4.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"water bottle4.png"}
  },
  {
    id: "new-prod-1784528728481-47",
    name: "Water Bottle8",
    category: "sports-bottles",
    image: "/products/water bottle8.png",
    desc: "Heavy-duty hydration sports bottle. Condensation-free outer wall, durable build, leak-proof cap. Perfect for gym, office, or retail sale.",
    specs: {"source":"New Catalog Upload","filename":"water bottle8.png"}
  },
  {
    id: "new-prod-1784528728481-48",
    name: "Water Dispensor",
    category: "home-storage",
    image: "/products/water dispensor.png",
    desc: "Multi-purpose home and office organization utility. Durable structure built for reliable storage and clean space organization.",
    specs: {"source":"New Catalog Upload","filename":"water dispensor.png"}
  },
  {
    id: "new-prod-1784528728481-49",
    name: "Ortex Swift manual Dori Chopper",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.20 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.20 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-50",
    name: "Ortex Turbo Press-Down Push Chopper",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.21 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.21 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-51",
    name: "Ortex SpinFit Revolving Masala Organizer",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.25 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.25 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-52",
    name: "Ortex Festive Marvela Dry Fruit Tray",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.29 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.29 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728482-53",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.29 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.29 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-54",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.30 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.30 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-55",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.31 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.31 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-56",
    name: "Ortex ChipMaster French Fry Potato Cutter",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.33 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.33 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-57",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.34 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.34 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728482-58",
    name: "Ortex SilkPour Leakproof Oil Bottle",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.34 PM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.34 PM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728482-59",
    name: "Ortex Clover Condiment Gifting Tray Set",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.34 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.34 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-60",
    name: "Ortex Rajwadi Antique Spiced Jar Set",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.35 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.35 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728482-61",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.35 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.35 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-62",
    name: "Ortex Swift manual Dori Chopper 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-19 at 12.00.37 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-19 at 12.00.37 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-63",
    name: "Ortex Turbo Press-Down Push Chopper 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 3.15.59 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 3.15.59 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-64",
    name: "Ortex SpinFit Revolving Masala Organizer 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 3.47.21 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 3.47.21 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-65",
    name: "Ortex Festive Marvela Dry Fruit Tray 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 3.47.32 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 3.47.32 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728482-66",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 3.47.32 PM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 3.47.32 PM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728482-67",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 3.47.32 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 3.47.32 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-68",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 3.47.33 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 3.47.33 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-69",
    name: "Ortex ChipMaster French Fry Potato Cutter 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 5.41.59 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 5.41.59 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-70",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 5.42.00 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 5.42.00 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728482-71",
    name: "Ortex SilkPour Leakproof Oil Bottle 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 5.42.01 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 5.42.01 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728482-72",
    name: "Ortex Clover Condiment Gifting Tray Set 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 5.42.01 PM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 5.42.01 PM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728483-73",
    name: "Ortex Rajwadi Antique Spiced Jar Set 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2025-12-30 at 5.42.03 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2025-12-30 at 5.42.03 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728483-74",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 2",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 10.01.34 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 10.01.34 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728483-75",
    name: "Ortex Swift manual Dori Chopper 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 10.01.34 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 10.01.34 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-76",
    name: "Ortex Turbo Press-Down Push Chopper 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 10.09.06 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 10.09.06 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-77",
    name: "Ortex SpinFit Revolving Masala Organizer 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 2.24.55 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 2.24.55 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-78",
    name: "Ortex Festive Marvela Dry Fruit Tray 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 2.25.20 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 2.25.20 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728483-79",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 2.25.20 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 2.25.20 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-80",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 2.44.52 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 2.44.52 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-81",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 2.50.32 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 2.50.32 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-82",
    name: "Ortex ChipMaster French Fry Potato Cutter 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 3.22.34 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 3.22.34 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-83",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 3.22.49 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 3.22.49 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-84",
    name: "Ortex SilkPour Leakproof Oil Bottle 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 3.22.57 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 3.22.57 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-85",
    name: "Ortex Clover Condiment Gifting Tray Set 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-09 at 3.23.18 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-09 at 3.23.18 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-86",
    name: "Ortex Rajwadi Antique Spiced Jar Set 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-16 at 12.06.12 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-16 at 12.06.12 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-87",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 3",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-16 at 12.32.39 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-16 at 12.32.39 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728483-88",
    name: "Ortex Swift manual Dori Chopper 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-16 at 12.32.39 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-16 at 12.32.39 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-89",
    name: "Ortex Turbo Press-Down Push Chopper 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-01-16 at 12.32.40 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-01-16 at 12.32.40 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-90",
    name: "Ortex SpinFit Revolving Masala Organizer 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.00.46 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.00.46 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728483-91",
    name: "Ortex Festive Marvela Dry Fruit Tray 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.00.48 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.00.48 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728483-92",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.00.48 AM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.00.48 AM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728483-93",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.00.48 AM (3).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.00.48 AM (3).jpeg"}
  },
  {
    id: "new-prod-1784528728484-94",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.00.49 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.00.49 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-95",
    name: "Ortex ChipMaster French Fry Potato Cutter 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.04 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.04 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-96",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.05 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.05 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-97",
    name: "Ortex SilkPour Leakproof Oil Bottle 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.07 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.07 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-98",
    name: "Ortex Clover Condiment Gifting Tray Set 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.08 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.08 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-99",
    name: "Ortex Rajwadi Antique Spiced Jar Set 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.09 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.09 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728484-100",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 4",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.09 AM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.09 AM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728484-101",
    name: "Ortex Swift manual Dori Chopper 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.09 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.09 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-102",
    name: "Ortex Turbo Press-Down Push Chopper 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.10 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.10 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728484-103",
    name: "Ortex SpinFit Revolving Masala Organizer 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.10 AM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.10 AM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728484-104",
    name: "Ortex Festive Marvela Dry Fruit Tray 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.10 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.10 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-105",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.11 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.11 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728484-106",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.11 AM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.11 AM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728484-107",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.11 AM (3).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.11 AM (3).jpeg"}
  },
  {
    id: "new-prod-1784528728484-108",
    name: "Ortex ChipMaster French Fry Potato Cutter 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.11 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.11 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-109",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.12 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.12 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728484-110",
    name: "Ortex SilkPour Leakproof Oil Bottle 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.12 AM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.12 AM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728484-111",
    name: "Ortex Clover Condiment Gifting Tray Set 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.12 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.12 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-112",
    name: "Ortex Rajwadi Antique Spiced Jar Set 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.03.14 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.03.14 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-113",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 5",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.26.56 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.26.56 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-114",
    name: "Ortex Swift manual Dori Chopper 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.42.21 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.42.21 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-115",
    name: "Ortex Turbo Press-Down Push Chopper 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 10.42.22 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 10.42.22 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-116",
    name: "Ortex SpinFit Revolving Masala Organizer 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 11.04.31 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 11.04.31 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728484-117",
    name: "Ortex Festive Marvela Dry Fruit Tray 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 11.04.32 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 11.04.32 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-118",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 11.14.44 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 11.14.44 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-119",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 12.10.44 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 12.10.44 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728485-120",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 12.10.44 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 12.10.44 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-121",
    name: "Ortex ChipMaster French Fry Potato Cutter 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-15 at 12.10.45 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-15 at 12.10.45 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-122",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 10.55.14 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 10.55.14 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728485-123",
    name: "Ortex SilkPour Leakproof Oil Bottle 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 10.55.14 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 10.55.14 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-124",
    name: "Ortex Clover Condiment Gifting Tray Set 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 10.55.15 AM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 10.55.15 AM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728485-125",
    name: "Ortex Rajwadi Antique Spiced Jar Set 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 10.55.15 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 10.55.15 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-126",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 6",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 10.55.16 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 10.55.16 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728485-127",
    name: "Ortex Swift manual Dori Chopper 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 10.55.16 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 10.55.16 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-128",
    name: "Ortex Turbo Press-Down Push Chopper 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 9.34.01 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 9.34.01 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728485-129",
    name: "Ortex SpinFit Revolving Masala Organizer 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 9.34.01 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 9.34.01 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-130",
    name: "Ortex Festive Marvela Dry Fruit Tray 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 9.34.02 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 9.34.02 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-131",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 9.34.03 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 9.34.03 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728485-132",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 9.34.03 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 9.34.03 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-133",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-16 at 9.34.04 AM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-16 at 9.34.04 AM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728485-134",
    name: "Ortex ChipMaster French Fry Potato Cutter 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-25 at 11.45.14 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-25 at 11.45.14 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-135",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-25 at 11.45.23 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-25 at 11.45.23 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-136",
    name: "Ortex SilkPour Leakproof Oil Bottle 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-25 at 11.45.30 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-25 at 11.45.30 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-137",
    name: "Ortex Clover Condiment Gifting Tray Set 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-25 at 11.45.39 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-25 at 11.45.39 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-138",
    name: "Ortex Rajwadi Antique Spiced Jar Set 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-25 at 11.45.48 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-25 at 11.45.48 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-139",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 7",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-25 at 11.46.21 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-25 at 11.46.21 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-140",
    name: "Ortex Swift manual Dori Chopper 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-26 at 4.41.34 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-26 at 4.41.34 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728485-141",
    name: "Ortex Turbo Press-Down Push Chopper 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-26 at 4.53.31 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-26 at 4.53.31 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-142",
    name: "Ortex SpinFit Revolving Masala Organizer 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-26 at 4.53.35 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-26 at 4.53.35 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-143",
    name: "Ortex Festive Marvela Dry Fruit Tray 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-02-26 at 5.25.20 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-02-26 at 5.25.20 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-144",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 10.08.50 AM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 10.08.50 AM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-145",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.08.04 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.08.04 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-146",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.08.05 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.08.05 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728486-147",
    name: "Ortex ChipMaster French Fry Potato Cutter 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.08.05 PM (2).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.08.05 PM (2).jpeg"}
  },
  {
    id: "new-prod-1784528728486-148",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.08.05 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.08.05 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-149",
    name: "Ortex SilkPour Leakproof Oil Bottle 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.08.07 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.08.07 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-150",
    name: "Ortex Clover Condiment Gifting Tray Set 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.09.37 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.09.37 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-151",
    name: "Ortex Rajwadi Antique Spiced Jar Set 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.09.50 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.09.50 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728486-152",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 8",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.09.55 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.09.55 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-153",
    name: "Ortex Swift manual Dori Chopper 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.09.56 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.09.56 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728486-154",
    name: "Ortex Turbo Press-Down Push Chopper 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.09.58 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.09.58 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728486-155",
    name: "Ortex SpinFit Revolving Masala Organizer 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.09.58 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.09.58 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-156",
    name: "Ortex Festive Marvela Dry Fruit Tray 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.19.57 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.19.57 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728486-157",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.19.58 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.19.58 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-158",
    name: "Ortex FlowControl Indie Oil Dispenser Bottle 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.32.52 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.32.52 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-159",
    name: "Ortex SiphonPro Steel Liquid Extraction Pump 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 12.59.54 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 12.59.54 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-160",
    name: "Ortex ChipMaster French Fry Potato Cutter 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.33 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.33 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728486-161",
    name: "Ortex ChilliMince Dry Fruit Mincer Tool 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.33 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.33 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-162",
    name: "Ortex SilkPour Leakproof Oil Bottle 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.34 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.34 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728486-163",
    name: "Ortex Clover Condiment Gifting Tray Set 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.35 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.35 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728487-164",
    name: "Ortex Rajwadi Antique Spiced Jar Set 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.36 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.36 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728487-165",
    name: "Ortex Vintage Canister Coffee Tea Sugar Set 9",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.36 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.36 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728487-166",
    name: "Ortex Swift manual Dori Chopper 10",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.37 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.37 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728487-167",
    name: "Ortex Turbo Press-Down Push Chopper 10",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.39 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.39 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728487-168",
    name: "Ortex SpinFit Revolving Masala Organizer 10",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.39 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.39 PM.jpeg"}
  },
  {
    id: "new-prod-1784528728487-169",
    name: "Ortex Festive Marvela Dry Fruit Tray 10",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.40 PM (1).jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.40 PM (1).jpeg"}
  },
  {
    id: "new-prod-1784528728487-170",
    name: "Ortex NicerSlice Multi Veg Cutter & Slicer 10",
    category: "kitchen-accessories",
    image: "/products/WhatsApp Image 2026-03-01 at 4.54.40 PM.jpeg",
    desc: "Manual kitchenware tool. Designed for efficient vegetable prep, chopping, cutting, or food serving. High-grade construction.",
    specs: {"source":"New Catalog Upload","filename":"WhatsApp Image 2026-03-01 at 4.54.40 PM.jpeg"}
  }
];;

const CATEGORIES = [
  { id: "all", name: "All Products" },
  { id: "home-storage", name: "Modular Drawers" },
  { id: "lunch-boxes", name: "Lunch Boxes" },
  { id: "food-storage", name: "Storage Containers" },
  { id: "kitchen-accessories", name: "Choppers & Cutters" },
  { id: "travel-mugs", name: "Coffee Mugs" },
  { id: "sports-bottles", name: "Water Bottles" },
  { id: "vacuum-flasks", name: "Water Jugs" },
  { id: "drinkware", name: "Juicers & Blenders" },
  { id: "oem", name: "Custom OEM" }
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
                      className="w-full py-2.5 bg-primary border border-primary text-white hover:bg-primary-dark hover:border-primary-dark rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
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
