import { create } from "zustand";

export interface BookingService {
  id: string;
  name: string;
  price_min: number;
  price_max: number | null;
  duration_minutes: number | null;
  category: string;
}

export interface BookingBranch {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface BookingStylist {
  id: string;
  name: string;
  role: string;
  photo_url: string | null;
  specialties: string[] | null;
}

interface BookingState {
  step: number;
  prevStep: number;
  isOpen: boolean;
  selectedService: BookingService | null;
  selectedBranch: BookingBranch | null;
  selectedStylist: BookingStylist | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes: string;
  isSubmitting: boolean;
  isSuccess: boolean;
  bookingId: string | null;
  openModal: (service?: BookingService) => void;
  closeModal: () => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep_fn: () => void;
  setService: (service: BookingService) => void;
  setBranch: (branch: BookingBranch) => void;
  setStylist: (stylist: BookingStylist | null) => void;
  setDate: (date: Date) => void;
  setTime: (time: string) => void;
  setCustomer: (data: { name?: string; phone?: string; email?: string; notes?: string }) => void;
  submitBooking: () => Promise<void>;
  reset: () => void;
}

const initialState = {
  step: 1,
  prevStep: 1,
  isOpen: false,
  selectedService: null,
  selectedBranch: null,
  selectedStylist: null,
  selectedDate: null,
  selectedTime: null,
  customerName: "",
  customerPhone: "",
  customerEmail: "",
  notes: "",
  isSubmitting: false,
  isSuccess: false,
  bookingId: null,
};

export const useBookingStore = create<BookingState>((set, get) => ({
  ...initialState,
  openModal: (service) =>
    set({
      isOpen: true,
      isSuccess: false,
      step: service ? 2 : 1,
      prevStep: 1,
      selectedService: service || null,
    }),
  closeModal: () => set({ isOpen: false }),
  setStep: (step) => set((s) => ({ prevStep: s.step, step })),
  nextStep: () => set((s) => ({ prevStep: s.step, step: Math.min(s.step + 1, 5) })),
  prevStep_fn: () => set((s) => ({ prevStep: s.step, step: Math.max(s.step - 1, 1) })),
  setService: (service) => set({ selectedService: service }),
  setBranch: (branch) => set({ selectedBranch: branch }),
  setStylist: (stylist) => set({ selectedStylist: stylist }),
  setDate: (date) => set({ selectedDate: date }),
  setTime: (time) => set({ selectedTime: time }),
  setCustomer: (data) =>
    set((s) => ({
      customerName: data.name ?? s.customerName,
      customerPhone: data.phone ?? s.customerPhone,
      customerEmail: data.email ?? s.customerEmail,
      notes: data.notes ?? s.notes,
    })),
  submitBooking: async () => {
    const s = get();
    set({ isSubmitting: true });
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: s.selectedService?.id,
          branch_id: s.selectedBranch?.id,
          stylist_id: s.selectedStylist?.id || null,
          booking_date: s.selectedDate?.toISOString().split("T")[0],
          booking_time: s.selectedTime,
          customer_name: s.customerName,
          customer_phone: s.customerPhone,
          customer_email: s.customerEmail || null,
          notes: s.notes || null,
          total_price: s.selectedService?.price_min || null,
        }),
      });
      const data = await res.json();
      if (data.success) {
        set({ isSuccess: true, isSubmitting: false, bookingId: data.bookingId });
      } else {
        throw new Error(data.error || "Booking failed");
      }
    } catch {
      set({ isSubmitting: false });
      alert("Something went wrong. Please try again or book via WhatsApp.");
    }
  },
  reset: () => set(initialState),
}));
