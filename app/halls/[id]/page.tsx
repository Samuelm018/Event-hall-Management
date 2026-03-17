"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Star,
  ArrowLeft,
  Phone,
  Mail,
  Wifi,
  Music,
  Camera,
  ChefHat,
  Car,
  Wind,
  Flower,
  Shield,
  Tv,
  Coffee,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { halls } from "@/constants/halls";
import { notFound } from "next/navigation";

const amenityIcons: Record<string, any> = {
  "Crystal Chandeliers": Sparkles,
  "Bridal Suite": Flower,
  "Valet Parking": Car,
  "In-house Catering": ChefHat,
  "AV System": Tv,
  "Climate Control": Wind,
  "Floral Decor": Flower,
  "Photography Lounge": Camera,
  "Open Garden": Flower,
  "Retractable Canopy": Shield,
  "Ambient Lighting": Sparkles,
  "Dance Floor": Music,
  "Outdoor Bar": Coffee,
  "Live Music Stage": Music,
  "Green Lawn": Flower,
  "Parking": Car,
  "Heritage Courtyard": Shield,
  "Grand Piano": Music,
  "Teak Wood Flooring": Shield,
  "Premium Bar": Coffee,
  "Dressing Rooms": Flower,
  "Sound System": Music,
  "Custom Lighting": Sparkles,
  "Security": Shield,
  "Rooftop Access": Sparkles,
  "Skyline Views": Camera,
  "Private Elevator": Shield,
  "Concierge Team": Star,
  "Infinity Edge": Sparkles,
  "Helipad": Car,
  "VIP Lounge": Coffee,
  "Modular Hall": Shield,
  "4K Projection": Tv,
  "Broadband WiFi": Wifi,
  "Breakout Rooms": Coffee,
  "Business Center": Tv,
  "Catering Kitchen": ChefHat,
  "Exhibition Space": Shield,
  "Garden Terrace": Flower,
  "Copper Bar": Coffee,
  "Lounge Seating": Coffee,
  "Fire Pit": Sparkles,
  "Custom Decor": Flower,
  "DJ Booth": Music,
};

