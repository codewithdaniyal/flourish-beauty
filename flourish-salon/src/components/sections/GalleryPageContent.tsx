"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Instagram } from "lucide-react";

interface GalleryItem {
  id: string;
  category: string;
  before_url: string | null;
  after_url: string | null;
  caption: string | null;
  is_featured: boolean | null;
  display_order: number | null;
}

interface Props {
  items: GalleryItem[];
}

const TABS = ["All", "Bridal", "Mehndi", "Hair", "Facial", "Nails"];

/* Placeholder items when Supabase has no data */
const PLACEHOLDER_ITEMS: GalleryItem[] = [
  { id: "p1", category: "Bridal", before_url: null, after_url: null, caption: "Signature Bridal Look", is_featured: true, display_order: 1 },
  { id: "p2", category: "Mehndi", before_url: null, after_url: null, caption: "Intricate Bridal Mehndi", is_featured: true, display_order: 2 },
  { id: "p3", category: "Hair", before_url: null, after_url: null, caption: "Elegant Updo Styling", is_featured: true, display_order: 3 },
  { id: "p4", category: "Bridal", before_url: null, after_url: null, caption: "HD Makeup Artistry", is_featured: true, display_order: 4 },
  { id: "p5", category: "Facial", before_url: null, after_url: null, caption: "24K Gold Hydra Facial", is_featured: true, display_order: 5 },
  { id: "p6", category: "Nails", before_url: null, after_url: null, caption: "Premium Nail Art", is_featured: true, display_order: 6 },
  { id: "p7", category: "Mehndi", before_url: null, after_url: null, caption: "Engagement Mehndi Design", is_featured: true, display_order: 7 },
  { id: "p8", category: "Hair", before_url: null, after_url: null, caption: "Bridal Hair Transformation", is_featured: true, display_order: 8 },
  { id: "p9", category: "Bridal", before_url: null, after_url: null, caption: "Luxury Bridal Package", is_featured: true, display_order: 9 },
  { id: "p10", category: "Facial", before_url: null, after_url: null, caption: "Guinot Facial Glow", is_featured: true, display_order: 10 },
  { id: "p11", category: "Nails", before_url: null, after_url: null, caption: "Gel Extensions", is_featured: true, display_order: 11 },
  { id: "p12", category: "Mehndi", before_url: null, after_url: null, caption: "Uroosa Signature Mehndi", is_featured: true, display_order: 12 },
];

const GRAD_COLORS: Record<string, string> = {
  Bridal: "from-gold/20 via-blush/30 to-charcoal/80",
  Mehndi: "from-sage/30 via-gold/10 to-charcoal/70",
  Hair: "from-rose/20 via-blush/20 to-charcoal/80",
  Facial: "from-gold/15 via-cream/20 to-charcoal/70",
  Nails: "from-blush/30 via-rose/20 to-charcoal/80",
};

/* Heights for masonry effect */
const HEIGHTS = ["h-56", "h-72", "h-64", "h-80", "h-60", "h-68", "h-56", "h-76", "h-64", "h-72", "h-60", "h-80"];

