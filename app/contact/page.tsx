"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Instagram,
  Twitter,
  Linkedin,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen pt-20">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs tracking-widest uppercase text-aura-amber mb-3">
            ✦ Let's Connect
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-aura-cream">
            Start Planning Your <span className="italic gradient-text">Perfect Event</span>
          </h1>
        </motion.div>
      </div>

      {/* Split Screen */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* ── LEFT: FORM ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-3xl p-12 text-center border border-aura-amber/20 h-full flex flex-col items-center justify-center min-h-[500px]"
              >
                <div className="w-16 h-16 rounded-full bg-aura-amber/15 flex items-center justify-center mb-6 text-aura-amber">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-aura-cream mb-3">
                  Enquiry Sent!
                </h2>
                <p className="text-aura-muted text-center leading-relaxed mb-8 max-w-sm">
                  Thank you for reaching out. Our event concierge will get back to you within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-xl glass-amber text-aura-amber text-sm font-medium border border-aura-amber/25 hover:bg-aura-amber/15 transition-colors"
                >
                  Send Another Enquiry
                </button>
              </motion.div>
            ) : (
              <div className="glass-card rounded-3xl p-8 lg:p-10 border border-aura-border">
                <h2 className="font-display text-2xl font-semibold text-aura-cream mb-2">
                  Tell Us About Your Event
                </h2>
                <p className="text-sm text-aura-muted mb-8">
                  Fill in the details and we'll match you with the perfect venue.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="input-group">
                      <input
                        type="text"
                        id="name"
                        placeholder=" "
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 pt-6 pb-2 rounded-xl text-sm transition-all duration-200"
                        required
                      />
                      <label htmlFor="name">Full Name *</label>
                    </div>
                    <div className="input-group">
                      <input
                        type="email"
                        id="email"
                        placeholder=" "
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 pt-6 pb-2 rounded-xl text-sm"
                        required
                      />
                      <label htmlFor="email">Email Address *</label>
                    </div>
                  </div>

                  {/* Phone + Event Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="input-group">
                      <input
                        type="tel"
                        id="phone"
                        placeholder=" "
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 pt-6 pb-2 rounded-xl text-sm"
                      />
                      <label htmlFor="phone">Phone Number</label>
                    </div>
                    <div className="relative">
                      <select
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl text-sm appearance-none bg-aura-card border border-aura-border text-aura-cream focus:outline-none focus:border-aura-amber/50 transition-colors"
                      >
                        <option value="">Event Type</option>
                        <option>Wedding</option>
                        <option>Birthday</option>
                        <option>Corporate</option>
                        <option>Anniversary</option>
                        <option>Social Gathering</option>
                      </select>
                    </div>
                  </div>

                  {/* Date + Guests */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="input-group">
                      <input
                        type="date"
                        id="date"
                        placeholder=" "
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 pt-6 pb-2 rounded-xl text-sm"
                      />
                      <label htmlFor="date">Event Date</label>
                    </div>
                    <div className="input-group">
                      <input
                        type="number"
                        id="guests"
                        placeholder=" "
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-4 pt-6 pb-2 rounded-xl text-sm"
                      />
                      <label htmlFor="guests">Expected Guests</label>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="input-group">
                    <textarea
                      id="message"
                      placeholder=" "
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 pt-6 pb-2 rounded-xl text-sm resize-none"
                    />
                    <label htmlFor="message" style={{ top: "20px", transform: "none" }}>
                      Additional Requirements
                    </label>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-gradient-to-r from-aura-amber to-aura-gold text-aura-black font-semibold text-sm hover:shadow-amber-glow transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    Send Enquiry
                  </motion.button>
                </form>
              </div>
            )}
          </motion.div>

          {/* ── RIGHT: MAP + CONTACT INFO ───────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <div className="relative rounded-3xl overflow-hidden h-72 border border-aura-border">
              {/* Stylized map background */}
              <div className="absolute inset-0 bg-aura-dark">
                {/* Grid lines */}
                <div className="absolute inset-0 line-grid" />

                {/* Map "streets" simulation */}
                <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 400 300">
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#e8a04a" strokeWidth="2" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#e8a04a" strokeWidth="1" />
                  <line x1="150" y1="0" x2="150" y2="300" stroke="#e8a04a" strokeWidth="2" />
                  <line x1="280" y1="0" x2="280" y2="300" stroke="#e8a04a" strokeWidth="1" />
                  <line x1="60" y1="0" x2="60" y2="300" stroke="#e8a04a" strokeWidth="0.5" />
                  <rect x="60" y="50" width="80" height="40" fill="#2a2a35" rx="4" />
                  <rect x="160" y="110" width="110" height="60" fill="#2a2a35" rx="4" />
                  <rect x="290" y="110" width="80" height="80" fill="#2a2a35" rx="4" />
                  <rect x="60" y="210" width="70" height="50" fill="#2a2a35" rx="4" />
                  <rect x="160" y="190" width="60" height="60" fill="#2a2a35" rx="4" />
                </svg>

                {/* Glowing pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-4 h-4 rounded-full bg-aura-amber shadow-amber-glow relative z-10"
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-aura-amber/20 animate-ping" />
                </div>

                {/* Label */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-aura-amber shrink-0" />
                    <span className="text-xs text-aura-cream font-mono">
                      Level 12, Prestige Tower, MG Road, Bangalore
                    </span>
                  </div>
                </div>
              </div>

              {/* Brand overlay */}
              <div className="absolute top-4 right-4">
                <div className="glass-amber rounded-xl px-3 py-1.5 text-[10px] font-mono text-aura-amber tracking-widest uppercase border border-aura-amber/20">
                  AuraVenues HQ
                </div>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  icon: Sparkles,
                  label: "Name",
                  value: "AuraVenues Support",
                  sub: "Premium Event Concierge",
                  href: null,
                },
                {
                  icon: Phone,
                  label: "Number",
                  value: "+91 12345 67890",
                  sub: "Mon–Sat, 9am–7pm",
                  href: "tel:+911234567890",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@auravenues.in",
                  sub: "We reply within 2 hours",
                  href: "mailto:hello@auravenues.in",
                },
                {
                  icon: MapPin,
                  label: "Address",
                  value: "Level 12, Prestige Tower",
                  sub: "MG Road, Bangalore 560001",
                  href: "#",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div
                    key={i}
                    className={`flex items-start gap-4 p-4 rounded-xl glass-card border border-aura-border ${item.href ? "hover:border-aura-amber/25 hover:bg-aura-amber/5 cursor-pointer" : ""} transition-all duration-200`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-aura-amber/10 flex items-center justify-center text-aura-amber shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono tracking-widest uppercase text-aura-muted mb-0.5">
                        {item.label}:
                      </p>
                      <p className="text-sm text-aura-cream font-medium">{item.value}</p>
                      <p className="text-xs text-aura-muted mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={i} href={item.href}>
                    {content}
                  </a>
                ) : (
                  <div key={i}>{content}</div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="glass-card rounded-2xl p-6 border border-aura-border">
              <p className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-4">
                Follow Our Journey
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, label: "@auravenues" },
                  { icon: Twitter, label: "@auravenues" },
                  { icon: Linkedin, label: "AuraVenues" },
                ].map(({ icon: Icon, label }, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/[0.07] text-aura-muted text-xs hover:text-aura-amber hover:border-aura-amber/25 hover:bg-aura-amber/8 transition-all duration-200"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="font-mono hidden sm:block">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