export default function HallDetailPage({ params }: { params: { id: string } }) {
  const hall = halls.find((h) => h.id === params.id);
  if (!hall) notFound();

  const related = halls.filter((h) => h.id !== hall.id && h.category === hall.category).slice(0, 2);

  return (
    <main className="min-h-screen pt-20">
      {/* ─── Back Button ─────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 mb-6">
        <Link
          href="/halls"
          className="inline-flex items-center gap-2 text-sm text-aura-muted hover:text-aura-amber transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Halls
        </Link>
      </div>

      {/* ─── Bento Gallery ───────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12">
        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[480px] rounded-3xl overflow-hidden">
          {/* Main large image */}
          <motion.div
            className="col-span-2 row-span-2 relative overflow-hidden"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={hall.gallery[0]}
              alt={hall.name}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              priority={true}
              sizes="(max-width: 1200px) 66vw, 33vw"
            />
          </motion.div>
          {/* Top right */}
          <motion.div
            className="relative overflow-hidden rounded-none"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <Image
              src={hall.gallery[1] || hall.gallery[0]}
              alt={`${hall.name} view 2`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1200px) 33vw, 33vw"
            />
          </motion.div>
          {/* Bottom right */}
          <motion.div
            className="relative overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <Image
              src={hall.gallery[2] || hall.gallery[0]}
              alt={`${hall.name} view 3`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1200px) 33vw, 33vw"
            />
            {/* View all overlay */}
            <div className="absolute inset-0 bg-aura-black/50 flex items-center justify-center group cursor-pointer hover:bg-aura-black/30 transition-colors">
              <span className="text-aura-cream text-sm font-mono">+ View All Photos</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── Content + Sticky Sidebar ─────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* ── LEFT: Details ──────────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="tag-pill">{hall.category}</span>
                {hall.featured && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-aura-gold/20 border border-aura-gold/40 text-aura-gold text-[10px] font-mono font-medium tracking-widest uppercase">
                    ✦ Featured
                  </span>
                )}
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-aura-cream leading-tight mb-3">
                {hall.name}
              </h1>
              <div className="flex flex-wrap items-center gap-5 text-sm text-aura-muted">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-aura-amber" />
                  {hall.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-aura-amber" />
                  Up to {hall.capacity.toLocaleString()} guests
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-aura-gold" fill="currentColor" />
                  {hall.rating} ({hall.reviewCount} reviews)
                </span>
              </div>
            </motion.div>

            <div className="section-divider mb-8" />

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-10"
            >
              <h2 className="font-display text-2xl font-semibold text-aura-cream mb-4">
                About this Venue
              </h2>
              <p className="text-aura-muted leading-relaxed text-[15px]">
                {hall.longDescription}
              </p>
            </motion.div>

            <div className="section-divider mb-8" />

            {/* Amenities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mb-10"
            >
              <h2 className="font-display text-2xl font-semibold text-aura-cream mb-6">
                Amenities & Features
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {hall.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity] || CheckCircle2;
                  return (
                    <motion.div
                      key={amenity}
                      whileHover={{ scale: 1.03 }}
                      className="flex items-center gap-3 p-3.5 rounded-xl glass-card border border-aura-border hover:border-aura-amber/25 transition-all duration-200"
                    >
                      <div className="w-8 h-8 rounded-lg bg-aura-amber/10 flex items-center justify-center text-aura-amber shrink-0">
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </div>
                      <span className="text-xs text-aura-muted leading-tight">{amenity}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <div className="section-divider mb-8" />

            {/* Tags */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-aura-cream mb-4">
                Best Suited For
              </h2>
              <div className="flex flex-wrap gap-2">
                {hall.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Sticky Booking Sidebar ──────── */}
          <div className="lg:w-96 shrink-0">
            <div className="sticky top-28">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-3xl p-7 border border-aura-border"
              >
                {/* Price */}
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <div className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-1">
                      Starting from
                    </div>
                    <div className="font-display text-4xl font-semibold text-aura-cream">
                      ₹{hall.price.toLocaleString()}
                    </div>
                    <div className="text-xs text-aura-muted font-mono">{hall.priceUnit}</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end mb-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className={`w-3 h-3 ${i <= Math.floor(hall.rating) ? "star-filled" : "text-aura-border"}`} fill={i <= Math.floor(hall.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <div className="text-xs text-aura-muted font-mono">
                      {hall.reviewCount} reviews
                    </div>
                  </div>
                </div>

                <div className="section-divider mb-6" />

                {/* Quick Contact Form */}
                <div className="space-y-3 mb-6">
                  <h3 className="font-display text-lg font-semibold text-aura-cream">
                    Quick Enquiry
                  </h3>

                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-aura-dark border border-aura-border text-aura-cream placeholder-aura-muted text-sm focus:outline-none focus:border-aura-amber/50 transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-xl bg-aura-dark border border-aura-border text-aura-cream placeholder-aura-muted text-sm focus:outline-none focus:border-aura-amber/50 transition-colors"
                  />
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded-xl bg-aura-dark border border-aura-border text-aura-muted text-sm focus:outline-none focus:border-aura-amber/50 transition-colors"
                  />
                  <select className="w-full px-4 py-3 rounded-xl bg-aura-dark border border-aura-border text-aura-muted text-sm focus:outline-none focus:border-aura-amber/50 transition-colors">
                    <option value="">Event Type</option>
                    {hall.tags.map((tag) => (
                      <option key={tag} value={tag}>{tag}</option>
                    ))}
                  </select>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-aura-amber to-aura-gold text-aura-black font-semibold text-sm hover:shadow-amber-glow transition-all duration-300 mb-3"
                >
                  Send Enquiry
                </motion.button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+911234567890"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl glass border border-aura-border text-aura-muted text-xs hover:text-aura-amber hover:border-aura-amber/30 transition-all duration-200"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Now
                  </a>
                  <a
                    href="mailto:hello@auravenues.in"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl glass border border-aura-border text-aura-muted text-xs hover:text-aura-amber hover:border-aura-amber/30 transition-all duration-200"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Us
                  </a>
                </div>

                {/* Trust signals */}
                <div className="mt-5 pt-5 border-t border-aura-border space-y-2">
                  {[
                    "Free consultation included",
                    "No hidden charges",
                    "Dedicated event manager",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-aura-muted">
                      <CheckCircle2 className="w-3.5 h-3.5 text-aura-amber shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
