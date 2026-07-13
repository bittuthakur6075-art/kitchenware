"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight, BadgeCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const productCategories = [
    { name: "Insulated Travel Mugs", href: "/products#travel-mugs" },
    { name: "Vacuum Insulated Flasks", href: "/products#vacuum-flasks" },
    { name: "Rugged Sports Bottles", href: "/products#sports-bottles" },
    { name: "Custom OEM Branding", href: "/products#oem" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Products Showcase", href: "/products" },
    { name: "About Company", href: "/about" },
    { name: "Contact & Location", href: "/contact" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Branding */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-[150px] h-[45px] overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Ortex Industries logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pt-2">
              Ortex Industries Private Limited is a premier manufacturer and exporter of heavy-duty, high-grade stainless steel kitchenware engineered for commercial food service, hotels, and professional catering markets globally.
            </p>
            <p className="font-serif italic text-lg text-primary/90 pt-1">
              Forged in India, trusted worldwide.
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] border border-white/[0.14] pl-2 pr-5 py-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/20 text-primary">
                <BadgeCheck className="w-4 h-4" />
              </span>
              <span className="font-serif italic text-[15px] text-slate-200">
                In-house manufacturing since inception
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5 pb-1 border-b border-slate-800 inline-block">
              Product Lines
            </h4>
            <ul className="space-y-3 text-sm">
              {productCategories.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors flex items-center gap-1 group cursor-pointer"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5 pb-1 border-b border-slate-800 inline-block">
              Corporate Links
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors flex items-center gap-1 group cursor-pointer"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5 pb-1 border-b border-slate-800 inline-block">
              Head Office
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Ortex Industries Pvt. Ltd.<br />
                  Industrial Manufacturing Area,<br />
                  Delhi-NCR, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919211947188" className="hover:text-primary transition-colors">
                    +91 9211947188
                  </a>
                  <a href="tel:+918448663297" className="hover:text-primary transition-colors">
                    +91 8448663297
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:sales@ortexindustries.in" className="hover:text-primary transition-colors">
                  sales@ortexindustries.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} Ortex Industries Private Limited. All rights reserved. Made in India.
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-primary transition-colors cursor-pointer" onClick={handleScrollToTop}>
              Back to Top
            </span>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Support
            </Link>
            <Link href="/products" className="hover:text-primary transition-colors">
              OEM / ODM
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
