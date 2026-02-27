"use client";

import { useState } from "react";
import { useBookingStore } from "@/stores/bookingStore";

export default function Step4Details() {
  const { customerName, customerPhone, customerEmail, notes, setCustomer } = useBookingStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validatePhone = (phone: string) => {
    const cleaned = phone.replace(/[\s-]/g, "");
    return /^03\d{9}$/.test(cleaned);
  };

  const handleNameChange = (v: string) => {
    setCustomer({ name: v });
    if (v.trim().length < 2) setErrors((e) => ({ ...e, name: "Name is required" }));
    else setErrors((e) => { const { name, ...rest } = e; return rest; });
  };

  const handlePhoneChange = (v: string) => {
    setCustomer({ phone: v });
    if (v.length >= 4 && !validatePhone(v)) setErrors((e) => ({ ...e, phone: "Format: 03XX-XXXXXXX" }));
    else setErrors((e) => { const { phone, ...rest } = e; return rest; });
  };

  return (
    <div className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Full Name <span className="text-rose">*</span></label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="e.g. Ayesha Khan"
          className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
            errors.name ? "border-rose" : "border-charcoal/10 focus:border-gold"
          }`}
        />
        {errors.name && <p className="text-rose text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Phone Number <span className="text-rose">*</span></label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-charcoal/40"></span>
          <input
            type="tel"
            value={customerPhone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            placeholder="03XX-XXXXXXX"
            className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
              errors.phone ? "border-rose" : "border-charcoal/10 focus:border-gold"
            }`}
          />
        </div>
        {errors.phone && <p className="text-rose text-xs mt-1">{errors.phone}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Email <span className="text-charcoal/30">(optional)</span></label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomer({ email: e.target.value })}
          placeholder="ayesha@example.com"
          className="w-full px-4 py-3 rounded-xl border border-charcoal/10 text-sm focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Special Requests <span className="text-charcoal/30">(optional)</span></label>
        <textarea
          value={notes}
          onChange={(e) => setCustomer({ notes: e.target.value })}
          placeholder="Any special requests or preferences..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-charcoal/10 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
        />
      </div>
    </div>
  );
}
