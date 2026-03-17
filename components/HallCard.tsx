"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, Star, ArrowUpRight } from "lucide-react";
import type { Hall } from "@/constants/halls";

interface HallCardProps {
  hall: Hall;
  index?: number;
}

export function HallCard({ hall, index = 0 }: HallCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      layout
    >
      <Link href={`/halls/${hall.id}`} className="block group">
        <div className="relative overflow-hidden rounded-2xl bg-aura-card border border-aura-border card-lift">
          {/* Image Container */}
          <div className="relative h-64 overflow-hidden">
            <Image
              src={hall.image}
              alt={hall.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-aura-black/90 via-aura-black/20 to-transparent" />

            {/* Top badges */}
            <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
              <span className="tag-pill">{hall.category}</span>
              {hall.featured && (
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-aura-gold/20 border border-aura-gold/40 text-aura-gold text-[10px] font-mono font-medium tracking-widest uppercase">
                  ✦ Featured
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="absolute top-4 right-4" />

            {/* Glass footer overlay */}
            <div className="absolute bottom-0 left-0 right-0 glass p-4">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-aura-cream leading-tight">
                    {hall.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3 h-3 text-aura-amber" />
                    <span className="text-xs text-aura-muted font-mono">{hall.city}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end mb-1">
                    <Star className="w-3 h-3 star-filled" fill="currentColor" />
                    <span className="text-xs font-mono text-aura-gold">{hall.rating}</span>
                  </div>
                  <div className="price-tag text-lg">
                    ₹{(hall.price / 1000).toFixed(0)}K
                  </div>
                  <div className="text-[10px] text-aura-muted font-mono">{hall.priceUnit}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5">
            <p className="text-sm text-aura-muted leading-relaxed line-clamp-2">
              {hall.description}
            </p>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-aura-border">
              <div className="flex items-center gap-1.5 text-aura-muted">
                <Users className="w-3.5 h-3.5" />
                <span className="text-xs font-mono">Up to {hall.capacity.toLocaleString()}</span>
              </div>

              <div className="flex gap-1">
                {hall.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-aura-muted border border-white/[0.06]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                className="w-7 h-7 rounded-lg bg-aura-amber/10 border border-aura-amber/30 flex items-center justify-center text-aura-amber"
                whileHover={{ scale: 1.1, backgroundColor: "rgba(232,160,74,0.25)" }}
                transition={{ duration: 0.2 }}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
