"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  Star,
  Shield,
  Clock,
  Award,
  ArrowRight,
  MapPin,
  ChevronDown,
  Zap,
  Heart,
} from "lucide-react";
import { halls } from "@/constants/halls";
import { HallCard } from "@/components/HallCard";

// ─── Hero Letter Animation ────────────────────────────────────────────────────
function AnimatedHeading({ text }: { text: string }) {
  return (
    <span className="inline-flex flex-wrap">
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="mr-3 inline-flex overflow-hidden">
          {word.split("").map((char, ci) => (
            <motion.span
              key={ci}
              className="inline-block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: wi * 0.12 + ci * 0.025,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}

// ─── Stat Counter ─────────────────────────────────────────────────────────────
function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-card rounded-2xl px-6 py-4 text-center">
      <div className="font-display text-3xl font-semibold gradient-text-amber">{value}</div>
      <div className="text-xs text-aura-muted font-mono mt-1 tracking-wide uppercase">{label}</div>
    </div>
  );
}

// ─── Feature Block ────────────────────────────────────────────────────────────
const features = [
  {
    icon: Shield,
    title: "Verified Premium Venues",
    desc: "Every hall on AuraVenues undergoes a rigorous 47-point inspection by our hospitality experts. No surprises, only excellence.",
    color: "amber",
  },
  {
    icon: Clock,
    title: "Instant Confirmation",
    desc: "Our real-time availability engine ensures you receive a booking confirmation within 2 hours — guaranteed.",
    color: "rose",
  },
  {
    icon: Award,
    title: "Award-Winning Support",
    desc: "A dedicated event concierge is assigned to every booking, providing white-glove support from inquiry to event day.",
    color: "amber",
  },
  {
    icon: Zap,
    title: "Curated Vendor Network",
    desc: "Access our exclusive ecosystem of florists, caterers, photographers, and entertainment providers — all pre-vetted.",
    color: "rose",
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.85]);

  const featuredHalls = halls.filter((h) => h.featured);

  return (
    <main className="page-wrapper">
      {/* ═══════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center"
      >
        {/* Parallax BG */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: heroY, scale: heroScale }}
        >
          <Image
            src="/images/marriage.png"
            alt="Grand wedding hall"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 z-10"
          style={{
            opacity: overlayOpacity,
            background: "linear-gradient(180deg, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.7) 60%, rgba(8,8,8,0.95) 100%)",
          }}
        />

        {/* Ambient orbs */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-aura-amber/10 blur-[120px] z-10 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-aura-rose/8 blur-[100px] z-10 pointer-events-none" />

        {/* Hero Content */}
        <motion.div
          className="relative z-20 max-w-5xl mx-auto px-6 text-center"
          style={{ opacity: heroOpacity }}
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-aura-amber/30 text-aura-amber text-xs font-mono tracking-widest uppercase mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-aura-amber animate-pulse-slow" />
            India's Premier Event Hall Platform
          </motion.div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-aura-cream leading-[1.05] tracking-tight mb-6">
            <AnimatedHeading text="Find the Perfect" />
            <br />
            <span className="italic font-light">
              <AnimatedHeading text="Hall for Your" />
            </span>
            <br />
            <span className="gradient-text">
              <AnimatedHeading text="Event" />
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="text-lg md:text-xl text-aura-muted max-w-2xl mx-auto leading-relaxed mb-12"
          >
            From intimate birthday galas to grand wedding receptions — discover extraordinary spaces that transform your vision into an unforgettable reality.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/halls"
              className="group flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-aura-amber to-aura-gold text-aura-black text-sm font-semibold hover:shadow-amber-glow transition-all duration-300 hover:scale-105"
            >
              Explore All Halls
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2.5 px-8 py-4 rounded-2xl glass border border-white/10 text-aura-cream text-sm font-medium hover:border-aura-amber/40 hover:bg-aura-amber/5 transition-all duration-300"
            >
              Talk to an Expert
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex items-center justify-center gap-6 mt-12"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-aura-amber to-aura-rose border-2 border-aura-black flex items-center justify-center text-xs font-bold text-white"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="text-sm text-aura-muted">
              <span className="text-aura-cream font-medium">2,400+</span> happy clients
            </div>
            <div className="w-px h-4 bg-aura-border" />
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-3 h-3 star-filled" fill="currentColor" />
              ))}
              <span className="text-sm text-aura-muted ml-1">4.9/5</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-aura-muted"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════
          STATS
      ═══════════════════════════════════════════════ */}
      <section ref={statsRef} className="py-16 border-y border-aura-border relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-50" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {},
            }}
          >
            {[
              { value: "250+", label: "Premium Venues" },
              { value: "18", label: "Cities Covered" },
              { value: "2,400+", label: "Events Hosted" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <StatBadge value={stat.value} label={stat.label} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURED HALLS
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs tracking-widest uppercase text-aura-amber mb-3"
            >
              ✦ Handpicked for you
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-semibold text-aura-cream leading-tight"
            >
              Featured <span className="italic font-light gradient-text">Halls</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/halls"
              className="group flex items-center gap-2 text-sm text-aura-muted hover:text-aura-amber transition-colors"
            >
              View all halls
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredHalls.map((hall, i) => (
            <HallCard key={hall.id} hall={hall} index={i} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          WHY CHOOSE US
      ═══════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 line-grid" />
        {/* Background gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-aura-amber/5 blur-[120px] pointer-events-none" />

        <div ref={featuresRef} className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs tracking-widest uppercase text-aura-amber mb-3"
            >
              ✦ The AuraVenues Advantage
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-semibold text-aura-cream"
            >
              Why <span className="italic font-light">Thousands</span> Choose Us
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={
                    featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-card rounded-2xl p-7 group hover:border-aura-amber/20 transition-all duration-300 hover:shadow-card-hover"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                      feature.color === "amber"
                        ? "bg-aura-amber/15 text-aura-amber"
                        : "bg-aura-rose/15 text-aura-rose"
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-aura-cream mb-3 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-aura-muted leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CITY MARQUEE / CTA BANNER
      ═══════════════════════════════════════════════ */}
      <section className="py-6 border-y border-aura-border overflow-hidden">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {[
            "Bangalore",
            "Mumbai",
            "Hyderabad",
            "Chennai",
            "Delhi",
            "Pune",
            "Kolkata",
            "Jaipur",
            "Gurgaon",
            "Ahmedabad",
            "Bangalore",
            "Mumbai",
            "Hyderabad",
            "Chennai",
            "Delhi",
            "Pune",
            "Kolkata",
            "Jaipur",
            "Gurgaon",
            "Ahmedabad",
          ].map((city, i) => (
            <span
              key={i}
              className="font-display text-lg font-light text-aura-border"
            >
              {city} <span className="text-aura-amber mx-6">✦</span>
            </span>
          ))}
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA SECTION
      ═══════════════════════════════════════════════ */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/party.png"
            alt="Celebration"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-aura-black via-transparent to-aura-black" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass-amber text-aura-amber text-xs font-mono tracking-widest uppercase">
              <Heart className="w-3 h-3" fill="currentColor" />
              Start Planning Today
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-semibold text-aura-cream leading-tight mb-6">
              Your Dream Event <br />
              <span className="italic gradient-text">Starts Here</span>
            </h2>
            <p className="text-lg text-aura-muted mb-10 leading-relaxed">
              Let our expert team guide you to the perfect venue. Free consultation, no commitment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/halls"
                className="group flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-aura-amber to-aura-gold text-aura-black text-sm font-semibold hover:shadow-amber-glow transition-all duration-300 hover:scale-105"
              >
                Browse Halls <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl glass border border-white/10 text-aura-cream text-sm font-medium hover:border-aura-amber/40 transition-all duration-300"
              >
                Free Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