/* ─── Before/After Slider ─── */
function BeforeAfterSlider({ beforeUrl, afterUrl }: { beforeUrl: string; afterUrl: string }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !dragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full cursor-ew-resize select-none"
      onMouseDown={() => { dragging.current = true; }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onMouseMove={(e) => handleMove(e.clientX)}
      onTouchStart={() => { dragging.current = true; }}
      onTouchEnd={() => { dragging.current = false; }}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      {/* After (full) */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/30 to-charcoal/60" />
      {/* Before (clipped) */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal/60 to-gold/30" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      {/* Divider */}
      <div className="absolute top-0 bottom-0 w-0.5 bg-white z-10" style={{ left: pos + "%" }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
          <ChevronLeft size={12} className="text-charcoal -mr-1" />
          <ChevronRight size={12} className="text-charcoal -ml-1" />
        </div>
      </div>
      {/* Labels */}
      <span className="absolute top-3 left-3 text-xs bg-charcoal/70 text-white px-2 py-0.5 rounded z-10">Before</span>
      <span className="absolute top-3 right-3 text-xs bg-gold/80 text-charcoal px-2 py-0.5 rounded z-10">After</span>
    </div>
  );
}

/* ─── Lightbox ─── */
function Lightbox({ items, index, onClose, onPrev, onNext }: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  const grad = GRAD_COLORS[item.category] || GRAD_COLORS.Bridal;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-4xl mx-4 aspect-[4/3] rounded-2xl overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {item.before_url && item.after_url ? (
          <BeforeAfterSlider beforeUrl={item.before_url} afterUrl={item.after_url} />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${grad} flex items-center justify-center`}>
            <span className="font-display text-8xl font-bold italic text-white/10">{String(index + 1).padStart(2, "0")}</span>
          </div>
        )}
        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-6">
          <p className="text-cream font-display text-xl">{item.caption}</p>
          <p className="text-cream/50 text-xs mt-1">{item.category}</p>
        </div>
      </motion.div>

      {/* Close */}
      <button onClick={onClose} className="absolute top-6 right-6 text-cream/70 hover:text-cream transition-colors" title="Close">
        <X size={28} />
      </button>

      {/* Prev / Next */}
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-cream transition-colors" title="Previous">
        <ChevronLeft size={24} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-cream transition-colors" title="Next">
        <ChevronRight size={24} />
      </button>

      {/* Counter */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/50 text-sm">
        {index + 1} / {items.length}
      </div>
    </motion.div>
  );
}

/* ─── Main Gallery Page ─── */
export default function GalleryPageContent({ items }: Props) {
  const [activeTab, setActiveTab] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gallery = items.length > 0 ? items : PLACEHOLDER_ITEMS;
  const filtered = activeTab === "All" ? gallery : gallery.filter((it) => it.category === activeTab);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative h-[50vh] min-h-[340px] flex items-center justify-center bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%"><defs><pattern id="gp" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1" fill="#C9A84C"/></pattern></defs><rect width="100%" height="100%" fill="url(#gp)"/></svg>
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.h1 className="font-display font-semibold text-5xl md:text-7xl text-cream" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            Our Portfolio
          </motion.h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="h-px w-12 bg-gold" /><span className="h-1.5 w-1.5 rounded-full bg-gold" /><span className="h-px w-12 bg-gold" />
          </div>
          <motion.p className="text-gold text-base md:text-lg mt-4 max-w-lg mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            A showcase of our finest work
          </motion.p>
        </div>
      </section>

      {/* ═══════ FILTER TABS ═══════ */}
      <div className="sticky top-[72px] z-30 bg-cream/95 backdrop-blur-md border-b border-charcoal/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-gold text-white"
                    : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════ GALLERY GRID ═══════ */}
      <section className="py-12 md:py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => {
                const grad = GRAD_COLORS[item.category] || GRAD_COLORS.Bridal;
                const h = HEIGHTS[i % HEIGHTS.length];
                const hasBnA = item.before_url && item.after_url;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.03 }}
                    className={`break-inside-avoid mb-4 rounded-2xl overflow-hidden cursor-pointer group relative ${h}`}
                    onClick={() => openLightbox(i)}
                  >
                    {hasBnA ? (
                      <BeforeAfterSlider beforeUrl={item.before_url!} afterUrl={item.after_url!} />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${grad} transition-transform duration-500 group-hover:scale-[1.02]`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-display text-6xl md:text-7xl font-bold italic text-white/[0.07]">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                      </div>
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                      <p className="text-cream font-display text-lg font-medium">{item.caption}</p>
                      <p className="text-cream/50 text-xs mt-1">{item.category}</p>
                      {hasBnA && <span className="mt-2 inline-flex items-center text-xs text-gold bg-charcoal/60 px-2 py-0.5 rounded-full w-fit">Before & After</span>}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-charcoal/40 text-lg">No items in this category yet</p>
            </div>
          )}
        </div>
      </section>

      {/* ═══════ INSTAGRAM STRIP ═══════ */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2 className="font-display font-semibold text-4xl md:text-5xl text-cream" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              Follow Our Journey
            </motion.h2>
            <motion.div className="flex items-center justify-center gap-2 mt-4 text-gold" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <Instagram size={18} />
              <span className="text-sm font-medium">@flourishsalon_aqsadanish</span>
            </motion.div>
          </div>

          {/* Instagram Grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.a
                key={i}
                href="https://instagram.com/flourishsalon_aqsadanish"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square rounded-xl overflow-hidden group relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <div className={`w-full h-full bg-gradient-to-br ${
                  ["from-gold/20 to-charcoal/60", "from-blush/30 to-charcoal/70", "from-sage/20 to-charcoal/60",
                   "from-rose/20 to-charcoal/70", "from-gold/15 to-charcoal/60", "from-blush/20 to-charcoal/60"][i]
                } transition-transform duration-300 group-hover:scale-110`} />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                  <Instagram size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div className="text-center mt-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <a
              href="https://instagram.com/flourishsalon_aqsadanish"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-charcoal px-6 py-3 rounded-full text-sm font-semibold hover:bg-gold-light transition-all hover:scale-105"
            >
              <Instagram size={16} />
              Follow on Instagram
            </a>
          </motion.div>
        </div>
      </section>

      {/* ═══════ LIGHTBOX ═══════ */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={filtered}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </>
  );
}
