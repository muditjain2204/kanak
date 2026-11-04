"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Crown,
  ShieldCheck,
} from "lucide-react";

export default function ConsultationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "11:00 AM - 1:00 PM",
    jewelleryInterest: "Solitaire Engagement Ring",
    consultationType: "In-Person Atelier (Mumbai)",
    additionalMessage: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name || !formData.email || !formData.preferredDate) {
      setError("Please complete your name, email, and preferred appointment date.");
      return;
    }

    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF7F2] py-12 sm:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="flex justify-center text-[#B88D44] mb-2">
            <Crown className="w-8 h-8" />
          </div>
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block mb-1">
            Private Concierge & Salon
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal">
            Private Consultation
          </h1>
          <p className="text-sm text-[#7A7067] font-sans font-light mt-2 leading-relaxed">
            Reserve a confidential appointment with our senior gemologists for bespoke ring commissions, bridal trousseau curation, or private diamond viewings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Form (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-[#DFCEB8] shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-20 h-20 bg-[#EAF5EC] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#9E7335] font-semibold block">
                  Request Confirmed
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
                  Consultation Request Received
                </h3>
                <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#DFCEB8] max-w-md mx-auto text-xs text-[#2A2420] text-left space-y-1.5">
                  <div>
                    <span className="font-semibold">Client Name:</span> {formData.name}
                  </div>
                  <div>
                    <span className="font-semibold">Requested Date:</span> {formData.preferredDate} ({formData.preferredTime})
                  </div>
                  <div>
                    <span className="font-semibold">Interest:</span> {formData.jewelleryInterest}
                  </div>
                  <div>
                    <span className="font-semibold">Format:</span> {formData.consultationType}
                  </div>
                </div>
                <p className="text-xs text-[#7A7067] max-w-md mx-auto leading-relaxed">
                  Our atelier concierge will contact you within 6 business hours to confirm your private salon appointment and prepare customized trays.
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <Link
                    href="/"
                    className="px-6 py-3 bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-widest rounded"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-[#E8DEC8] pb-3">
                  <h3 className="font-serif text-xl text-[#1C1917]">
                    Schedule Your Appointment
                  </h3>
                  <p className="text-xs text-[#7A7067]">
                    Appointments are tailored to your preferred date and collection interests.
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
                      placeholder="e.g. Radhika Merchant"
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
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98200 12345"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Consultation Format
                    </label>
                    <select
                      value={formData.consultationType}
                      onChange={(e) => setFormData({ ...formData, consultationType: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    >
                      <option value="In-Person Atelier (Mumbai)">In-Person Atelier (Mumbai Altamount Rd)</option>
                      <option value="In-Person Atelier (Jaipur)">In-Person Atelier (Jaipur Workshop)</option>
                      <option value="Private Virtual Video Salon">Private Virtual Video Salon</option>
                      <option value="At-Home High Jewellery Concierge">At-Home High Jewellery Concierge (Select Cities)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                      Preferred Time Window
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                    >
                      <option value="11:00 AM - 1:00 PM">Morning (11:00 AM – 1:00 PM)</option>
                      <option value="2:00 PM - 4:00 PM">Afternoon (2:00 PM – 4:00 PM)</option>
                      <option value="4:30 PM - 6:30 PM">Late Afternoon (4:30 PM – 6:30 PM)</option>
                      <option value="7:00 PM - 8:30 PM">Evening Candlelight Salon (7:00 PM – 8:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                    Jewellery Focus / Category
                  </label>
                  <select
                    value={formData.jewelleryInterest}
                    onChange={(e) => setFormData({ ...formData, jewelleryInterest: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                  >
                    <option value="Solitaire Engagement Ring">Solitaire Engagement Rings & Bands</option>
                    <option value="Royal Heritage Bridal Trousseau">Royal Heritage Bridal Trousseau (Polki & Jadau)</option>
                    <option value="Rare Colored Gemstones (Emerald/Sapphire)">Rare Colored Gemstones (Zambian Emerald / Ceylon Sapphire)</option>
                    <option value="High Jewellery Necklace & Choker">High Jewellery Necklaces & Chokers</option>
                    <option value="Custom Bespoke Commission">Custom Bespoke Commission from Sketch</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                    Special Wishes or Gemstone Preferences
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about the occasion, desired diamond carat weight, budget range, or reference styles..."
                    value={formData.additionalMessage}
                    onChange={(e) => setFormData({ ...formData, additionalMessage: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-gold !py-4 shadow-md transition-all disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{loading ? "Confirming Request..." : "Request Private Appointment"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Consultation Perks (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#DFCEB8] shadow-xs space-y-5">
              <h3 className="font-serif text-xl text-[#1C1917] border-b border-[#E8DEC8] pb-3">
                The KANAK Private Experience
              </h3>

              <div className="space-y-4 text-xs font-sans text-[#6B6156]">
                <div className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#DFCEB8] flex items-center justify-center text-[#8A6738] shrink-0">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Dedicated Master Gemologist</span>
                    One-on-one session with our certified diamond specialists, inspecting stones under 40x darkfield loupes.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#DFCEB8] flex items-center justify-center text-[#8A6738] shrink-0">
                    2
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Bespoke CAD & Wax Prototyping</span>
                    Explore personalized 3D wax models to verify proportions and comfort prior to casting in solid gold.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#DFCEB8] flex items-center justify-center text-[#8A6738] shrink-0">
                    3
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917] block">Private Champagne Salon</span>
                    Relax in our discreet salon on Altamount Road while our concierge presents curated gemstone trays.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#DFCEB8] space-y-3">
              <div className="flex items-center space-x-2 text-[#8A6738]">
                <ShieldCheck className="w-4 h-4" />
                <h4 className="font-serif text-base text-[#1C1917]">Confidentiality Guarantee</h4>
              </div>
              <p className="text-xs text-[#7A7067] leading-relaxed">
                All bespoke commissions, custom engravings, and bridal selections are conducted under strict client confidentiality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
