"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
    return (
        <section className= "py-20 md:py-32 bg-charcoal text-cream relative overflow-hidden" >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center" >
                <motion.div initial={ { opacity: 0, scale: 0.95 } } whileInView = {{ opacity: 1, scale: 1 }
} viewport = {{ once: true }} transition = {{ duration: 0.7 }}>
    <div className="aspect-[4/5] rounded-3xl overflow-hidden relative border border-white/10 group" >
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 to-transparent z-10 opacity-50 group-hover:opacity-0 transition-opacity duration-500" > </div>
            < div className = "w-full h-full bg-deep flex items-center justify-center relative" >
                <span className="font-display text-8xl text-white/[0.03] absolute font-bold italic" > FLOURISH </span>
                    < div className = "text-center z-20" >
                        <h3 className="font-display text-3xl text-gold mb-2" > Aqsa Danish </h3>
                            < p className = "text-cream/50 text-sm tracking-widest uppercase" > Founder & Master Stylist </p>
                                </div>
                                </div>
                                </div>
                                </motion.div>

                                < motion.div initial = {{ opacity: 0, x: 30 }} whileInView = {{ opacity: 1, x: 0 }} viewport = {{ once: true }} transition = {{ duration: 0.7, delay: 0.2 }}>
                                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 leading-tight" >
                                        Crafting elegance since < span className = "text-gold italic" > day one.</span>
                                            </h2>
                                            < div className = "space-y-6 text-cream/70 font-body text-lg leading-relaxed mb-8" >
                                                <p>
                                                Flourish Salon is more than just a beauty destination; it is a sanctuary where artistry meets luxury.Under the vision of Aqsa Danish, we have redefined the salon experience in Karachi.
            </p>
                                                    <p>
              From our signature bridal transformations to our meticulous skin and hair care rituals, every detail is engineered to make you feel empowered, confident, and radiantly beautiful.
            </p>
    </div>

    < Link href = "/about" className = "group inline-flex items-center gap-3 text-gold font-medium hover:text-gold-light transition-colors" >
        <span className="relative" >
            Read Our Story
                < span className = "absolute -bottom-1 left-0 w-0 h-px bg-gold-light group-hover:w-full transition-all duration-300" />
                    </span>
                    < ArrowRight size = { 18} className = "transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                        </motion.div>
                        </div>
                        </section>
  );
}
