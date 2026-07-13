import React from "react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-[#2A4BCC] text-white py-16 md:py-20 w-full mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          {/* Text Content */}
          <div className="max-w-2xl flex-1 text-center md:text-left space-y-4">
            <h2 className="text-4xl md:text-5xl font-normal leading-tight tracking-tight">
              Your brand. Our floor.
              <br />
              One order away.
            </h2>
            <p className="text-blue-100 text-sm md:text-base leading-relaxed">
              Get a volume-tiered quote with a clear GST breakdown in minutes. Factory-direct pricing, no middleman markup.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/products"
              className="inline-flex justify-center items-center px-8 py-3.5 bg-white text-[#2A4BCC] rounded-full text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm"
            >
              Get a quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex justify-center items-center px-8 py-3.5 bg-transparent border border-white text-white rounded-full text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
