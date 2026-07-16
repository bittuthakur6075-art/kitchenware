"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2, Phone, Mail } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct?: string;
}

export default function QuoteModal({ isOpen, onClose, selectedProduct = "" }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: selectedProduct || "General Inquiry",
    quantity: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          message: `Product: ${formData.product}\nQuantity: ${formData.quantity}\n\n${formData.message}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: "",
            company: "",
            email: "",
            phone: "",
            product: "General Inquiry",
            quantity: "",
            message: "",
          });
          onClose();
        }, 3000);
      } else {
        const data = await response.json();
        setSubmitError(data.error || "Failed to submit enquiry. Please try again.");
      }
    } catch {
      setSubmitError("Server is currently unreachable. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-100"
          >
            {/* Header banner */}
            <div className="bg-gradient-to-r from-primary to-primary-dark p-6 text-white relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full">
                B2B Sourcing Portal
              </span>
              <h3 className="text-2xl font-bold mt-2">Custom Manufacturing & Volume Quote</h3>
              <p className="text-white/80 text-sm mt-1">
                Submit your specifications below. Our engineering and sourcing teams will analyze your requirements and deliver a customized quote within 24 hours.
              </p>
            </div>

            {/* Content / Form */}
            <div className="p-6 md:p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-primary mb-4 stroke-[1.5]" />
                  <h4 className="text-2xl font-bold text-slate-800">Enquiry Received!</h4>
                  <p className="text-slate-600 mt-2 max-w-md">
                    Thank you, <span className="font-semibold text-slate-800">{formData.name}</span>. Your request for{" "}
                    <span className="font-semibold text-slate-800">{formData.product}</span> has been logged. Our sales manager will contact you shortly at <span className="font-semibold text-slate-800">{formData.email}</span>.
                  </p>
                  <div className="mt-8 border-t border-slate-100 pt-6 w-full max-w-sm flex items-center justify-around text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-primary" /> +91 9211947188
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-primary" /> sales@ortexindustries.in
                    </span>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        id="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                        placeholder="Company Ltd."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Phone / Mobile *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="product" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Product of Interest *
                      </label>
                      <select
                        name="product"
                        id="product"
                        required
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                      >
                        <option value="General Inquiry">General B2B Inquiry</option>
                        <option value="Insulated Travel Mugs">Insulated Travel Mugs</option>
                        <option value="Vacuum Insulated Flasks">Vacuum Insulated Flasks</option>
                        <option value="Rugged Sports Bottles">Rugged Sports Bottles</option>
                        <option value="Custom OEM Branding">Custom OEM Branding / Gifting</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="quantity" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Estimated Order Quantity *
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        id="quantity"
                        required
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
                        placeholder="e.g. 500 units, 1 container"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Specifications & Details *
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all resize-none"
                      placeholder="Please specify sizes, material grades, customized branding, or custom packaging requirements..."
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 bg-rose-50 text-rose-600 border border-rose-100 rounded-lg text-xs font-semibold">
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all disabled:opacity-75 disabled:cursor-not-allowed group cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Processing Request...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          Submit Quotation Request
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
