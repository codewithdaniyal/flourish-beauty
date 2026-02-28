"use client";

import { CalendarDays, MessageCircle } from "lucide-react";
import { useBookingStore } from "@/stores/bookingStore";

export function StickyMobileBar() {
  const openModal = useBookingStore((s) => s.openModal);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/923272532766?text=Hi, I would like to book an appointment at Flourish Salon",
      "_blank"
    );
  };

  return (
    <div className= "fixed bottom-0 left-0 right-0 z-40 md:hidden" >
    <div className="flex h-16 bg-charcoal/95 backdrop-blur-md" >
      <button onClick={ () => openModal() } className = "flex-1 flex items-center justify-center gap-2 bg-gold text-white font-medium text-sm transition-colors hover:bg-gold-light hover:text-charcoal" >
        <CalendarDays size={ 18 } />
          < span > Book Appointment </span>
            </button>
            < button onClick = { handleWhatsApp } className = "flex-1 flex items-center justify-center gap-2 bg-green-600 text-white font-medium text-sm transition-colors hover:bg-green-700" >
              <MessageCircle size={ 18 } />
                < span > WhatsApp </span>
                </button>
                </div>
                </div>
  );
}
