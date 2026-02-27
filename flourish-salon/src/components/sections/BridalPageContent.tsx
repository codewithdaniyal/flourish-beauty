"use client";

import { motion } from "framer-motion";
import { ChevronDown, Star, Phone, MapPin } from "lucide-react";
import { useBookingStore } from "@/stores/bookingStore";

interface Testimonial {
  id: string;
  customer_name: string;
  service_name: string | null;
  rating: number | null;
  review_text: string;
  is_bridal: boolean | null;
}

interface Props {
  testimonials: Testimonial[];
}

const PACKAGES = [
  {
    num: "01",
    name: "Exclusive",
    price: 12000,
    serviceId: null as string | null,
    bg: "bg-cream",
    accent: "text-charcoal",
    btnClass: "bg-gold text-charcoal hover:bg-gold-light",
    features: [
      "Full Arm Wax",
      "Full Leg Wax",
      "Under Arm Wax",
      "Hand & Feet Bleach",
      "Janseen 3D Facial",
      "Face Polish",
      "Face Bleach",
      "Whitening Mani & Pedicure",
      "Hair Trimming",
      "Wash & Paddle Dry",
      "Threading",
    ],
  },
  {
    num: "02",
    name: "Luxury",
    price: 17000,
    serviceId: null as string | null,
    bg: "bg-charcoal",
    accent: "text-cream",
    btnClass: "bg-gold text-charcoal hover:bg-gold-light",
    featured: true,
    features: [
      "Full Body Wax Rica",
      "Hand & Feet Bleach",
      "Brunovassari Whitening Facial with Device",
      "Whitening Bleach & Polish",
      "BCL SPA Manicure & Pedicure with Paraffin Wax",
      "10min Back Massage",
      "Hair Cut, Wash & Paddle Dry",
      "Threading",
      "Protein Mask",
      "Face Wax Rica",
    ],
  },
  {
    num: "03",
    name: "Signature",
    price: 20000,
    serviceId: null as string | null,
    bg: "bg-deep",
    accent: "text-cream",
    btnClass: "bg-gold text-charcoal hover:bg-gold-light",
    features: [
      "Guinot / 24K Gold Hydra Facial with Bleach & Polish",
      "Full Body Rica Wax (Bikini not included)",
      "Threading & Face Wax",
      "Haircut & Intensive Hair Treatment",
      "OPI Mani & Pedi with Paraffin",
      "Hand & Leg Exfoliation",
      "Back Massage",
    ],
  },
];

const MEHNDI = [
  { name: "Normal (per side)", price: "PKR 800 \u2013 2,000", desc: "Elegant designs for any occasion" },
  { name: "Engagement / Nikkah", price: "PKR 8,000+", desc: "Intricate patterns for your engagement" },
  { name: "Bridal Mehndi", price: "PKR 12,000+", desc: "Full bridal hands & feet artistry" },
  { name: "Uroosa Mehndi", price: "PKR 15,000+", desc: "Signature premium designs by Uroosa" },
];

const BRANCHES = [
  { name: "Johar", phone: "0213 4613 005", address: "R-6, Block-1, near Continental Bakery" },
  { name: "Gulshan", phone: "0213 4833 323", address: "Plot 217, Shop 2, KDA Market Block-3" },
  { name: "North Nazimabad", phone: "0213 3384 218", address: "Showroom 5, Plot 100, Block H" },
];

const fallbackTestimonials: Testimonial[] = [
  { id: "1", customer_name: "Ayesha Khan", service_name: "Luxury Bridal", rating: 5, review_text: "Absolutely stunning bridal look! The team at Flourish made my wedding day truly magical. The attention to detail was beyond my expectations.", is_bridal: true },
  { id: "2", customer_name: "Hira Syed", service_name: "Signature Bridal", rating: 5, review_text: "The Signature package was worth every penny. From makeup to hair to dupatta setting, everything was absolutely perfect.", is_bridal: true },
  { id: "3", customer_name: "Fatima Ahmed", service_name: "Exclusive Bridal", rating: 5, review_text: "I was so nervous about my wedding look but Flourish made everything seamless. My mehndi was gorgeous and lasted through the entire wedding week.", is_bridal: true },
];

