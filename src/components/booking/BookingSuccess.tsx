"use client";

import { motion } from "framer-motion";
import { useBookingStore } from "@/stores/bookingStore";

export default function BookingSuccess() {
  const { selectedService, selectedBranch, selectedStylist, selectedDate, selectedTime, customerName, bookingId, reset, closeModal } = useBookingStore();

  const handleAddCalendar = () => {
    const d = selectedDate!;
    const [hours, minutes] = selectedTime!.split(":").map(Number);
    const start = new Date(d);
    start.setHours(hours, minutes, 0);
    const end = new Date(start);
    end.setMinutes(end.getMinutes() + (selectedService?.duration_minutes || 60));
    const fmt = (dt: Date) => dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Flourish Salon - ${selectedService?.name || "Appointment"}`,
      `LOCATION:${selectedBranch?.address || "Flourish Salon"}`,
      `DESCRIPTION:Booking ID: ${bookingId}\\nService: ${selectedService?.name}\\nBranch: ${selectedBranch?.name}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flourish-booking.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi, I just booked at Flourish Salon!\n\nBooking ID: ${bookingId}\nService: ${selectedService?.name}\nBranch: ${selectedBranch?.name}\nDate: ${selectedDate?.toLocaleDateString("en-PK")}\nTime: ${selectedTime}\nName: ${customerName}\n\nPlease confirm my appointment. Thank you!`
    );
    window.open(`https://wa.me/923272532766?text=${msg}`, "_blank");
  };

  return (
    <div className= "flex flex-col items-center text-center py-6 px-4" >
    {/* Animated checkmark */ }
    < motion.div className = "w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-6" initial = {{ scale: 0 }
} animate = {{ scale: 1 }} transition = {{ type: "spring", stiffness: 200, delay: 0.1 }}>
  <svg width="40" height = "40" viewBox = "0 0 40 40" fill = "none" >
    <motion.path d="M10 20L17 27L30 13" stroke = "#22c55e" strokeWidth = "3" strokeLinecap = "round" strokeLinejoin = "round" initial = {{ pathLength: 0 }} animate = {{ pathLength: 1 }} transition = {{ duration: 0.5, delay: 0.3 }} />
      </svg>
      </motion.div>

      < motion.h2 className = "font-display font-bold text-3xl text-gold mb-2" initial = {{ opacity: 0, y: 10 }} animate = {{ opacity: 1, y: 0 }} transition = {{ delay: 0.4 }}>
        { "Booking Confirmed! \ud83c\udf38"}
        </motion.h2>
        < p className = "text-charcoal/60 text-sm mb-6" > Your appointment has been scheduled </p>

          < motion.div className = "w-full bg-cream rounded-xl p-5 text-left space-y-2 mb-6 text-sm" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} transition = {{ delay: 0.5 }}>
            { bookingId && <p className="text-charcoal/40 text-xs" > Booking ID: { bookingId.slice(0, 8) } </p>}
<p><span className="text-charcoal/50" > Service: </span> <span className="font-medium">{selectedService?.name}</span > </p>
  < p > <span className="text-charcoal/50" > Branch: </span> <span className="font-medium">{selectedBranch?.name}</span > </p>
{ selectedStylist && <p><span className="text-charcoal/50" > Stylist: </span> <span className="font-medium">{selectedStylist.name}</span > </p> }
<p><span className="text-charcoal/50" > Date: </span> <span className="font-medium">{selectedDate?.toLocaleDateString("en-PK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span > </p>
  < p > <span className="text-charcoal/50" > Time: </span> <span className="font-medium">{selectedTime}</span > </p>
    < div className = "pt-2 border-t border-charcoal/10 mt-2" >
      <p className="text-gold font-semibold text-base" > PKR { selectedService?.price_min.toLocaleString() } </p>
        </div>
        </motion.div>

        < div className = "flex flex-col gap-3 w-full" >
          <button onClick={ handleAddCalendar } className = "w-full py-3 bg-charcoal text-cream rounded-full text-sm font-medium hover:bg-deep transition-colors" >
            { "\ud83d\udcc5 Add to Calendar"}
            </button>
            < button onClick = { handleWhatsApp } className = "w-full py-3 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors" >
              { "\ud83d\udcac WhatsApp for Confirmation"}
              </button>
              < button onClick = {() => { reset(); }} className = "text-charcoal/50 text-sm hover:text-gold transition-colors mt-1" >
                Book Another Service
                  </button>
                  </div>
                  </div>
  );
}
