"use client";

import { useBookingStore } from "@/stores/bookingStore";
import { MapPin, Clock, User, Calendar, Loader2 } from "lucide-react";

export default function Step5Confirm() {
  const {
    selectedService, selectedBranch, selectedStylist, selectedDate, selectedTime,
    customerName, customerPhone, customerEmail, notes, isSubmitting, submitBooking,
  } = useBookingStore();

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi, I would like to book an appointment at Flourish Salon.\n\nService: ${selectedService?.name}\nBranch: ${selectedBranch?.name}\nDate: ${selectedDate?.toLocaleDateString("en-PK")}\nTime: ${selectedTime}\nName: ${customerName}\nPhone: ${customerPhone}${notes ? "\nNotes: " + notes : ""}\n\nPlease confirm. Thank you!`
    );
    window.open(`https://wa.me/923333927305?text=${msg}`, "_blank");
  };

  return (
    <div className="space-y-5">
      <div className="bg-cream rounded-xl p-5 space-y-3">
        {/* Service */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
            <Clock size={14} className="text-gold" />
          </div>
          <div>
            <p className="text-xs text-charcoal/50">Service</p>
            <p className="font-medium text-sm">{selectedService?.name}</p>
            <p className="text-gold text-xs">{selectedService?.duration_minutes} min</p>
          </div>
        </div>

        {/* Branch */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
            <MapPin size={14} className="text-gold" />
          </div>
          <div>
            <p className="text-xs text-charcoal/50">Branch</p>
            <p className="font-medium text-sm">{selectedBranch?.name}</p>
            <p className="text-charcoal/50 text-xs">{selectedBranch?.address}</p>
          </div>
        </div>

        {/* Stylist */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
            <User size={14} className="text-gold" />
          </div>
          <div>
            <p className="text-xs text-charcoal/50">Stylist</p>
            <p className="font-medium text-sm">{selectedStylist?.name || "Any Available"}</p>
          </div>
        </div>

        {/* Date & Time */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
            <Calendar size={14} className="text-gold" />
          </div>
          <div>
            <p className="text-xs text-charcoal/50">Date & Time</p>
            <p className="font-medium text-sm">
              {selectedDate?.toLocaleDateString("en-PK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
            <p className="text-gold text-xs">{selectedTime && (() => { const [h,m] = selectedTime.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; return (h%12||12) + ":" + String(m).padStart(2,"0") + " " + ap; })()}</p>
          </div>
        </div>

        {/* Customer */}
        <div className="pt-3 border-t border-charcoal/10 space-y-1 text-sm">
          <p><span className="text-charcoal/50">Name:</span> {customerName}</p>
          <p><span className="text-charcoal/50">Phone:</span> {customerPhone}</p>
          {customerEmail && <p><span className="text-charcoal/50">Email:</span> {customerEmail}</p>}
          {notes && <p><span className="text-charcoal/50">Notes:</span> {notes}</p>}
        </div>

        {/* Price */}
        <div className="pt-3 border-t border-charcoal/10">
          <div className="flex items-center justify-between">
            <span className="text-sm text-charcoal/50">Estimated Total</span>
            <span className="font-display font-bold text-2xl text-gold">PKR {selectedService?.price_min.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-3">
        <button
          onClick={submitBooking}
          disabled={isSubmitting}
          className="w-full py-3.5 bg-gold text-white rounded-full font-semibold text-sm hover:bg-gold-light hover:text-charcoal transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (<><Loader2 size={16} className="animate-spin" /> Confirming...</>) : "Confirm Booking"}
        </button>
        <button
          onClick={handleWhatsApp}
          className="w-full py-3 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
        >
          {"\ud83d\udcac"} Book via WhatsApp
        </button>
      </div>
    </div>
  );
}
