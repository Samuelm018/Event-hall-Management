"use client";

import Link from "next/link";
import { Sparkles, Instagram, Twitter, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-aura-charcoal border-t border-aura-border overflow-hidden">
      {/* Ambient glow */}
      <div className="amber-orb w-96 h-96 -bottom-48 left-1/4 opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-aura-gold to-aura-amber flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-aura-black" strokeWidth={2} />
              </div>
              <span className="font-display text-xl font-semibold text-aura-cream">
                Aura<span className="gradient-text">Venues</span>
              </span>
            </Link>
            <p className="text-sm text-aura-muted leading-relaxed mb-6">
              India's most curated platform for premium event halls. Where extraordinary celebrations begin.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/[0.07] flex items-center justify-center text-aura-muted hover:text-aura-amber hover:border-aura-amber/30 hover:bg-aura-amber/10 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Browse Halls", href: "/halls" },
                { label: "Contact Us", href: "/contact" },
                { label: "About AuraVenues", href: "#" },
                { label: "List Your Venue", href: "#" },
                { label: "Partner With Us", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-aura-muted hover:text-aura-amber transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Types */}
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-6">
              Occasions
            </h4>
            <ul className="space-y-3">
              {[
                "Wedding Receptions",
                "Birthday Galas",
                "Corporate Events",
                "Anniversary Parties",
                "Product Launches",
                "Social Gatherings",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-aura-muted hover:text-aura-amber transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-6">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-aura-amber mt-0.5 shrink-0" />
                <span className="text-sm text-aura-muted">
                  Level 12, Prestige Tower, MG Road, Bangalore 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-aura-amber shrink-0" />
                <a href="tel:+911234567890" className="text-sm text-aura-muted hover:text-aura-amber transition-colors">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-aura-amber shrink-0" />
                <a href="mailto:hello@auravenues.in" className="text-sm text-aura-muted hover:text-aura-amber transition-colors">
                  hello@auravenues.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="section-divider mt-16 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-aura-muted font-mono">
            © 2025 AuraVenues. All rights reserved. Crafted with precision.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs text-aura-muted hover:text-aura-amber transition-colors font-mono">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
