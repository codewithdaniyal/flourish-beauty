"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GalleryPreview() {
    const items = [
        { id: 1, label: "Bridal Signature", height: "h-64", color: "from-gold/20 to-charcoal/80" },
        { id: 2, label: "Luminous Skin", height: "h-80", color: "from-blush/20 to-charcoal/80" },
        { id: 3, label: "Intricate Mehndi", height: "h-56", color: "from-sage/20 to-charcoal/80" },
        { id: 4, label: "Color Transformation", height: "h-72", color: "from-rose/20 to-charcoal/80" }
    ];

    return (
        <section className= "py-20 md:py-32 bg-cream text-charcoal" >
        <div className="max-w-7xl mx-auto px-6" >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" >
                <motion.div initial={ { opacity: 0, y: 20 } } whileInView = {{ opacity: 1, y: 0 }
} viewport = {{ once: true }}>
    <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4" > A Glimpse of Beauty </h2>
        < p className = "text-charcoal/70 max-w-xl text-lg" > Browse our portfolio of stunning transformations and see why Flourish is Karachi's trusted choice.</p>
            </motion.div>

            < motion.div initial = {{ opacity: 0, x: 20 }} whileInView = {{ opacity: 1, x: 0 }} viewport = {{ once: true }}>
                <Link href="/gallery" className = "group inline-flex items-center gap-3 bg-charcoal text-cream px-6 py-3 rounded-full font-medium hover:bg-gold hover:text-charcoal transition-all" >
                    View Full Gallery
                        < ArrowRight size = { 18} className = "transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                            </motion.div>
                            </div>

                            < div className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start" >
                            {
                                items.map((item, i) => (
                                    <motion.div
              key= { item.id }
              initial = {{ opacity: 0, y: 30 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ delay: i * 0.1, duration: 0.6 }}
className = {`relative w-full ${item.height} rounded-2xl overflow-hidden group cursor-pointer`}
            >
    <div className={ `w-full h-full bg-gradient-to-br ${item.color} transition-transform duration-700 group-hover:scale-105 flex items-center justify-center` }>
        <span className="font-display italic text-6xl text-white/[0.05] font-bold" > { String(item.id).padStart(2, '0') } </span>
            </div>
            < div className = "absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" >
                <p className="text-cream font-display text-xl" > { item.label } </p>
                    </div>
                    < Link href = "/gallery" className = "absolute inset-0 z-10" >
                        <span className="sr-only" > View Gallery </span>
                            </Link>
                            </motion.div>
          ))}
</div>
    </div>
    </section>
  );
}
