import { useBookingStore } from "@/stores/bookingStore";

export function useBooking() {
    return useBookingStore();
}