export default function BridalPageContent({ testimonials }: Props) {
  const openModal = useBookingStore((s) => s.openModal);
  const reviews = testimonials.length > 0 ? testimonials : fallbackTestimonials;

  const handleBookPackage = (pkg: typeof PACKAGES[0]) => {
    openModal({
      id: pkg.serviceId || pkg.num,
      name: pkg.name + " Bridal Package",
      price_min: pkg.price,
      price_max: null,
      duration_minutes: 180,
      category: "Bridal Packages",
    });
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("Hi, I am interested in your bridal packages at Flourish Salon. Please share more details. Thank you!");
    window.open(`https://wa.me/923333927305?text=${msg}`, "_blank");
  };

  return (
    <>
    {/* ═══════ HERO ═══════ */ }
    < section className = "relative h-[100svh] flex items-center justify-center overflow-hidden bg-charcoal" >
      {/* Bokeh particles */ }
      < div className = "absolute inset-0 overflow-hidden" >
      {
        [
          { w: 300, h: 300, x: "10%", y: "20%", opacity: 0.08, delay: 0 },
          { w: 200, h: 200, x: "70%", y: "15%", opacity: 0.06, delay: 0.5 },
          { w: 400, h: 400, x: "50%", y: "60%", opacity: 0.1, delay: 1 },
          { w: 150, h: 150, x: "80%", y: "70%", opacity: 0.07, delay: 1.5 },
          { w: 250, h: 250, x: "20%", y: "75%", opacity: 0.05, delay: 0.8 },
          { w: 180, h: 180, x: "60%", y: "40%", opacity: 0.06, delay: 0.3 },
          ].map((b, i) => (
            <motion.div
              key= { i }
              className = "absolute rounded-full"
              style = {{
            width: b.w, height: b.h, left: b.x, top: b.y,
            background: "radial-gradient(circle, rgba(201,168,76,0.4) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
  animate = {{ scale: [1, 1.3, 1], opacity: [b.opacity, b.opacity * 1.5, b.opacity] }
}
transition = {{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: b.delay }}
            />
          ))}
</div>

{/* Content */ }
<div className="relative z-10 text-center px-6 max-w-4xl mx-auto" >
  <motion.div className="mb-4" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} transition = {{ delay: 0.2, duration: 0.8 }}>
    <span className="text-gold text-xs tracking-[0.4em] font-medium" >\u2726 FLOURISH BRIDAL \u2726 </span>
      </motion.div>

      < h1 className = "font-display font-bold italic leading-[1.05]" >
        <motion.span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream" initial = {{ y: 60, opacity: 0 }} animate = {{ y: 0, opacity: 1 }} transition = {{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          Your Perfect Bridal Day
            </motion.span>
            < motion.span className = "block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gold mt-2" initial = {{ y: 60, opacity: 0 }} animate = {{ y: 0, opacity: 1 }} transition = {{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              Begins Here
                </motion.span>
                </h1>

                < motion.p className = "text-cream/50 text-base md:text-lg max-w-md mx-auto mt-6" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} transition = {{ delay: 0.8 }}>
                  Karachi most trusted bridal salon serving 500 + brides
                    </motion.p>

                    < motion.div className = "mt-10" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} transition = {{ delay: 1.1 }}>
                      <a href="#packages" className = "inline-flex items-center gap-2 text-gold text-sm tracking-wide hover:text-gold-light transition-colors group" >
                        Explore Our Packages
                          < motion.span animate = {{ y: [0, 6, 0] }} transition = {{ duration: 1.5, repeat: Infinity }}> </motion.span>
                            </a>
                            </motion.div>
                            </div>

{/* Bottom gradient fade */ }
<div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
  </section>

{/* ═══════ PACKAGES ═══════ */ }
<section id="packages" className = "py-20 md:py-28 bg-cream scroll-mt-20" >
  <div className="mx-auto max-w-7xl px-6 lg:px-8" >
    <div className="text-center mb-16" >
      <motion.h2 className="font-display font-semibold text-4xl md:text-5xl text-charcoal" initial = {{ opacity: 0, y: 30 }} whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true, margin: "-100px" }} transition = {{ duration: 0.6 }}>
        Bridal Packages
          </motion.h2>
          < div className = "flex items-center justify-center gap-3 mt-4" >
            <span className="h-px w-12 bg-gold" /> <span className="h-1.5 w-1.5 rounded-full bg-gold" /> <span className="h-px w-12 bg-gold" />
              </div>
              < motion.p className = "text-charcoal/50 text-base mt-4 max-w-lg mx-auto" initial = {{ opacity: 0 }} whileInView = {{ opacity: 1 }} viewport = {{ once: true }} transition = {{ delay: 0.2 }}>
                Choose the perfect package for your special day
                  </motion.p>
                  </div>

                  < div className = "space-y-8" >
                  {
                    PACKAGES.map((pkg, i) => (
                      <motion.div
                key= { pkg.num }
                className = {`relative rounded-3xl overflow-hidden ${pkg.bg} ${pkg.accent} ${pkg.featured ? "ring-2 ring-gold" : ""}`}
initial = {{ opacity: 0, y: 40 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ delay: i * 0.15, duration: 0.6 }}
              >
{
  pkg.featured && (
    <div className="absolute top-0 left-0 right-0 h-1 bg-gold" />
                )
}
  < div className = "relative p-8 md:p-12" >
    {/* Decorative number */ }
    < span className = "absolute top-4 right-8 font-display text-[8rem] md:text-[12rem] font-bold italic leading-none opacity-[0.04] select-none pointer-events-none" >
      { pkg.num }
      </span>

      < div className = "relative z-10 flex flex-col md:flex-row md:items-start gap-8" >
        {/* Left: info */ }
        < div className = "flex-1" >
          <div className="flex items-center gap-3 mb-2" >
            { pkg.featured && <span className="text-xs bg-gold text-charcoal px-3 py-1 rounded-full font-semibold"> Most Popular</ span >}
</div>
  < h3 className = "font-display font-bold italic text-3xl md:text-4xl mb-2" > { pkg.name } </h3>
    < div className = "flex items-baseline gap-2 mb-6" >
      <span className="text-xs opacity-50" > PKR </span>
        < span className = "font-display font-bold text-4xl md:text-5xl text-gold" > { pkg.price.toLocaleString() } </span>
          </div>

{/* Features */ }
<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2" >
{
  pkg.features.map((f) => (
    <div key= { f } className = "flex items-start gap-2 text-sm" >
    <span className="text-gold mt-0.5 shrink-0" > </span>
  < span className = "opacity-80" > { f } </span>
  </div>
  ))
}
  </div>
  </div>

{/* Right: CTA */ }
<div className="flex flex-col gap-3 md:w-48 shrink-0" >
  <button
                        onClick={ () => handleBookPackage(pkg) }
className = {`w-full py-3.5 rounded-full text-sm font-semibold transition-all hover:scale-105 ${pkg.btnClass}`}
                      >
  Book This Package
    </button>
    < button onClick = { handleWhatsApp } className = "w-full py-3 rounded-full text-sm font-medium border border-current opacity-60 hover:opacity-100 transition-opacity" >
      WhatsApp Us
        </button>
        </div>
        </div>
        </div>
        </motion.div>
            ))}
</div>
  </div>
  </section>

{/* ═══════ BRIDAL GALLERY PREVIEW ═══════ */ }
<section className="py-20 md:py-28 bg-charcoal" >
  <div className="mx-auto max-w-7xl px-6 lg:px-8" >
    <div className="text-center mb-12" >
      <motion.h2 className="font-display font-semibold text-4xl md:text-5xl text-cream" initial = {{ opacity: 0, y: 30 }} whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true }} transition = {{ duration: 0.6 }}>
        Bridal Gallery
          </motion.h2>
          < div className = "flex items-center justify-center gap-3 mt-4" >
            <span className="h-px w-12 bg-gold" /> <span className="h-1.5 w-1.5 rounded-full bg-gold" /> <span className="h-px w-12 bg-gold" />
              </div>
              </div>

