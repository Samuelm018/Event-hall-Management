"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="amber-orb w-[500px] h-[500px] top-1/4 left-1/4 opacity-20" />
      <div className="rose-orb w-[400px] h-[400px] bottom-1/4 right-1/4 opacity-15" />

      <motion.div
        className="text-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-aura-gold to-aura-amber flex items-center justify-center mx-auto mb-8 shadow-amber-glow">
          <Sparkles className="w-7 h-7 text-aura-black" strokeWidth={2} />
        </div>

        <p className="font-mono text-xs tracking-widest uppercase text-aura-amber mb-4">
          404 — Page Not Found
        </p>

        <h1 className="font-display text-6xl md:text-8xl font-semibold text-aura-cream leading-none mb-6">
          Oops.
        </h1>

        <p className="text-aura-muted max-w-md mx-auto leading-relaxed mb-10">
          The page you're looking for seems to have vanished into thin air. Let's get you back to finding the perfect venue.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-aura-amber to-aura-gold text-aura-black text-sm font-semibold hover:shadow-amber-glow transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>
          <Link
            href="/halls"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass border border-white/10 text-aura-cream text-sm font-medium hover:border-aura-amber/40 transition-all duration-300"
          >
            Browse Halls
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
