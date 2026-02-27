"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useBookingStore } from "@/stores/bookingStore";

interface ServiceRow {
  id: string;
  name: string;
  price_min: number;
  price_max: number | null;
  duration_minutes: number | null;
  category_id: string | null;
  is_featured: boolean | null;
  display_order: number | null;
}

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  display_order: number | null;
  services: ServiceRow[];
}

interface Props {
  categories: CategoryRow[];
}

const CATEGORY_ICONS: Record<string, string> = {
  threading: "\u{1F9F5}",
  "waxing-rica": "\u{1FA92}",
  "bridal-packages": "\u{1F48D}",
  massage: "\u{1F486}",
  mehndi: "\u{1F33F}",
  "add-ons": "\u{1F485}",
  facial: "\u{2728}",
};

/* Detect waxing items that have Organic/Rica pairs */
function parseWaxingPairs(services: ServiceRow[]) {
  const pairs: Array<{ baseName: string; organic: number | null; rica: number | null; id: string }> = [];
  const standalone: ServiceRow[] = [];
  const seen = new Set<string>();

  for (const svc of services) {
    if (svc.name.includes("(Organic)")) {
      const base = svc.name.replace(" (Organic)", "").trim();
      const ricaSvc = services.find((s) => s.name === base + " (Rica)");
      if (ricaSvc && !seen.has(base)) {
        pairs.push({ baseName: base, organic: svc.price_min, rica: ricaSvc.price_min, id: svc.id });
        seen.add(base);
      }
    } else if (svc.name.includes("(Rica)")) {
      const base = svc.name.replace(" (Rica)", "").trim();
      if (!seen.has(base)) {
        const orgSvc = services.find((s) => s.name === base + " (Organic)");
        if (!orgSvc) {
          standalone.push(svc);
        }
      }
    } else {
      standalone.push(svc);
    }
  }
  return { pairs, standalone };
}

