"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Clock,
  ThumbsUp,
  Handshake,
  Check,
  ArrowRight
} from "lucide-react";
import dynamic from "next/dynamic";
const QuoteModal = dynamic(() => import("@/components/QuoteModal"), { ssr: false });

export default function AboutPage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const features = [
    "In-house facilities with advanced machinery",
    "Unlimited customization across every category",
    "Dedicated design and production teams",
    "Factory-direct pricing, no quality cut",
    "PAN India delivery with trusted logistics",
    "Export ready, shipped worldwide",
    "Fast turnaround for urgent orders",
    "Full branding: UV print, laser, and emboss"
  ];

  return (
    <div className="font-sans bg-white selection:bg-primary/20 gpu-accelerated">
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/about_hero_bg.jpg"
          alt="Ortex Industries manufacturing facility"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          quality={85}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/90 z-[1]" />
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] z-[2]" />
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 bg-primary rounded-full blur-[120px] pointer-events-none z-[2]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl mx-auto space-y-6">
            <motion.span variants={fadeIn} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-4 py-2 rounded-full">
              MANUFACTURING EXCELLENCE
            </motion.span>
            <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
              About <span className="font-serif italic font-normal text-primary">ORTEX Industries</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              We specialize in manufacturing premium kitchenware products for bulk orders. With a strong commitment to quality, competitive pricing, and on-time delivery, ORTEX Industries has become a trusted partner for wholesalers, distributors, retailers, and corporate clients.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS OVERLAPPING HERO */}
      <section className="relative z-20 -mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {/* Stats Cards */}
          {[
            { value: "10+", label: "Years crafting custom products" },
            { value: "5L+", label: "Products delivered to date" },
            { value: "1,200+", label: "Brands and businesses served" },
            { value: "98%", label: "Orders dispatched on time" },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -6, scale: 1.02, boxShadow: "0 25px 30px -5px rgb(0 0 0 / 0.08), 0 12px 14px -6px rgb(0 0 0 / 0.08)" }}
              className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-xl shadow-slate-200/40 text-center transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-500 font-medium leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. STORY SECTION */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lazy-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 variants={fadeIn} className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Built for Quality. Trusted for <span className="text-cyan-500">Reliability.</span>
            </motion.h2>
            <motion.p variants={fadeIn} className="text-slate-500 text-lg font-light leading-relaxed">
              ORTEX Industries offers a wide range of premium kitchenware products manufactured with precision and strict quality standards. Our products are designed to meet the needs of modern homes and businesses.
            </motion.p>
            <motion.p variants={fadeIn} className="text-slate-500 text-lg font-light leading-relaxed">
              From bulk manufacturing to timely delivery, we ensure every order receives the same level of attention, quality, and service. Our goal is to build long-term partnerships through dependable products and customer satisfaction.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden h-[400px] md:h-[500px] shadow-2xl border border-slate-100 group"
          >
            <Image
              src="/images/ortex-collage.jpg"
              alt="Ortex Industries product collage and factory"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* 4. TIMELINE */}
      <section className="bg-slate-50 py-24 md:py-32 border-y border-slate-100 lazy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1.5 rounded-full">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How we <span className="font-serif italic font-normal text-primary">started</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Step 01 */}
            <motion.div 
              initial={{opacity:0, y:20}} 
              whileInView={{opacity:1, y:0}} 
              viewport={{once:true}} 
              transition={{delay:0.1}} 
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
              className="bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm transition-all duration-300"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-4 py-2 rounded-full mb-6 inline-block">01 — The beginning</span>
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-3">Built one order at a time</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">We never grew by doing more, only by doing it right, every single time.</p>
              <div className="pt-4 border-t border-slate-50">
                <h4 className="font-bold text-slate-900 text-sm mb-2">It started with a promise</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Ortex began as one small workshop with a single belief: every business, big or small, deserves a maker who treats their order like their own brand is on the line.</p>
              </div>
            </motion.div>

            {/* Step 02 */}
            <motion.div 
              initial={{opacity:0, y:20}} 
              whileInView={{opacity:1, y:0}} 
              viewport={{once:true}} 
              transition={{delay:0.2}} 
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
              className="bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm transition-all duration-300"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full mb-6 inline-block">02 — Building the floor</span>
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-3">We built our own floor</h3>
              <p className="text-slate-600 text-sm leading-relaxed">So we stopped outsourcing and invested in our own routing, UV printing, laser engraving, and finishing, keeping quality and timelines in our hands, never a vendor&apos;s.</p>
            </motion.div>

            {/* Step 03 */}
            <motion.div 
              initial={{opacity:0, y:20}} 
              whileInView={{opacity:1, y:0}} 
              viewport={{once:true}} 
              transition={{delay:0.3}} 
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
              className="bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm transition-all duration-300"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full mb-6 inline-block">03 — Earning trust</span>
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-3">Trust, earned order by order</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Word travelled through corporates, schools, and event teams. Clients who came for one run kept coming back, because what shipped matched exactly what we promised, on time.</p>
            </motion.div>

            {/* Step 04 */}
            <motion.div 
              initial={{opacity:0, y:20}} 
              whileInView={{opacity:1, y:0}} 
              viewport={{once:true}} 
              transition={{delay:0.4}} 
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
              className="bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm transition-all duration-300"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full mb-6 inline-block">04 — Today</span>
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-3">A partner, not a vendor</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Today we supply brands across India and export worldwide, making MDF, acrylic, lanyards, badges, and gifts at scale, all under one roof and built to each brand&apos;s spec.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE ORTEX */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lazy-section">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose <span className="text-primary">Ortex</span>
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={fadeIn}
              whileHover={{ y: -6, scale: 1.02, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)", borderColor: "rgba(0, 176, 255, 0.3)" }}
              className="group flex flex-col items-start gap-4 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm transition-all duration-300"
            >
              <div className="p-2.5 bg-primary/5 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <p className="text-slate-700 text-sm font-medium leading-relaxed">{feature}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 6. COMMERCIAL COMMITMENTS */}
      <section className="pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 lazy-section">
        <div className="bg-slate-950 text-white rounded-[2rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
          {/* Subtle bg element */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="lg:col-span-1 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-primary/20 text-primary px-3 py-1.5 rounded-full w-fit">
                B2B Sourcing Security
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Our Commercial <span className="font-serif italic font-normal text-primary">Commitments</span>
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                When partnering with Ortex Industries, we provide business security and delivery guarantees.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-300">
                <Clock className="w-6 h-6 text-primary mb-4" />
                <h4 className="font-bold text-sm mb-2 text-white">Always on time</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Launches do not wait, and neither do we. We hit committed dates across our PAN India network.
                </p>
              </div>
              <div className="bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-300">
                <ThumbsUp className="w-6 h-6 text-primary mb-4" />
                <h4 className="font-bold text-sm mb-2 text-white">Quality</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We manufacture it to match our approved sample. Quality is built in, never bolted on.
                </p>
              </div>
              <div className="bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-300">
                <Handshake className="w-6 h-6 text-primary mb-4" />
                <h4 className="font-bold text-sm mb-2 text-white">A true partner</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Straight talk, honest timelines, and no pricing games. We tell you what is possible, up front.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="pb-32 text-center lazy-section">
        <button
          onClick={() => setIsQuoteOpen(true)}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold text-sm tracking-wide px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
        >
          <span>Start OEM Collaboration</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </div>
  );
}
