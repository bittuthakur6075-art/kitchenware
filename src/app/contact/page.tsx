"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageSquare, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          message: "",
        });
        setTimeout(() => {
          setIsSubmitted(false);
        }, 6000);
      } else {
        setSubmitError(data.error || "Failed to submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitError("Server is currently unreachable. Please check your connection or contact us directly via email/phone.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50/50 min-h-screen py-16 md:py-24 relative overflow-hidden gpu-accelerated">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-light/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Title */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <motion.span variants={fadeIn} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary-light px-3.5 py-1.5 rounded-full shadow-sm">
            Global B2B Sourcing
          </motion.span>
          <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-none">
            Partner with Our <span className="font-serif italic font-normal text-primary">Sourcing Desk</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Coordinate with our project engineers for high-volume custom manufacturing. Connect with us to initiate custom blueprint evaluations, request OEM production schedules, or plan factory audits.
          </motion.p>
        </motion.div>

        {/* Info & Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Direct Sourcing & OEM Support</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Establish a direct connection with our project managers to request volume price sheets, coordinate OEM tooling schedules, or plan worldwide freight logistics.
              </p>
            </div>

            {/* Cards */}
            <div className="space-y-4">
              {/* Phone */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
                className="flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-3xl shadow-sm transition-all duration-300"
              >
                <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl">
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
              </motion.div>

              {/* Email */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
                className="flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-3xl shadow-sm transition-all duration-300"
              >
                <div className="p-3 bg-cyan-50 text-cyan-500 rounded-2xl">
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
              </motion.div>

              {/* WhatsApp */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
                className="flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-3xl shadow-sm transition-all duration-300"
              >
                <div className="p-3 bg-emerald-50 text-emerald-500 rounded-2xl">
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
              </motion.div>

              {/* Office Address */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
                className="flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-3xl shadow-sm transition-all duration-300"
              >
                <div className="p-3 bg-amber-50 text-amber-500 rounded-2xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm">Head Office Address</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    Ortex Industries Private Limited<br />
                    Delhi, India
                  </p>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.01, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
                className="flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-3xl shadow-sm transition-all duration-300"
              >
                <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm">Office Hours</h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Monday – Saturday: 09:00 AM – 06:30 PM (IST)
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 bg-white/80 backdrop-blur-md border border-slate-100 shadow-2xl rounded-3xl p-8 lg:p-10 relative overflow-hidden"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-cyan-500" />
            
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Request a Commercial Quote</h2>
            <p className="text-slate-500 text-xs sm:text-sm mb-8">
              Submit your production requirements below. Our dedicated engineering desk will analyze your specifications to deliver a custom quote and blueprint assessment within 24 hours.
            </p>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="p-4 bg-emerald-50 text-emerald-500 rounded-full mb-4">
                  <CheckCircle2 className="w-16 h-16 stroke-[1.5]" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800">Inquiry Received Successfully</h4>
                <p className="text-slate-600 mt-3 max-w-sm text-xs sm:text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your enquiry has been received. Our export manager will contact you at <span className="font-semibold text-primary">{formData.email}</span> shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50/60 border border-slate-200/80 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      placeholder="e.g. Robert Smith"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="company" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50/60 border border-slate-200/80 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      placeholder="e.g. CaterCorp Ltd."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50/60 border border-slate-200/80 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      placeholder="robert@catercorp.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50/60 border border-slate-200/80 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      placeholder="e.g. +1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    Message / Specifications *
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50/60 border border-slate-200/80 rounded-xl text-slate-800 text-xs focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all duration-200 resize-none"
                    placeholder="Provide details of your custom requirements, estimated target prices, or delivery timeline requests..."
                  />
                </div>

                {submitError && (
                  <div className="p-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-xs font-semibold animate-fadeIn">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-85 cursor-pointer group"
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
                      <span>Send B2B Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
