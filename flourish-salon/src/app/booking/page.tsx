"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/stores/bookingStore";

export default function BookingPage() {
    const router = useRouter();
    const openModal = useBookingStore(state => state.openModal);

    useEffect(() => {
        openModal();
        // Redirect back to home after opening the modal
        // Because the modal is global, it will stay open over the home page
        router.push("/");
    }, [openModal, router]);

    return (
        <div className= "min-h-screen bg-charcoal flex items-center justify-center" >
        <div className="w-8 h-8 rounded-full border-2 border-gold border-t-transparent animate-spin" />
            </div>
  );
}
