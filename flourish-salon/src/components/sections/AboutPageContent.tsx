"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPageContent() {
    return (
        <>
        <section className= "relative h-[50vh] min-h-[400px] flex items-center justify-center bg-charcoal" >
        <div className="absolute inset-0 opacity-[0.03]" >
            <svg width="100%" height = "100%" >
                <defs>
                <pattern id="gp" x = "0" y = "0" width = "40" height = "40" patternUnits = "userSpaceOnUse" >
                    <circle cx="20" cy = "20" r = "1" fill = "#C9A84C" />
                        </pattern>
                        </defs>
                        < rect width = "100%" height = "100%" fill = "url(#gp)" />
                            </svg>
                            </div>
                            < div className = "relative z-10 text-center px-6 mt-16" >
                                <motion.h1 
                        className="font-display font-semibold text-5xl md:text-7xl text-cream"
    initial = {{ opacity: 0, y: 30 }
}
animate = {{ opacity: 1, y: 0 }}
transition = {{ duration: 0.7 }}
                    >
    Our Story
        </motion.h1>
        < div className = "flex items-center justify-center gap-3 mt-4" >
            <span className="h-px w-12 bg-gold" />
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    <span className="h-px w-12 bg-gold" />
                        </div>
                        < motion.p
className = "text-gold text-base md:text-lg mt-4 max-w-lg mx-auto"
initial = {{ opacity: 0 }}
animate = {{ opacity: 1 }}
transition = {{ delay: 0.3 }}
                    >
    Crafting beauty with passion and precision
        </motion.p>
        </div>
        </section>

        < section className = "py-20 md:py-32 bg-cream text-charcoal" >
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center" >
                <motion.div initial={ { opacity: 0, x: -30 } } whileInView = {{ opacity: 1, x: 0 }} viewport = {{ once: true }}>
                    <div className="aspect-[3/4] bg-gold/10 rounded-2xl border border-gold/20 flex items-center justify-center p-8" >
                        <div className="w-full h-full border border-gold/50 rounded-xl flex items-center justify-center opacity-50 relative overflow-hidden" >
                            <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/5 to-transparent" > </div>
                                < span className = "font-display text-4xl text-charcoal/20" > Aqsa Danish </span>
                                    </div>
                                    </div>
                                    </motion.div>
                                    < motion.div initial = {{ opacity: 0, x: 30 }} whileInView = {{ opacity: 1, x: 0 }} viewport = {{ once: true }}>
                                        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" > The Journey of Flourish </h2>
                                            < div className = "space-y-4 text-charcoal/80 leading-relaxed font-body" >
                                                <p>Founded by Aqsa Danish with a singular vision: to create a sanctuary where every woman feels celebrated, beautiful, and empowered.What started as an intimate studio has now blossomed into Karachi's premier destination for luxury salon services across three specialized locations.</p>
                                                    < p > At Flourish Salon, we believe that beauty is an art form.Whether it's our signature bridal makeovers, precise threading techniques, or organic skin treatments, every service is executed with an uncompromising commitment to excellence.</p>
                                                        < p > Our team of master stylists and skilled artists undergo continuous training to stay at the forefront of global beauty trends, ensuring that when you sit in our chair, you're receiving world-class expertise tailored to your unique elegance.</p>
                                                            </div>
                                                            </motion.div>
                                                            </div>
                                                            </section>
                                                            </>
    );
}
