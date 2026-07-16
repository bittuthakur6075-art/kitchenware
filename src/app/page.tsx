"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  Settings,
  ArrowRight,
  TrendingDown,
  FileCheck,
  Palette,
  Factory,
  Clock,
  CheckCircle2,
  Star,
  Package,
  Hotel,
  UtensilsCrossed,
  GraduationCap,
  Building2,
  Landmark,
  HeartPulse,
  Ship,
  Store,
  Warehouse,
  ChefHat,
  FileText,
  Download
} from "lucide-react";
import dynamic from "next/dynamic";
const QuoteModal = dynamic(() => import("@/components/QuoteModal"), { ssr: false });

export default function Home() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [dayOffset, setDayOffset] = useState(0);

  useEffect(() => {
    setDayOffset(Math.floor(Date.now() / (1000 * 60 * 60 * 24)));
  }, []);

  // Rotate featured category images daily using a deterministic day offset
  const featuredImages = useMemo<Record<string, string>>(() => {
    const travelMugsPool = [
      "/products/kitchen/kitchen-(1).jpeg",
      "/products/kitchen/kitchen-(2).jpeg",
      "/products/kitchen/kitchen-(17).jpeg",
      "/products/kitchen/kitchen-(15).jpeg",
      "/products/WhatsApp Image 2025-12-30 at 15.16.00 (1).jpeg",
      "/products/WhatsApp Image 2025-12-30 at 15.16.01 (1).jpeg"
    ];
    const flasksPool = [
      "/products/WhatsApp Image 2025-12-22 at 7.51.40 PM.jpeg",
      "/products/WhatsApp Image 2025-12-26 at 4.24.04 PM.jpeg"
    ];
    const sportsPool = [
      "/products/WhatsApp Image 2025-12-22 at 7.50.17 PM.jpeg",
      "/products/WhatsApp Image 2025-12-22 at 7.51.43 PM.jpeg",
      "/products/WhatsApp Image 2025-12-26 at 4.24.37 PM.jpeg"
    ];
    const oemPool = [
      "/products/WhatsApp Image 2025-12-30 at 15.46.23.jpeg",
      "/products/WhatsApp Image 2025-12-30 at 15.47.17.jpeg",
      "/products/WhatsApp Image 2025-12-30 at 15.47.20.jpeg",
      "/products/WhatsApp Image 2025-12-30 at 15.47.21.jpeg",
      "/products/kitchen/kitchen-(33).jpeg",
      "/products/kitchen/kitchen-(35).jpeg",
      "/products/kitchen/kitchen-(37).jpeg"
    ];
    const lunchBoxesPool = [
      "/products/kitchen/kitchen-(6).jpeg",
      "/products/kitchen/kitchen-(9).jpeg",
      "/products/kitchen/kitchen-(10).jpeg",
      "/products/kitchen/kitchen-(14).jpeg",
      "/products/kitchen/kitchen-(12).jpeg",
      "/products/kitchen/kitchen-(7).jpeg",
      "/products/kitchen/kitchen-(8).jpeg"
    ];
    const foodStoragePool = [
      "/products/kitchen/kitchen-(30).jpeg",
      "/products/kitchen/kitchen-(31).jpeg",
      "/products/kitchen/kitchen-(32).jpeg",
      "/products/kitchen/kitchen-(34).jpeg",
      "/products/kitchen/kitchen-(29).jpeg",
      "/products/kitchen/kitchen-(24).jpeg"
    ];
    const accessoriesPool = [
      "/products/kitchen/kitchen-(37).jpeg",
      "/products/kitchen/kitchen-(33).jpeg",
      "/products/kitchen/kitchen-(35).jpeg",
      "/products/kitchen/kitchen-(19).jpeg",
      "/products/kitchen/kitchen-(36).jpeg",
      "/products/kitchen/kitchen-(20).jpeg"
    ];
    const homeStoragePool = [
      "/products/kitchen/kitchen-(22).jpeg",
      "/products/kitchen/kitchen-(26).jpeg",
      "/products/kitchen/kitchen-(25).jpeg",
      "/products/kitchen/kitchen-(27).jpeg",
      "/products/kitchen/kitchen-(18).jpeg",
      "/products/kitchen/kitchen-(21).jpeg"
    ];
    return {
      "travel-mugs": travelMugsPool[dayOffset % travelMugsPool.length],
      "vacuum-flasks": flasksPool[dayOffset % flasksPool.length],
      "sports-bottles": sportsPool[dayOffset % sportsPool.length],
      "oem": oemPool[dayOffset % oemPool.length],
      "lunch-boxes": lunchBoxesPool[dayOffset % lunchBoxesPool.length],
      "food-storage": foodStoragePool[dayOffset % foodStoragePool.length],
      "kitchen-accessories": accessoriesPool[dayOffset % accessoriesPool.length],
      "home-storage": homeStoragePool[dayOffset % homeStoragePool.length],
    };
  }, [dayOffset]);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const stats = [
    { value: "500+", label: "Happy Clients" },
    { value: "1M+", label: "Products Delivered" },
    { value: "15+", label: "Years Experience" },
    { value: "100%", label: "Quality Guaranteed" }
  ];

  const categories = [
    {
      id: "travel-mugs",
      title: "Insulated Travel Mugs",
      desc: "Leakproof, double-walled travel tumblers and reusable office coffee mugs made with SUS 304 food-grade stainless steel.",
      img: "/products/WhatsApp Image 2025-12-22 at 7.26.58 PM.jpeg",
      slug: "/products#travel-mugs"
    },
    {
      id: "vacuum-flasks",
      title: "Vacuum Insulated Flasks",
      desc: "Classic double-walled thermal bottles offering hot and cold temperature retention for hours. condensation-free sleek surface.",
      img: "/products/WhatsApp Image 2025-12-22 at 7.51.40 PM.jpeg",
      slug: "/products#vacuum-flasks"
    },
    {
      id: "sports-bottles",
      title: "Rugged Sports Bottles",
      desc: "Heavy-duty outdoor and gym flasks featuring premium carrying straps, powder-coat finishes, and high impact resistance.",
      img: "/products/WhatsApp Image 2025-12-22 at 7.50.17 PM.jpeg",
      slug: "/products#sports-bottles"
    },
    {
      id: "oem",
      title: "Custom OEM Branding",
      desc: "Turnkey custom B2B production. Custom powder coating matching Pantone colors, laser logo engraving, and private label retail boxes.",
      img: "/products/WhatsApp Image 2025-12-30 at 15.46.23.jpeg",
      slug: "/products#oem"
    },
    {
      id: "lunch-boxes",
      title: "Lunch Boxes & Bento Kits",
      desc: "Leakproof, double-layer stainless steel and premium BPA-free plastic bento boxes with secure locks and custom compartments.",
      img: "/products/kitchen/kitchen-(6).jpeg",
      slug: "/products#lunch-boxes"
    },
    {
      id: "food-storage",
      title: "Food Storage Systems",
      desc: "Graduated stackable nested food containers and airtight pantry storage boxes engineered to maximize shelf life and freshness.",
      img: "/products/kitchen/kitchen-(30).jpeg",
      slug: "/products#food-storage"
    },
    {
      id: "kitchen-accessories",
      title: "Premium Kitchen Accessories",
      desc: "Rotating condiment trays, Vintage House tea/sugar canisters, and masala boxes designed for modern canteens and home hospitality.",
      img: "/products/kitchen/kitchen-(37).jpeg",
      slug: "/products#kitchen-accessories"
    },
    {
      id: "home-storage",
      title: "Home Organization Towers",
      desc: "Multi-drawer plastic storage towers and heavy-duty telescoping step stools designed for warehouses, canteens, and homes.",
      img: "/products/kitchen/kitchen-(22).jpeg",
      slug: "/products#home-storage"
    }
  ];

  // Top trust strip — quick manufacturing credentials (mirrors reference layout)
  const trustPoints = [
    { icon: <Factory className="w-5 h-5" />, label: "100% in-house manufacturing" },
    { icon: <Settings className="w-5 h-5" />, label: "Full OEM customization" },
    { icon: <TrendingDown className="w-5 h-5" />, label: "Factory-direct pricing" },
    { icon: <ShieldCheck className="w-5 h-5" />, label: "Multi-stage QA proofing" }
  ];

  // Industries We Serve — sectors that source commercial kitchenware in bulk
  const industries = [
    { icon: <Hotel className="w-6 h-6" />, name: "Hotels & Hospitality" },
    { icon: <UtensilsCrossed className="w-6 h-6" />, name: "Restaurants & Cafés" },
    { icon: <ChefHat className="w-6 h-6" />, name: "Catering & Banquets" },
    { icon: <Building2 className="w-6 h-6" />, name: "Corporate Cafeterias" },
    { icon: <GraduationCap className="w-6 h-6" />, name: "Schools & Institutions" },
    { icon: <HeartPulse className="w-6 h-6" />, name: "Hospitals & Healthcare" },
    { icon: <Landmark className="w-6 h-6" />, name: "Government & PSUs" },
    { icon: <Store className="w-6 h-6" />, name: "Retail & Brands" },
    { icon: <Warehouse className="w-6 h-6" />, name: "Distributors & Wholesale" },
    { icon: <Ship className="w-6 h-6" />, name: "Importers & Exporters" },
    { icon: <Package className="w-6 h-6" />, name: "Resellers & OEM" }
  ];

  const steps = [
    {
      icon: <Package className="w-7 h-7" />,
      step: "01",
      title: "Material selection",
      desc: "We source graded MDF, acrylic, and hardware so the finish and durability start right at the raw material."
    },
    {
      icon: <Settings className="w-7 h-7" />,
      step: "02",
      title: "Precision production",
      desc: "Calibrated routing, cutting, and engraving hold tight tolerances so every piece in the run is identical."
    },
    {
      icon: <Palette className="w-7 h-7" />,
      step: "03",
      title: "Finishing and branding",
      desc: "UV printing, laser engraving, and embossing are applied and cured to keep your branding crisp and long-lasting."
    },
    {
      icon: <ShieldCheck className="w-7 h-7" />,
      step: "04",
      title: "Final inspection",
      desc: "Each batch is checked against the approved sample before it is packed, so what leaves our floor is what you signed off."
    }
  ];

  return (
    <div className="relative font-sans bg-white gpu-accelerated">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-950 text-white overflow-hidden py-20">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/kitchenware_hero_bg.jpg"
            alt="Premium custom stainless steel kitchenware background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/50 to-slate-950/85" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center justify-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="space-y-6 flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-850 text-slate-300 text-[11px] font-medium tracking-wider shadow-inner">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span>INDIA&apos;S TRUSTED B2B KITCHENWARE MANUFACTURER</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Premium Kitchenware
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
                  Manufactured for Bulk Business
                </span>
              </h1>
              
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                ORTEX Industries manufactures premium kitchenware products for wholesalers, distributors, retailers, hotels, restaurants, and corporate clients. We deliver quality products, competitive pricing, and dependable bulk supply across India.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
                <Link
                  href="/products"
                  className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-full text-center tracking-wide shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button
                  onClick={() => setIsQuoteOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-full text-center tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileCheck className="w-4 h-4 text-primary" />
                  <span>Get Bulk Quote</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Diagonal Cut Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white transform translate-y-8 skew-y-1 z-10" />
      </section>

      {/* 2. Stats Section */}
      <section className="bg-white py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white border border-slate-100 shadow-xl rounded-2xl p-8 md:p-10 -mt-20">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center space-y-1 border-r last:border-0 border-slate-100 px-4">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-primary">{stat.value}</h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5. Trust Strip */}
      <section className="bg-white pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {trustPoints.map((point, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-light text-primary shrink-0">
                  {point.icon}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                  {point.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 4. Featured Product Categories */}
      <section className="bg-slate-50 py-20 md:py-28 border-y border-slate-100 lazy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-6"
          >
            <div className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent px-5 py-2 rounded-full border border-primary/20 shadow-sm">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                BULK KITCHENWARE COLLECTION
              </span>
              <Star className="w-4 h-4 text-primary" />
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Explore Our Product <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-500">Categories</span>
              <br />
              <span className="font-serif italic font-medium text-slate-600 text-3xl sm:text-4xl mt-2 block">Made for Bulk Orders</span>
            </h2>
            
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Explore our wide range of premium kitchenware products manufactured for wholesalers, distributors, retailers, hotels, restaurants, and corporate buyers. High quality, competitive pricing, and reliable bulk supply.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((category) => (
              <motion.div
                key={category.id}
                variants={fadeIn}
                whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden group transition-all duration-300 flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <Image
                    src={featuredImages[category.id] ?? category.img}
                    alt={category.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {category.desc}
                    </p>
                  </div>
                  <div className="pt-5 mt-4 border-t border-slate-50">
                    <Link
                      href={category.slug}
                      className="text-xs font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4.2. Industries We Serve */}
      <section className="bg-white py-20 md:py-28 lazy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
              Who We Supply
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Industries We <span className="font-serif italic font-normal text-primary">Serve</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Trusted by bulk buyers across hospitality, institutional, and export supply chains worldwide.
            </p>
          </div>

          <div className="relative overflow-hidden w-full py-4">
            <motion.div
              className="flex gap-4 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 25,
                repeat: Infinity,
              }}
            >
              {[...industries, ...industries].map((industry, index) => (
                <div
                  key={`${industry.name}-${index}`}
                  className="flex items-center gap-3 p-4 w-[250px] shrink-0 rounded-xl bg-slate-50 border border-slate-100 hover:border-primary/30 hover:bg-primary-light/20 transition-all duration-300 group"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-white text-primary shadow-sm border border-slate-100 shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    {industry.icon}
                  </span>
                  <span className="text-sm font-bold text-slate-700 leading-snug group-hover:text-slate-900 transition-colors">
                    {industry.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4.3. How It Works */}
      <section className="bg-slate-950 py-20 md:py-28 relative overflow-hidden lazy-section">
        {/* Decorative dotted grid */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
              The quality we deliver
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Quality is a <span className="font-serif italic font-normal text-primary">process</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Every product moves through four deliberate stages before it reaches you, so the standard never comes down to luck.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {steps.map((step, idx) => (
              <motion.div
                key={step.step}
                variants={fadeIn}
                whileHover={{ y: -6, scale: 1.01, borderColor: "rgba(0, 176, 255, 0.4)" }}
                className="relative bg-slate-900/60 border border-slate-800 rounded-2xl p-7 transition-all duration-300"
              >
                {/* Connector arrow (desktop) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 z-20 text-slate-700">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
                <div className="flex items-center justify-between mb-5">
                  <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary border border-primary/20">
                    {step.icon}
                  </span>
                  <span className="font-serif italic text-4xl text-slate-700 leading-none">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4.5. The Ortex Advantage */}
      <section className="bg-slate-50/50 py-20 border-b border-slate-100 lazy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
              What we do
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our <span className="font-serif italic font-normal text-primary">expertise</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Comprehensive manufacturing and customization capabilities to serve your business needs
            </p>
          </div>

          {/* Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {/* Card 1: OEM */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-5 lg:p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl">
                <Factory className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 min-h-[40px] flex items-center justify-center">OEM & white label manufacturing</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Complete manufacturing solutions under your brand name with full customization support
              </p>
            </motion.div>

            {/* Card 2: Bulk Production */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-5 lg:p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-emerald-50 text-emerald-500 rounded-2xl">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 min-h-[40px] flex items-center justify-center">Bulk production capabilities</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Scalable production facilities to handle orders of any size with consistent quality
              </p>
            </motion.div>

            {/* Card 3: Quality Assurance */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-5 lg:p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-cyan-50 text-cyan-500 rounded-2xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 min-h-[40px] flex items-center justify-center">Premium quality assurance</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Rigorous quality control processes ensuring every product meets the highest standards
              </p>
            </motion.div>

            {/* Card 4: Competitive Pricing */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-5 lg:p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-green-50 text-green-500 rounded-2xl">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 min-h-[40px] flex items-center justify-center">Competitive pricing</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Direct manufacturing advantages translate to cost-effective solutions for your business
              </p>
            </motion.div>

            {/* Card 5: Fast Turnaround */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-5 lg:p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 min-h-[40px] flex items-center justify-center">Fast turnaround times</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Efficient production workflows and dedicated teams ensure timely delivery of your orders
              </p>
            </motion.div>

            {/* Card 6: Global Export */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-5 lg:p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-purple-50 text-purple-500 rounded-2xl">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 min-h-[40px] flex items-center justify-center">Global export support</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Comprehensive export services with worldwide shipping and documentation support
              </p>
            </motion.div>
          </motion.div>

          {/* Footer CTA */}
          <div className="mt-16 text-center space-y-4">
            <p className="text-slate-600 font-medium">Ready to experience the Ortex difference?</p>
            <button
              onClick={() => setIsQuoteOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Catalogs Section */}
      <section id="catalogs" className="bg-slate-50 py-20 md:py-28 border-b border-slate-100 scroll-mt-20 lazy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
              Product Catalogs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Download Our <span className="font-serif italic font-normal text-primary">Latest Catalogs</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Explore our complete range of premium kitchenware, insulated mugs, sports bottles, and bento lunch boxes. Download or view our price lists and catalogs.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Catalog 1: General Product Catalog */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
              className="bg-white border border-slate-100/80 rounded-3xl p-8 shadow-sm transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="p-4 bg-primary-light text-primary rounded-2xl w-14 h-14 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                  <FileText className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                  Ortex Product Catalog
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Our comprehensive product catalog featuring high-grade stainless steel insulated travel mugs, vacuum flasks, sports bottles, home storage towers, and custom B2B/OEM branding capabilities.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="/ortex-catalogue-01.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold text-center transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Open & View</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/ortex-catalogue-01.pdf"
                  download="Ortex_Product_Catalog.pdf"
                  className="flex-1 py-3 px-4 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </motion.div>

            {/* Catalog 2: Lunch Box Price List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
              className="bg-white border border-slate-100/80 rounded-3xl p-8 shadow-sm transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="p-4 bg-primary-light text-primary rounded-2xl w-14 h-14 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                  <FileText className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                  Ortex Lunch Box & Price List
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Detailed catalog showing our collection of leakproof double-layer stainless steel bento lunch boxes, kids bento sets, food storage boxes, and corresponding wholesale pricing plans.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="/10-ortex-lunch-box-with-price.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold text-center transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Open & View</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/10-ortex-lunch-box-with-price.pdf"
                  download="10_Ortex_Lunch_Box_With_Price.pdf"
                  className="flex-1 py-3 px-4 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4.6. Complete Business Solutions (Our Services) */}
      <section className="bg-white py-20 md:py-28 border-b border-slate-100 lazy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
              Why us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why choose <span className="text-primary">Ortex Industries</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Clients keep coming back for how we work, not only for what we make.
            </p>
          </div>

          {/* Grid */}
          {/* Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {/* Card 1: All in-house */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4"
            >
              <div className="p-4 bg-blue-50 text-blue-500 rounded-2xl">
                <Factory className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">All in-house</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Design, print, brand, and finish under one roof. One team owns your order end to end.
              </p>
            </motion.div>

            {/* Card 2: Always on-spec */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4"
            >
              <div className="p-4 bg-cyan-50 text-cyan-500 rounded-2xl">
                <FileCheck className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Always on-spec</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Fifty pieces or fifty thousand, each matches your approved sample. Quality is built in, never bolted on.
              </p>
            </motion.div>

            {/* Card 3: Always on time */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4"
            >
              <div className="p-4 bg-emerald-50 text-emerald-500 rounded-2xl">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Always on time</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Launches do not wait, and neither do we. We hit committed dates across our PAN India network.
              </p>
            </motion.div>

            {/* Card 4: A true partner */}
            <motion.div
              variants={fadeIn}
              className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4"
            >
              <div className="p-4 bg-green-50 text-green-500 rounded-2xl">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">A true partner</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Straight talk, honest timelines, and no pricing games. We tell you what is possible, up front.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </div>
  );
}