{/* Masonry Grid */ }
<div className="columns-2 md:columns-3 gap-4 space-y-4" >
{
  [
    { h: "h-64 md:h-80", caption: "Bridal Makeup" },
    { h: "h-48 md:h-64", caption: "Mehndi Art" },
    { h: "h-56 md:h-72", caption: "Hair Styling" },
    { h: "h-48 md:h-56", caption: "Dupatta Setting" },
    { h: "h-64 md:h-80", caption: "Jewellery & Accessories" },
    { h: "h-52 md:h-64", caption: "Nail Art" },
            ].map((item, i) => (
      <motion.div
                key= { i }
                className = {`relative ${item.h} rounded-2xl overflow-hidden group break-inside-avoid mb-4`}
style = {{ background: `linear-gradient(${135 + i * 30}deg, rgba(201,168,76,0.15), rgba(26,26,26,0.9))` }}
initial = {{ opacity: 0 }}
whileInView = {{ opacity: 1 }}
viewport = {{ once: true }}
transition = {{ delay: i * 0.1, duration: 0.5 }}
              >
  {/* Decorative pattern inside */ }
  < div className = "absolute inset-0 flex items-center justify-center" >
    <span className="font-display text-6xl md:text-7xl font-bold italic text-gold/10" > { String(i + 1).padStart(2, "0")}</span>
      </div>
{/* Hover overlay */ }
<div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4" >
  <p className="text-cream text-sm font-medium" > { item.caption } </p>
    </div>
    </motion.div>
            ))}
