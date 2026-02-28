"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Instagram, Facebook, Phone } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
];

const branches = [
  { name: "Johar", phone: "0213 4613 005" },
  { name: "Gulshan", phone: "0213 4833 323" },
  { name: "North Nazimabad", phone: "0213 3384 218" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
  exit: { opacity: 0, transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const telLink = (phone: string) => "tel:" + phone.replace(/\s/g, "");

  return (
    <AnimatePresence>
    { isOpen && (
      <motion.div
          className= "fixed inset-0 z-50 bg-deep/95 backdrop-blur-xl flex flex-col"
  initial = {{ opacity: 0 }
}
animate = {{ opacity: 1 }}
exit = {{ opacity: 0 }}
transition = {{ duration: 0.3 }}
        >
  <div className="flex justify-end p-6" >
    <button
              onClick={ onClose }
title = "Close menu"
className = "text-cream/80 hover:text-gold transition-colors"
  >
  <X size={ 28 } />
    </button>
    </div>

    < motion.nav
className = "flex-1 flex flex-col items-center justify-center gap-6"
variants = { containerVariants }
initial = "hidden"
animate = "visible"
exit = "exit"
  >
{
  navLinks.map((link) => (
    <motion.a
                key= { link.label }
                href = { link.href }
                variants = { itemVariants }
                onClick = { onClose }
                className = "font-display text-5xl text-cream/90 tracking-wide hover:text-gold transition-colors duration-300"
    >
    { link.label }
    </motion.a>
  ))
}
  < motion.a
href = "/booking"
variants = { itemVariants }
onClick = { onClose }
className = "mt-4 bg-gold text-white px-10 py-3 rounded-full text-lg font-medium hover:bg-gold-light hover:text-charcoal transition-all duration-300"
  >
  Book Now
    </motion.a>
    </motion.nav>

    < motion.div
className = "pb-10 px-6"
initial = {{ opacity: 0 }}
animate = {{ opacity: 1 }}
transition = {{ delay: 0.5 }}
          >
  <div className="flex flex-col items-center gap-2 mb-6" >
  {
    branches.map((branch) => (
      <a
                  key= { branch.name }
                  href = { telLink(branch.phone)
  }
className = "flex items-center gap-2 text-gold text-sm"
  >
  <Phone size={ 14 } />
    < span className = "text-cream/60 text-xs" > { branch.name }: </span>
      < span > { branch.phone } </span>
      </a>
              ))}
</div>

  < div className = "flex items-center justify-center gap-6" >
    <a
                href="https://www.instagram.com/flourishsalon"
target = "_blank"
rel = "noopener noreferrer"
className = "text-cream/60 hover:text-gold transition-colors"
title = "Instagram"
  >
  <Instagram size={ 22 } />
    </a>
    < a
href = "https://www.facebook.com/flourishsalon"
target = "_blank"
rel = "noopener noreferrer"
className = "text-cream/60 hover:text-gold transition-colors"
title = "Facebook"
  >
  <Facebook size={ 22 } />
    </a>
    </div>
    </motion.div>
    </motion.div>
      )}
</AnimatePresence>
  );
}