export default function ServicesPageContent({ categories }: Props) {
  const [activeSection, setActiveSection] = useState(categories[0]?.slug || "");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const openModal = useBookingStore((s) => s.openModal);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    Object.values(sectionRefs.current).forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [categories]);

  const scrollTo = (slug: string) => {
    sectionRefs.current[slug]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const bridalSlug = "bridal-packages";
  const addOnsSlug = "add-ons";
  const waxingSlug = "waxing-rica";

  return (
    <>
    {/* Hero */ }
    < section className = "relative h-[50vh] min-h-[340px] flex items-center justify-center bg-charcoal overflow-hidden" >
      <div className="absolute inset-0 opacity-[0.03]" >
        <svg width="100%" height = "100%" > <defs><pattern id="sp" x = "0" y = "0" width = "40" height = "40" patternUnits = "userSpaceOnUse" > <circle cx="20" cy = "20" r = "1" fill = "#C9A84C" /> </pattern></defs > <rect width="100%" height = "100%" fill = "url(#sp)" /> </svg>
          </div>
          < div className = "relative z-10 text-center px-6" >
            <motion.h1 className="font-display font-semibold text-5xl md:text-7xl text-cream" initial = {{ opacity: 0, y: 30 }
} animate = {{ opacity: 1, y: 0 }} transition = {{ duration: 0.7 }}>
  Our Services
    </motion.h1>
    < div className = "flex items-center justify-center gap-3 mt-4" >
      <span className="h-px w-12 bg-gold" /> <span className="h-1.5 w-1.5 rounded-full bg-gold" /> <span className="h-px w-12 bg-gold" />
        </div>
        < motion.p className = "text-gold text-base md:text-lg mt-4 max-w-lg mx-auto" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} transition = {{ delay: 0.3, duration: 0.6 }}>
          Premium beauty services crafted with expertise and care
            </motion.p>
            </div>
            </section>

{/* Mobile category tabs */ }
<div className="sticky top-[72px] z-30 bg-cream/95 backdrop-blur-md border-b border-charcoal/5 lg:hidden" >
  <div className="flex gap-1 overflow-x-auto px-4 py-2 scrollbar-hide" >
  {
    categories.map((cat) => (
      <button key= { cat.slug } onClick = {() => scrollTo(cat.slug)} className = {`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all ${activeSection === cat.slug ? "bg-gold text-white" : "bg-charcoal/5 text-charcoal/60"}`}>
        { CATEGORY_ICONS[cat.slug] && <span className="mr-1"> { CATEGORY_ICONS[cat.slug]} </span> }
{ cat.name }
</button>
          ))}
</div>
  </div>

{/* Main content */ }
<section className="bg-cream py-12 md:py-20" >
  <div className="mx-auto max-w-7xl px-6 lg:px-8" >
    <div className="flex gap-12" >
      {/* Desktop sidebar */ }
      < aside className = "hidden lg:block w-56 shrink-0" >
        <div className="sticky top-28 space-y-1" >
          <p className="text-xs text-charcoal/40 font-medium tracking-wider mb-3 uppercase" > Categories </p>
{
  categories.map((cat) => (
    <button
                    key= { cat.slug }
                    onClick = {() => scrollTo(cat.slug)}
className = {`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all ${activeSection === cat.slug
  ? "bg-gold/10 text-gold font-medium border-l-2 border-gold"
  : "text-charcoal/60 hover:text-charcoal hover:bg-charcoal/3"
  }`}
                  >
  { CATEGORY_ICONS[cat.slug] && <span className="mr-2"> { CATEGORY_ICONS[cat.slug]} </span> }
{ cat.name }
</button>
                ))}
<div className="pt-4 mt-4 border-t border-charcoal/10" >
  <button onClick={ () => openModal() } className = "w-full py-3 bg-gold text-white rounded-full text-sm font-semibold hover:bg-gold-light hover:text-charcoal transition-all" >
    Book Now
      </button>
      </div>
      </div>
      </aside>

{/* Services content */ }
<div className="flex-1 min-w-0 space-y-16" >
{
  categories.map((cat, ci) => (
    <div key= { cat.slug } id = { cat.slug } ref = {(el) => { sectionRefs.current[cat.slug] = el; }} className = "scroll-mt-28" >
      <motion.div initial={ { opacity: 0, y: 30 } } whileInView = {{ opacity: 1, y: 0 }} viewport = {{ once: true, margin: "-100px" }} transition = {{ duration: 0.5 }}>
        {/* Category heading */ }
        < div className = "mb-6" >
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-charcoal" >
            { CATEGORY_ICONS[cat.slug] && <span className="mr-2"> { CATEGORY_ICONS[cat.slug]} </span> }
{ cat.name }
</h2>
  < div className = "h-0.5 w-16 bg-gold mt-3 rounded-full" />
    </div>

{/* ─── BRIDAL PACKAGES ─── */ }
{
  cat.slug === bridalSlug ? (
    <div className= "grid grid-cols-1 md:grid-cols-3 gap-6" >
    {
      cat.services.map((svc, i) => {
        const isMiddle = i === 1;
        const bgs = ["bg-gradient-to-br from-blush to-cream", "bg-gradient-to-br from-gold/20 to-cream border-2 border-gold", "bg-gradient-to-br from-charcoal to-deep text-cream"];
        const inclusions: Record<string, string[]> = {
          "Exclusive Bridal": ["Basic Bridal Makeup", "Hair Styling", "Dupatta Setting", "Nail Art"],
          "Luxury Bridal": ["HD Bridal Makeup", "Premium Hair Styling", "Dupatta Setting", "Nail Art", "Eyelash Application", "Trial Makeup"],
          "Signature Bridal": ["Luxury HD Makeup", "Signature Hair Styling", "Full Dupatta Draping", "Premium Nail Art", "Lenses", "Jewellery Setting", "Bridal Mehndi"],
        };
        return (
          <motion.div
                              key= { svc.id }
        className = {`rounded-2xl p-6 flex flex-col ${bgs[i] || bgs[0]} ${isMiddle ? "md:scale-105 md:shadow-xl relative z-10" : ""}`
      }
                              initial = {{ opacity: 0, y: 30 }}
                              whileInView = {{ opacity: 1, y: 0 }
}
viewport = {{ once: true }}
transition = {{ delay: i * 0.1, duration: 0.5 }}
                            >
  { isMiddle && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-charcoal text-gold text-xs font-semibold px-4 py-1 rounded-full" > Most Popular </span>}
<h3 className="font-display font-bold italic text-2xl mb-1" > { svc.name } </h3>
  < p className = {`text-2xl font-bold mb-4 ${i === 2 ? "text-gold" : "text-gold"}`}> PKR { svc.price_min.toLocaleString() } </p>
    < ul className = "space-y-2 flex-1 mb-6 text-sm" >
      {(inclusions[svc.name] || []).map((inc) => (
        <li key= { inc } className = "flex items-start gap-2" > <span className="text-gold" > </span>{inc}</li >
                                ))}
</ul>
  < button
onClick = {() => openModal({ id: svc.id, name: svc.name, price_min: svc.price_min, price_max: svc.price_max, duration_minutes: svc.duration_minutes, category: cat.name })}
className = {`w-full text-center py-3 rounded-full text-sm font-semibold transition-all hover:scale-105 ${i === 2 ? "bg-gold text-charcoal hover:bg-gold-light" : isMiddle ? "bg-charcoal text-gold hover:bg-deep" : "bg-gold text-charcoal hover:bg-gold-light"
  }`}
                              >
  Book This Package
    </button>
    </motion.div>
                          );
                        })}
</div>

                    /* ─── ADD-ONS ─── */
                    ) : cat.slug === addOnsSlug ? (
  <div className= "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" >
  {
    cat.services.map((svc, i) => (
      <motion.div
                            key= { svc.id }
                            className = "bg-white rounded-xl p-4 border border-charcoal/5 hover:border-gold/50 transition-all cursor-pointer group"
                            initial = {{ opacity: 0, y: 20 }}
                            whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ delay: i * 0.05, duration: 0.4 }}
onClick = {() => openModal({ id: svc.id, name: svc.name, price_min: svc.price_min, price_max: svc.price_max, duration_minutes: svc.duration_minutes, category: cat.name })}
                          >
  <p className="font-medium text-sm text-charcoal group-hover:text-gold transition-colors" > { svc.name } </p>
    < span className = "inline-block mt-2 text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-medium" >
      PKR { svc.price_min.toLocaleString() } { svc.price_max ? ` - ${svc.price_max.toLocaleString()}` : "" }
</span>
  </motion.div>
                        ))}
</div>

                    /* ─── WAXING with Organic/Rica pairs ─── */
                    ) : cat.slug === waxingSlug ? (() => {
  const { pairs, standalone } = parseWaxingPairs(cat.services);
  return (
    <div className= "bg-white rounded-2xl border border-charcoal/5 overflow-hidden" >
    {/* Header for paired items */ }
  {
    pairs.length > 0 && (
      <>
      <div className="grid grid-cols-[1fr_auto_auto] items-center px-6 py-3 bg-charcoal/3 border-b border-charcoal/5" >
        <span className="text-xs text-charcoal/50 font-medium uppercase tracking-wide" > Service </span>
          < span className = "text-xs text-gold font-semibold w-24 text-center" > Organic </span>
            < span className = "text-xs text-gold font-semibold w-24 text-center" > Rica </span>
              </div>
    {
      pairs.map((p, i) => (
        <motion.div
                                  key= { p.baseName }
                                  className = "grid grid-cols-[1fr_auto_auto] items-center px-6 py-3 border-b border-charcoal/5 last:border-b-0 hover:bg-gold/3 transition-colors"
                                  initial = {{ opacity: 0 }}
    whileInView = {{ opacity: 1 }
  }
  viewport = {{ once: true }
}
                                  transition = {{ delay: i * 0.04 }}
                                >
  <span className="text-sm text-charcoal" > { p.baseName } </span>
    < span className = "w-24 text-center text-sm font-medium text-charcoal" > { p.organic !== null ? `PKR ${p.organic.toLocaleString()}` : "-" } </span>
      < span className = "w-24 text-center text-sm font-medium text-gold" > { p.rica !== null ? `PKR ${p.rica.toLocaleString()}` : "-" } </span>
        </motion.div>
                              ))}
</>
                          )}
{/* Standalone items */ }
{
  standalone.length > 0 && (
    <>
    { pairs.length > 0 && <div className="h-px bg-charcoal/10 mx-6" /> }
                              {
    standalone.map((svc, i) => (
      <motion.div
                                  key= { svc.id }
                                  className = "flex items-center justify-between px-6 py-3 border-b border-charcoal/5 last:border-b-0 hover:bg-gold/3 transition-colors cursor-pointer"
                                  initial = {{ opacity: 0 }}
  whileInView = {{ opacity: 1 }
}
viewport = {{ once: true }}
transition = {{ delay: i * 0.04 }}
onClick = {() => openModal({ id: svc.id, name: svc.name, price_min: svc.price_min, price_max: svc.price_max, duration_minutes: svc.duration_minutes, category: cat.name })}
                                >
  <span className="text-sm text-charcoal" > { svc.name } </span>
    < span className = "text-sm font-medium text-gold" > PKR { svc.price_min.toLocaleString() } </span>
      </motion.div>
                              ))}
</>
                          )}
</div>
                      );
                    }) ()

  /* ─── DEFAULT: menu-style price list ─── */
  : (
    <div className = "bg-white rounded-2xl border border-charcoal/5 overflow-hidden">
                        {cat.services.map((svc, i) => (
      <motion.div
                            key= { svc.id }
                            className = "flex items-center gap-3 px-6 py-3.5 border-b border-charcoal/5 last:border-b-0 hover:bg-gold/3 transition-colors cursor-pointer group"
                            initial = {{ opacity: 0 }}
      whileInView = {{ opacity: 1 }}
      viewport = {{ once: true }}
      transition = {{ delay: i * 0.05 }}
      onClick = {() => openModal({ id: svc.id, name: svc.name, price_min: svc.price_min, price_max: svc.price_max, duration_minutes: svc.duration_minutes, category: cat.name })}
                          >
      <span className="text-sm text-charcoal group-hover:text-gold transition-colors" > { svc.name } </span>
    < span className = "flex-1 border-b border-dotted border-charcoal/15 mx-2 mt-1" />
    <span className="text-sm font-medium text-gold whitespace-nowrap" >
    PKR { svc.price_min.toLocaleString() }{ svc.price_max ? ` - ${svc.price_max.toLocaleString()}` : "" }
    </span>
    </motion.div>
    ))}
</div>
                    )}
</motion.div>
  </div>
              ))}
</div>
  </div>
  </div>
  </section>

{/* Mobile floating Book Now */ }
<div className="fixed bottom-20 right-4 z-30 lg:hidden" >
  <button onClick={ () => openModal() } className = "bg-gold text-white px-6 py-3 rounded-full text-sm font-semibold shadow-gold hover:bg-gold-light hover:text-charcoal transition-all hover:scale-105" >
    Book Now
      </button>
      </div>
      </>
  );
}