</div>

  < motion.div className = "text-center mt-10" initial = {{ opacity: 0 }} whileInView = {{ opacity: 1 }} viewport = {{ once: true }}>
    <a href="/gallery" className = "text-gold text-sm tracking-wide hover:text-gold-light transition-colors" >
      View Full Gallery
        </a>
        </motion.div>
        </div>
        </section>

{/* ═══════ MEHNDI SECTION ═══════ */ }
<section className="py-20 md:py-28 bg-cream" >
  <div className="mx-auto max-w-7xl px-6 lg:px-8" >
    <div className="text-center mb-16" >
      <motion.h2 className="font-display font-semibold text-4xl md:text-5xl text-charcoal" initial = {{ opacity: 0, y: 30 }} whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true }} transition = {{ duration: 0.6 }}>
        { "\ud83c\udf3f"} Mehndi Services
          </motion.h2>
          < div className = "flex items-center justify-center gap-3 mt-4" >
            <span className="h-px w-12 bg-gold" /> <span className="h-1.5 w-1.5 rounded-full bg-gold" /> <span className="h-px w-12 bg-gold" />
              </div>
              </div>

              < div className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" >
              {
                MEHNDI.map((m, i) => (
                  <motion.div
                key= { m.name }
                className = "bg-white rounded-2xl p-6 border border-charcoal/5 hover:border-gold/50 transition-all group cursor-pointer"
                initial = {{ opacity: 0, y: 30 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ delay: i * 0.1, duration: 0.5 }}
whileHover = {{ y: -6 }}
onClick = {() => openModal()}
              >
  <span className="text-3xl mb-3 block" > { "\ud83c\udf3f"} </span>
    < h3 className = "font-display font-semibold text-xl text-charcoal mb-1 group-hover:text-gold transition-colors" > { m.name } </h3>
      < p className = "text-gold font-bold text-lg mb-2" > { m.price } </p>
        < p className = "text-charcoal/50 text-sm" > { m.desc } </p>
          </motion.div>
            ))}
</div>
  </div>
  </section>

