"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { useBookingStore } from "@/stores/bookingStore";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const openModal = useBookingStore((s) => s.openModal);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 80);
  });

  const headerClass = `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? "bg-cream/95 backdrop-blur-md shadow-sm" : "bg-transparent"
    }`;

  const linkClass = (scrolled: boolean) =>
    `nav-link relative text-sm tracking-wide font-medium transition-colors duration-300 ${scrolled ? "text-charcoal hover:text-gold" : "text-white/90 hover:text-white"
    }`;

  return (
    <>
    <motion.header className= { headerClass } >
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" >
      <a href="/" className = "flex flex-col items-start" >
        <motion.span
              className="font-display text-2xl font-semibold tracking-[0.3em]"
  animate = {{ color: isScrolled ? "#1A1A1A" : "#C9A84C" }
}
transition = {{ duration: 0.4 }}
            >
  FLOURISH
  </motion.span>
  < motion.span
className = "text-[10px] tracking-widest font-medium"
animate = {{ color: isScrolled ? "#1A1A1A" : "rgba(255,255,255,0.8)" }}
transition = {{ duration: 0.4 }}
            >
  SALON BY AQSA DANISH
    </motion.span>
    </a>

    < div className = "hidden md:flex items-center gap-8" >
    {
      navLinks.map((link) => (
        <a key= { link.label } href = { link.href } className = { linkClass(isScrolled) } >
        { link.label }
        </a>
      ))
    }
      </div>

      < div className = "flex items-center gap-4" >
        <button
              onClick={ () => openModal() }
className = "hidden md:inline-flex items-center bg-gold text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-gold-light hover:text-charcoal hover:scale-105"
  >
  Book Now
    </button>
    < button
onClick = {() => setIsMobileOpen(true)}
className = "md:hidden"
title = "Open menu"
  >
  <Menu
                size={ 26 }
className = {`transition-colors duration-300 ${isScrolled ? "text-charcoal" : "text-white"}`}
              />
  </button>
  </div>
  </nav>
  </motion.header>

  < MobileNav isOpen = { isMobileOpen } onClose = {() => setIsMobileOpen(false)} />
    </>
  );
}
