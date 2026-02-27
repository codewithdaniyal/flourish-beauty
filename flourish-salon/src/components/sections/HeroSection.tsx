"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useBookingStore } from "@/stores/bookingStore";

const wordVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  const openModal = useBookingStore((s) => s.openModal);

  return (
    <section id= "hero" className = "relative h-[100svh] flex items-center justify-center overflow-hidden" >
      <div className="absolute inset-0" style = {{ background: "linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 40%, #2A1F0E 100%)" }
} />
  < div className = "absolute inset-0 opacity-[0.05]" >
    <svg width="100%" height = "100%" >
      <defs>
      <pattern id="goldPattern" x = "0" y = "0" width = "60" height = "60" patternUnits = "userSpaceOnUse" >
        <path d="M30 0L60 30L30 60L0 30Z" fill = "none" stroke = "#C9A84C" strokeWidth = "0.5" />
          </pattern>
          </defs>
          < rect width = "100%" height = "100%" fill = "url(#goldPattern)" />
            </svg>
            </div>
            < motion.div
className = "absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full"
style = {{ background: "radial-gradient(ellipse, rgba(201,168,76,0.15) 0%, transparent 70%)", filter: "blur(60px)" }}
animate = {{ opacity: [0.5, 0.8, 0.5] }}
transition = {{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
  < div className = "relative z-10 text-center px-6 max-w-4xl mx-auto" >
    <motion.p className="text-gold text-xs tracking-[0.4em] mb-6 font-medium" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} transition = {{ delay: 0.2, duration: 0.8 }}>
\u2726 KARACHI'S PREMIER WOMEN'S SALON \u2726
  </motion.p>
  < h1 className = "font-display font-bold italic leading-[1.1]" >
    <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream" >
    {
      ["Where", "Beauty"].map((word, i) => (
        <motion.span key= { word } className = "inline-block mr-4" custom = { i } variants = { wordVariants } initial = "hidden" animate = "visible" > { word } </motion.span>
      ))
    }
      </span>
      < span className = "block text-5xl sm:text-6xl md:text-7xl lg:text-8xl mt-2" >
      {
        ["Meets"].map((word, i) => (
          <motion.span key= { word } className = "inline-block mr-4 text-cream" custom = { i + 2} variants = { wordVariants } initial = "hidden" animate = "visible" > { word } </motion.span>
            ))}
<motion.span className="inline-block text-gold" custom = { 3} variants = { wordVariants } initial = "hidden" animate = "visible" > Luxury </motion.span>
  </span>
  </h1>
  < motion.p className = "text-cream/60 text-base md:text-lg max-w-md mx-auto mt-6" initial = {{ opacity: 0, y: 20 }} animate = {{ opacity: 1, y: 0 }} transition = {{ delay: 0.9, duration: 0.6 }}>
    Premium salon services across 3 locations in Karachi - Bridal, Threading, Waxing, Mehndi & more
      </motion.p>
      < motion.div className = "flex flex-col sm:flex-row items-center justify-center gap-4 mt-8" initial = {{ opacity: 0, y: 20 }} animate = {{ opacity: 1, y: 0 }} transition = {{ delay: 1.1, duration: 0.6 }}>
        <button onClick={ () => openModal() } className = "bg-gold text-charcoal px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-gold-light hover:scale-105 shadow-gold" >
          Book Appointment
            </button>
            < a href = "#services" className = "border border-cream/40 text-cream px-8 py-4 rounded-full transition-all duration-300 hover:border-gold hover:text-gold" >
              View Services
                </a>
                </motion.div>
                </div>
                < motion.div className = "absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40" animate = {{ y: [0, 10, 0] }} transition = {{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                  <ChevronDown size={ 28 } />
                    </motion.div>
                    < div className = "absolute bottom-8 left-6 hidden md:block" >
                      <p className="text-cream/30 text-xs tracking-wide" > 3 Locations | Johar | Gulshan | North Nazimabad </p>
                        </div>
                        </section>
  );
}
