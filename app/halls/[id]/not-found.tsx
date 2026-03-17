"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function HallNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-xs tracking-widest uppercase text-aura-amber mb-4">
          Venue Not Found
        </p>
        <h1 className="font-display text-5xl font-semibold text-aura-cream mb-4">
          This Hall Has <span className="italic gradient-text">Moved On</span>
        </h1>
        <p className="text-aura-muted mb-10 max-w-sm mx-auto">
          The venue you're looking for may have been removed or renamed.
        </p>
        <Link
          href="/halls"
          className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-aura-amber to-aura-gold text-aura-black text-sm font-semibold hover:shadow-amber-glow transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Browse All Halls
        </Link>
      </motion.div>
    </main>
  );
}
