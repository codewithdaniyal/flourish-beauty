"use client";

import { motion } from "framer-motion";

const services = [
  { icon: "\u{1F486}\u{200D}\u{2640}\u{FE0F}", name: "Threading", priceFrom: 200, desc: "Expert eyebrow & face threading with precision", href: "/services" },
  { icon: "\u{1FA92}", name: "Waxing", priceFrom: 300, desc: "Organic & Rica waxing for silky smooth skin", href: "/services" },
  { icon: "\u{1F48D}", name: "Bridal", priceFrom: 12000, desc: "Complete bridal packages for your perfect day", href: "/bridal" },
  { icon: "\u{1F485}", name: "Nails & Add-Ons", priceFrom: 1000, desc: "Extensions, lenses, jewellery & more", href: "/services" },
  { icon: "\u{1F486}", name: "Massage", priceFrom: 1500, desc: "Morocco, full body, jacuzzi spa treatments", href: "/services" },
  { icon: "\u{1F33F}", name: "Mehndi", priceFrom: 800, desc: "Bridal, engagement & party mehndi artistry", href: "/services" },
];

export default function ServicesGrid() {
  return (
    <section id= "services" className = "py-20 md:py-28 bg-cream" >
      <div className="mx-auto max-w-7xl px-6 lg:px-8" >
        {/* Heading */ }
        < div className = "text-center mb-16" >
          <motion.h2
            className="font-display font-semibold text-4xl md:text-5xl text-charcoal"
  initial = {{ opacity: 0, y: 30 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ duration: 0.6 }}
          >
  Our Services
    </motion.h2>
    < div className = "flex items-center justify-center gap-3 mt-4" >
      <span className="h-px w-12 bg-gold" />
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="h-px w-12 bg-gold" />
            </div>
            < motion.p
className = "text-charcoal/60 text-base md:text-lg mt-4 max-w-lg mx-auto"
initial = {{ opacity: 0 }}
whileInView = {{ opacity: 1 }}
viewport = {{ once: true }}
transition = {{ delay: 0.2, duration: 0.6 }}
          >
  From threading to bridal packages — crafted with expertise and care
    </motion.p>
    </div>

{/* Grid */ }
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" >
{
  services.map((svc, i) => (
    <motion.div
              key= { svc.name }
              className = "bg-white rounded-2xl border border-cream p-8 transition-colors hover:border-gold group cursor-pointer"
              initial = {{ opacity: 0, y: 40 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ delay: i * 0.1, duration: 0.5 }}
whileHover = {{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
  <span className="text-4xl block mb-4" > { svc.icon } </span>
    < h3 className = "font-display font-semibold text-2xl text-charcoal mb-1" > { svc.name } </h3>
      < p className = "text-gold font-medium text-sm mb-3" > Starting from PKR { svc.priceFrom.toLocaleString() } </p>
        < p className = "text-charcoal/60 text-sm mb-4" > { svc.desc } </p>
          < a href = { svc.href } className = "text-gold text-sm font-medium group-hover:underline underline-offset-4 transition-all" >
            { "Explore "}
            </a>
            </motion.div>
          ))}
</div>
  </div>
  </section>
  );
}