{/* ═══════ BRIDAL TESTIMONIALS ═══════ */ }
<section className="py-20 md:py-28 bg-charcoal" >
  <div className="mx-auto max-w-7xl px-6 lg:px-8" >
    <div className="text-center mb-12" >
      <motion.h2 className="font-display font-semibold text-4xl md:text-5xl text-cream" initial = {{ opacity: 0, y: 30 }} whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true }} transition = {{ duration: 0.6 }}>
        What Our Brides Say
          </motion.h2>
          < div className = "flex items-center justify-center gap-3 mt-4" >
            <span className="h-px w-12 bg-gold" /> <span className="h-1.5 w-1.5 rounded-full bg-gold" /> <span className="h-px w-12 bg-gold" />
              </div>
              </div>

              < div className = "flex md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory md:snap-none scrollbar-hide" >
              {
                reviews.map((t, i) => (
                  <motion.div
                key= { t.id }
                className = "min-w-[300px] md:min-w-0 snap-center bg-deep rounded-2xl p-8 border border-gold/10 flex flex-col"
                initial = {{ opacity: 0, y: 30 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ delay: i * 0.1, duration: 0.5 }}
              >
  <div className="flex gap-1 mb-4" >
  {
    Array.from({ length: t.rating || 5 }).map((_, si) => (
      <Star key= { si } size = { 14} className = "fill-gold text-gold" />
                  ))
  }
    </div>
    < p className = "font-display italic text-lg text-cream/80 leading-relaxed flex-1 mb-6" >
                  & ldquo; { t.review_text }& rdquo;
</p>
  < div >
  <p className="font-semibold text-cream text-sm" > { t.customer_name } </p>
{ t.service_name && <p className="text-gold/60 text-xs" > { t.service_name } </p> }
</div>
  </motion.div>
            ))}
</div>
  </div>
  </section>

{/* ═══════ BOOKING CTA ═══════ */ }
<section className="py-20 md:py-28 bg-gold" >
  <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center" >
    <motion.h2 className="font-display font-bold text-4xl md:text-5xl text-charcoal" initial = {{ opacity: 0, y: 30 }} whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true }} transition = {{ duration: 0.6 }}>
      Ready for Your Dream Look ?
        </motion.h2>
        < motion.p className = "text-charcoal/70 text-base md:text-lg mt-4 max-w-md mx-auto" initial = {{ opacity: 0 }} whileInView = {{ opacity: 1 }} viewport = {{ once: true }} transition = {{ delay: 0.2 }}>
          Contact us to schedule your bridal consultation
            </motion.p>

            < motion.div className = "flex flex-col sm:flex-row items-center justify-center gap-4 mt-8" initial = {{ opacity: 0, y: 20 }} whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true }} transition = {{ delay: 0.3 }}>
              <button onClick={ () => openModal() } className = "bg-charcoal text-gold px-8 py-4 rounded-full font-semibold transition-all hover:bg-deep hover:scale-105" >
                Book Appointment
                  </button>
                  < button onClick = { handleWhatsApp } className = "bg-green-600 text-white px-8 py-4 rounded-full font-semibold transition-all hover:bg-green-700 hover:scale-105" >
                    WhatsApp Us
                      </button>
                      </motion.div>

{/* Branch phones */ }
<motion.div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6" initial = {{ opacity: 0 }} whileInView = {{ opacity: 1 }} viewport = {{ once: true }} transition = {{ delay: 0.4 }}>
{
  BRANCHES.map((b) => (
    <div key= { b.name } className = "text-center" >
    <div className="inline-flex items-center gap-1 text-charcoal/70 text-xs mb-1" >
  <MapPin size={ 12} />
  <span>{ b.name } </span>
  </div>
  < div className = "flex items-center justify-center gap-1" >
  <Phone size={ 14} className = "text-charcoal" />
  <a href={`tel:${b.phone.replace(/\s/g, "")}`} className = "text-charcoal font-semibold text-sm hover:underline" > { b.phone } </a>
    </div>
    < p className = "text-charcoal/50 text-xs mt-0.5" > { b.address } </p>
      </div>
            ))}
</motion.div>
  </div>
  </section>
  </>
  );
}
