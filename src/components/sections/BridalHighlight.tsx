"use client";

import { motion } from "framer-motion";

const packages = [
  {
    name: "Exclusive",
    price: 12000,
    bg: "bg-blush",
    text: "text-charcoal",
    badge: "",
    features: ["Basic Bridal Makeup", "Hair Styling", "Dupatta Setting", "Nail Art"],
  },
  {
    name: "Luxury",
    price: 17000,
    bg: "bg-gold",
    text: "text-charcoal",
    badge: "Most Popular",
    features: ["HD Bridal Makeup", "Premium Hair Styling", "Dupatta Setting", "Nail Art", "Eyelash Application", "Engagement Look Trial"],
  },
  {
    name: "Signature",
    price: 20000,
    bg: "bg-deep border border-gold",
    text: "text-cream",
    badge: "",
    features: ["Luxury HD Makeup", "Signature Hair Styling", "Full Dupatta Draping", "Premium Nail Art", "Lenses", "Complete Jewellery Setting", "Bridal Mehndi"],
  },
];

export default function BridalHighlight() {
  return (
    <section id= "bridal" className = "relative py-20 md:py-28 bg-charcoal overflow-hidden" >
      {/* Decorative "Bridal" text */ }
      < div className = "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/3 select-none pointer-events-none hidden lg:block" >
        <span className="font-display text-[12rem] font-bold italic text-gold/[0.04] whitespace-nowrap" style = {{ writingMode: "vertical-lr", transform: "rotate(180deg)" }
}>
  Bridal
  </span>
  </div>

  < div className = "relative z-10 mx-auto max-w-7xl px-6 lg:px-8" >
    {/* Heading */ }
    < div className = "text-center mb-16" >
      <motion.h2
            className="font-display font-semibold text-4xl md:text-5xl text-cream"
initial = {{ opacity: 0, y: 30 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ duration: 0.6 }}
          >
  Bridal Packages
    </motion.h2>
    < div className = "flex items-center justify-center gap-3 mt-4" >
      <span className="h-px w-12 bg-gold" />
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="h-px w-12 bg-gold" />
            </div>
            < motion.p
className = "text-cream/50 text-base md:text-lg mt-4 max-w-lg mx-auto"
initial = {{ opacity: 0 }}
whileInView = {{ opacity: 1 }}
viewport = {{ once: true }}
transition = {{ delay: 0.2 }}
          >
  Make your special day unforgettable with our signature bridal services
    </motion.p>
    </div>

{/* Package Cards */ }
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch" >
{
  packages.map((pkg, i) => (
    <motion.div
              key= { pkg.name }
              className = {`rounded-3xl p-8 flex flex-col ${pkg.bg} ${pkg.text} ${pkg.badge ? "md:scale-105 md:shadow-2xl relative z-10" : ""}`}
initial = {{ opacity: 0, y: 40 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ delay: i * 0.15, duration: 0.6 }}
            >
{
  pkg.badge && (
    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-charcoal text-gold text-xs font-semibold px-4 py-1 rounded-full tracking-wide">
      { pkg.badge }
      </span>
              )
}
  < h3 className = "font-display font-bold italic text-3xl mb-2" > { pkg.name } </h3>
    < div className = "mb-6" >
      <span className="text-3xl font-bold" > PKR { pkg.price.toLocaleString() } </span>
        </div>
        < ul className = "space-y-3 flex-1 mb-8" >
        {
          pkg.features.map((f) => (
            <li key= { f } className = "flex items-start gap-2 text-sm" >
            <span className="text-gold mt-0.5" > </span>
            < span > { f } </span>
          </li>
          ))
        }
          </ul>
          < a
href = "#booking"
className = {`text-center py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 ${pkg.badge
  ? "bg-charcoal text-gold hover:bg-deep"
  : "bg-gold text-charcoal hover:bg-gold-light"
  }`}
              >
  Book This Package
    </a>
    </motion.div>
          ))}
</div>
  </div>
  </section>
  );
}
