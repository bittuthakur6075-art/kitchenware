"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageSquare, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          message: "",
        });
      }, 4000);
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3 py-1.5 rounded-full">
            Commercial Support
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contact Our Sales Office
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Get in touch with our global export desk or request factory tours. Our engineering team is available for custom blueprint assessments.
          </p>
        </div>

        {/* Info & Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Direct Sourcing Lines</h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Connect with our managers directly for price sheets, OEM molding schedules, and logistics planning.
              </p>
            </div>

            {/* Cards */}
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-start gap-4 p-5 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="p-2.5 bg-white rounded-lg shadow-sm text-primary border border-slate-100">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm">Call Factory / Export Desk</h4>
                  <div className="flex flex-col text-xs sm:text-sm text-slate-600 font-medium">
                    <a href="tel:+919211947188" className="hover:text-primary transition-colors">
                      +91 9211947188
                    </a>
                    <a href="tel:+918448663297" className="hover:text-primary transition-colors">
                      +91 8448663297
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="p-2.5 bg-white rounded-lg shadow-sm text-primary border border-slate-100">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm">Email Inquiries</h4>
                  <a
                    href="mailto:sales@ortexindustries.in"
                    className="text-xs sm:text-sm text-slate-600 font-medium hover:text-primary transition-colors"
                  >
                    sales@ortexindustries.in
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 p-5 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="p-2.5 bg-white rounded-lg shadow-sm text-primary border border-slate-100">
                  {/* WhatsApp SVG / Lucide Icon */}
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm">WhatsApp Business Chat</h4>
                  <a
                    href="https://wa.me/919211947188"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm text-primary font-bold hover:underline"
                  >
                    +91 9211947188 (Chat Now)
                  </a>
                </div>
              </div>



              {/* Hours */}
              <div className="flex items-start gap-4 p-5 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="p-2.5 bg-white rounded-lg shadow-sm text-primary border border-slate-100">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm">Office Hours</h4>
                  <p className="text-xs text-slate-500">
                    Monday – Saturday: 09:00 AM – 06:30 PM (IST)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 bg-white border border-slate-100 shadow-xl rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send B2B Enquiry</h2>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-primary mb-4 stroke-[1.5]" />
                <h4 className="text-2xl font-bold text-slate-800">Inquiry Received</h4>
                <p className="text-slate-600 mt-2 max-w-sm text-xs sm:text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-850">{formData.name}</span>. Your enquiry has been received. Our export manager will contact you at <span className="font-semibold">{formData.email}</span> shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white transition-all"
                      placeholder="e.g. Robert Smith"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white transition-all"
                      placeholder="e.g. CaterCorp Ltd."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white transition-all"
                      placeholder="robert@catercorp.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white transition-all"
                      placeholder="e.g. +1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Message / Specifications *
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white transition-all resize-none"
                    placeholder="Provide details of your custom requirements, estimated target prices, or delivery timeline requests..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all disabled:opacity-85 cursor-pointer group"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>



      </div>
    </div>
  );
}
