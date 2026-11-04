"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  Calendar,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    contactMethod: "Email",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name || !formData.email || !formData.message) {
      setError("Please complete all required fields.");
      return;
    }

    setLoading(true);
    // Simulate server submission
    await new Promise((res) => setTimeout(res, 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF7F2] py-12 sm:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
            Client Relations & Atelier
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal">
            Contact KANAK
          </h1>
          <p className="text-sm text-[#7A7067] font-sans font-light mt-2 leading-relaxed">
            Our private concierges and master gemologists are here to assist with custom creations, sizing questions, or order inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Form (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-[#DFCEB8] shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-[#EAF5EC] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl text-[#1C1917]">Inquiry Received</h3>
                <p className="text-xs sm:text-sm text-[#7A7067] max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.name}. A dedicated senior concierge at KANAK will review your inquiry and reach out via {formData.contactMethod} within 12 business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        subject: "General Inquiry",
                        contactMethod: "Email",
                        message: "",
                      });
                    }}
                    className="px-6 py-2.5 bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-wider rounded"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-[#E8DEC8] pb-3">
                  <h3 className="font-serif text-xl text-[#1C1917]">Send a Direct Message</h3>
                  <p className="text-xs text-[#7A7067]">
                    Fill out the form below and we will personally attend to your request.
                  </p>
                </div>

                {error && (
                  <div className="p-3 text-xs bg-[#FDF2F2] border border-[#F8B4B4] text-[#9B1C1C] rounded-lg">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priyadarshini Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Bespoke Design & Commission">Bespoke Design & Commission</option>
                      <option value="Diamond Sourcing & Certification">Diamond Sourcing & Certification</option>
                      <option value="Ring Sizing & Restoration">Ring Sizing & Restoration</option>
                      <option value="Order Tracking & Delivery">Order Tracking & Delivery</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                    Preferred Contact Method
                  </label>
                  <div className="flex gap-4 text-xs">
                    {["Email", "Phone", "WhatsApp"].map((method) => (
                      <label key={method} className="flex items-center space-x-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={formData.contactMethod === method}
                          onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value })}
                          className="accent-[#8A6738]"
                        />
                        <span className="text-[#2A2420]">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share the details of your inquiry, bespoke vision, or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? "Submitting Inquiry..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Atelier Information (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Atelier Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#DFCEB8] shadow-xs space-y-5">
              <h3 className="font-serif text-xl text-[#1C1917] border-b border-[#E8DEC8] pb-3">
                Flagship Atelier & Lounge
              </h3>

              <div className="space-y-4 text-xs font-sans text-[#6B6156]">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#8A6738] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Mumbai Flagship</span>
                    12 Heritage Arcade, Altamount Road, Cumballa Hill, Mumbai 400026
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-[#8A6738] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Concierge Telephone</span>
                    +91 (022) 6820 4400 / +91 98201 44552
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-[#8A6738] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Editorial & Orders</span>
                    concierge@kanakfinejewels.com
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-[#8A6738] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Salon Hours</span>
                    Monday to Saturday: 10:30 AM – 7:30 PM <br />
                    Sunday: By Private Prior Appointment Only
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/consultation"
                  className="w-full py-3 bg-[#FAF7F2] hover:bg-[#F5ECE0] border border-[#DFCEB8] text-[#8A6738] text-xs font-semibold uppercase tracking-wider rounded block text-center transition-colors flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Private Consultation →</span>
                </Link>
              </div>
            </div>

            {/* Sizing & Policy Box */}
            <div id="sizing" className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#DFCEB8] space-y-3">
              <div className="flex items-center space-x-2 text-[#8A6738]">
                <ShieldCheck className="w-4 h-4" />
                <h4 className="font-serif text-base text-[#1C1917]">Complimentary Ring Resizing</h4>
              </div>
              <p className="text-xs text-[#7A7067] leading-relaxed">
                We offer one complimentary ring sizing within 60 days of purchase for all solitaire rings and diamond bands. Contact our concierge to receive a pre-paid insured dispatch kit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
