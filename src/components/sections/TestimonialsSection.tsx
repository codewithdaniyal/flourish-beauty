"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Ayesha Khan", service: "Bridal Package", rating: 5, text: "Absolutely stunning bridal look! The team at Flourish made my wedding day truly magical. The attention to detail was beyond my expectations." },
  { name: "Fatima Ahmed", service: "Mehndi", rating: 5, text: "The mehndi design was gorgeous and lasted beautifully through my entire wedding week. Uroosa did an incredible job with intricate patterns." },
  { name: "Sara Malik", service: "Waxing & Facial", rating: 5, text: "I have been coming to Flourish for over 2 years now. Their Rica waxing is the best in Karachi. The staff is professional and the ambiance is lovely." },
  { name: "Hira Syed", service: "Bridal Package", rating: 5, text: "The Signature Bridal package was worth every penny. From makeup to hair to dupatta setting, everything was absolutely perfect." },
  { name: "Nadia Hussain", service: "Hair & Spa", rating: 5, text: "The Jacuzzi Spa treatment was so relaxing and rejuvenating. This is my go-to salon for a luxury self-care day. Highly recommend!" },
  { name: "Zainab Ali", service: "Threading", rating: 5, text: "Best threading in Gulshan! Quick, precise, and very affordable. The staff always makes me feel welcome." },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.h2
            className="font-display font-semibold text-4xl md:text-5xl text-charcoal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            What Our Brides Say
          </motion.h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="h-px w-12 bg-gold" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="h-px w-12 bg-gold" />
          </div>
        </div>

        {/* Mobile: horizontal scroll / Desktop: 3-col grid */}
        <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory md:snap-none scrollbar-hide">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="min-w-[300px] md:min-w-0 snap-center bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              {/* Review */}
              <p className="font-display italic text-lg md:text-xl text-charcoal leading-relaxed flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              {/* Customer */}
              <div>
                <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                <p className="text-charcoal/50 text-xs">{t.service}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof badge */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 bg-gold/10 text-gold border border-gold/20 rounded-full px-6 py-2 text-sm font-medium">
            <span className="flex -space-x-2">
              {[1,2,3].map((n) => (<span key={n} className="w-6 h-6 rounded-full bg-gold/30 border-2 border-cream inline-block" />))}
            </span>
            500+ Happy Clients
          </span>
        </motion.div>
      </div>
    </section>
  );
}
