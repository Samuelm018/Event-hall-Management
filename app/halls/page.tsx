"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { halls, cities, categories, capacityRanges } from "@/constants/halls";
import { HallCard } from "@/components/HallCard";

export default function HallsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCapacity, setSelectedCapacity] = useState(0);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    const cap = capacityRanges[selectedCapacity];
    return halls.filter((hall) => {
      const matchSearch =
        !searchQuery ||
        hall.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hall.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCity = selectedCity === "All" || hall.city === selectedCity;
      const matchCat =
        selectedCategory === "All" || hall.category === selectedCategory;
      const matchCap = hall.capacity >= cap.min && hall.capacity <= cap.max;
      const matchPrice = hall.price <= maxPrice;
      return matchSearch && matchCity && matchCat && matchCap && matchPrice;
    });
  }, [searchQuery, selectedCity, selectedCategory, selectedCapacity, maxPrice]);

  const activeFilterCount = [
    selectedCity !== "All",
    selectedCategory !== "All",
    selectedCapacity !== 0,
    maxPrice < 150000,
  ].filter(Boolean).length;

  function resetFilters() {
    setSelectedCity("All");
    setSelectedCategory("All");
    setSelectedCapacity(0);
    setMaxPrice(150000);
    setSearchQuery("");
  }

  const Sidebar = () => (
    <div className="space-y-8">
      {/* Filters Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-aura-amber" />
          <span className="font-mono text-xs tracking-widest uppercase text-aura-muted">
            Filters
          </span>
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-aura-amber text-aura-black text-[10px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs text-aura-rose hover:text-red-400 font-mono transition-colors flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Reset
          </button>
        )}
      </div>

      <div className="section-divider" />

      {/* City Filter */}
      <div>
        <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-4">
          City
        </h4>
        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                selectedCity === city
                  ? "bg-aura-amber/15 text-aura-amber border border-aura-amber/30"
                  : "bg-white/5 text-aura-muted border border-white/[0.07] hover:border-aura-amber/20 hover:text-aura-cream"
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="section-divider" />

      {/* Category Filter */}
      <div>
        <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-4">
          Event Type
        </h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-aura-amber/10 text-aura-amber border border-aura-amber/25"
                  : "text-aura-muted hover:text-aura-cream hover:bg-white/5 border border-transparent"
              }`}
            >
              <span>{cat}</span>
              {selectedCategory === cat && (
                <span className="w-1.5 h-1.5 rounded-full bg-aura-amber" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="section-divider" />

      {/* Capacity Filter */}
      <div>
        <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted mb-4">
          Capacity
        </h4>
        <div className="space-y-2">
          {capacityRanges.map((range, i) => (
            <button
              key={i}
              onClick={() => setSelectedCapacity(i)}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                selectedCapacity === i
                  ? "bg-aura-amber/10 text-aura-amber border border-aura-amber/25"
                  : "text-aura-muted hover:text-aura-cream hover:bg-white/5 border border-transparent"
              }`}
            >
              <span>{range.label}</span>
              {selectedCapacity === i && (
                <span className="w-1.5 h-1.5 rounded-full bg-aura-amber" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="section-divider" />

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-mono text-xs tracking-widest uppercase text-aura-muted">
            Max Price
          </h4>
          <span className="font-mono text-sm text-aura-amber">
            ₹{(maxPrice / 1000).toFixed(0)}K
          </span>
        </div>
        <input
          type="range"
          min={30000}
          max={150000}
          step={5000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #e8a04a ${
              ((maxPrice - 30000) / (150000 - 30000)) * 100
            }%, #2a2a35 ${
              ((maxPrice - 30000) / (150000 - 30000)) * 100
            }%)`,
          }}
        />
        <div className="flex justify-between mt-2 text-[10px] font-mono text-aura-border">
          <span>₹30K</span>
          <span>₹1.5L</span>
        </div>
      </div>
    </div>
  );

  return (
    <main className="page-wrapper pt-24 pb-20">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs tracking-widest uppercase text-aura-amber mb-3">
            ✦ All Venues
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-aura-cream mb-4">
            Discover <span className="italic font-light gradient-text">Premium Halls</span>
          </h1>
          <p className="text-aura-muted max-w-xl">
            Browse our handpicked collection of India's finest event spaces, filtered to find your perfect match.
          </p>
        </motion.div>
      </div>

      {/* Featured Section (Always Visible at Top) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-16">
        <div className="flex items-center gap-2 mb-8">
          <div className="h-px flex-1 bg-aura-border" />
          <span className="font-mono text-[10px] tracking-widest uppercase text-aura-amber px-4">
            Featured Selection
          </span>
          <div className="h-px flex-1 bg-aura-border" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {halls.filter(h => h.featured).slice(0, 3).map((hall, i) => (
            <HallCard key={`featured-${hall.id}`} hall={hall} index={i} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex gap-8">
          {/* ── STICKY SIDEBAR (Desktop) ────────── */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28">
              <div className="glass-card rounded-2xl p-6">
                <Sidebar />
              </div>
            </div>
          </aside>

          {/* ── MAIN CONTENT ────────── */}
          <div className="flex-1 min-w-0">
            {/* Search + Mobile Filter Bar */}
            <div className="flex gap-3 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                <input
                  type="text"
                  placeholder="Search halls, cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-aura-card border border-aura-border text-aura-cream placeholder-aura-muted text-sm focus:outline-none focus:border-aura-amber/50 transition-colors"
                />
              </div>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`lg:hidden flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                  activeFilterCount > 0
                    ? "border-aura-amber/30 text-aura-amber bg-aura-amber/10"
                    : "border-aura-border text-aura-muted bg-aura-card"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-aura-amber text-aura-black text-[9px] font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Sidebar Drawer */}
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden lg:hidden mb-6"
                >
                  <div className="glass-card rounded-2xl p-6">
                    <Sidebar />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-aura-muted font-mono">
                <span className="text-aura-cream font-medium">{filtered.length}</span> halls found
              </p>
            </div>

            {/* Hall Grid with AnimatePresence */}
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                  layout
                >
                  {filtered.map((hall, i) => (
                    <HallCard key={hall.id} hall={hall} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-24"
                >
                  <div className="w-16 h-16 rounded-2xl bg-aura-card border border-aura-border flex items-center justify-center mx-auto mb-4 text-aura-border">
                    <Search className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl text-aura-muted mb-2">No halls found</h3>
                  <p className="text-sm text-aura-border mb-6">Try adjusting your filters</p>
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2.5 rounded-xl bg-aura-amber/10 border border-aura-amber/25 text-aura-amber text-sm font-medium hover:bg-aura-amber/20 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
