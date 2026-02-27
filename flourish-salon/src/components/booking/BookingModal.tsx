"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useBookingStore } from "@/stores/bookingStore";
import Step1Service from "./Step1_Service";
import Step2Branch from "./Step2_Branch";
import Step3DateTime from "./Step3_DateTime";
import Step4Details from "./Step4_Details";
import Step5Confirm from "./Step5_Confirm";
import BookingSuccess from "./BookingSuccess";

const STEP_LABELS = ["Service", "Branch", "Date & Time", "Details", "Confirm"];

function canProceed(step: number, store: ReturnType<typeof useBookingStore.getState>) {
  switch (step) {
    case 1: return !!store.selectedService;
    case 2: return !!store.selectedBranch;
    case 3: return !!store.selectedDate && !!store.selectedTime;
    case 4: {
      const cleaned = store.customerPhone.replace(/[\s-]/g, "");
      return store.customerName.trim().length >= 2 && /^03\d{9}$/.test(cleaned);
    }
    default: return true;
  }
}

export default function BookingModal() {
  const store = useBookingStore();
  const { isOpen, step, prevStep, isSuccess, closeModal, nextStep, prevStep_fn, reset } = store;
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const direction = step >= prevStep ? 1 : -1;

  const handleClose = () => {
    closeModal();
    setTimeout(reset, 300);
  };

  if (!isOpen) return null;

  return (
    <div ref= { overlayRef } className = "fixed inset-0 z-50 flex items-center justify-center" onClick = {(e) => { if (e.target === overlayRef.current) handleClose(); }
}>
  {/* Backdrop */ }
  < motion.div className = "absolute inset-0 bg-deep/60 backdrop-blur-sm" initial = {{ opacity: 0 }} animate = {{ opacity: 1 }} exit = {{ opacity: 0 }} />

{/* Modal */ }
<motion.div
        className="relative z-10 bg-white w-full h-full md:h-auto md:max-h-[90vh] md:max-w-2xl md:rounded-2xl md:shadow-2xl flex flex-col overflow-hidden"
initial = {{ opacity: 0, y: 40, scale: 0.95 }}
animate = {{ opacity: 1, y: 0, scale: 1 }}
transition = {{ type: "spring", stiffness: 300, damping: 30 }}
      >
  {/* Progress bar */ }
{
  !isSuccess && (
    <div className="h-1 bg-charcoal/5" >
      <motion.div className="h-full bg-gold" initial = { false} animate = {{ width: (step / 5) * 100 + "%" }
} transition = {{ duration: 0.3 }} />
  </div>
        )}

{/* Header */ }
<div className="flex items-center justify-between px-6 py-4 border-b border-charcoal/5" >
  <div>
  {
    isSuccess?(
              <h2 className = "font-display font-semibold text-lg" > Booking Complete</ h2 >
            ) : (
  <>
  <h2 className= "font-display font-semibold text-lg" > Book Appointment </h2>
    < p className = "text-charcoal/50 text-xs" > Step { step } of 5 — { STEP_LABELS[step - 1] } </p>
      </>
            )}
</div>
  < button onClick = { handleClose } className = "p-1.5 rounded-lg hover:bg-charcoal/5 transition-colors" title = "Close" >
    <X size={ 20 } />
      </button>
      </div>

{/* Step indicators */ }
{
  !isSuccess && (
    <div className="flex items-center justify-center gap-2 py-3 border-b border-charcoal/5" >
    {
      STEP_LABELS.map((label, i) => (
        <div key= { label } className = "flex items-center gap-2" >
        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all ${i + 1 === step ? "bg-gold text-white" : i + 1 < step ? "bg-gold/20 text-gold" : "bg-charcoal/5 text-charcoal/30"
          }`} >
      { i + 1 < step ? "" : i + 1
}
</div>
{ i < STEP_LABELS.length - 1 && <div className={ `w-6 h-px ${i + 1 < step ? "bg-gold" : "bg-charcoal/10"}` } /> }
</div>
            ))}
</div>
        )}

{/* Content */ }
<div className="flex-1 overflow-y-auto px-6 py-5" >
  <AnimatePresence mode="wait" custom = { direction } >
  {
    isSuccess?(
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate = {{ opacity: 1, scale: 1 }} transition = {{ duration: 0.3 }}>
  <BookingSuccess />
  </motion.div>
            ) : (
  <motion.div
                key= { step }
custom = { direction }
initial = {{ x: direction * 60, opacity: 0 }}
animate = {{ x: 0, opacity: 1 }}
exit = {{ x: direction * -60, opacity: 0 }}
transition = {{ type: "spring", stiffness: 300, damping: 30 }}
              >
  { step === 1 && <Step1Service />}
{ step === 2 && <Step2Branch /> }
{ step === 3 && <Step3DateTime /> }
{ step === 4 && <Step4Details /> }
{ step === 5 && <Step5Confirm /> }
</motion.div>
            )}
</AnimatePresence>
  </div>

{/* Footer */ }
{
  !isSuccess && step < 5 && (
    <div className="flex items-center justify-between px-6 py-4 border-t border-charcoal/5" >
      <button
              onClick={ prevStep_fn }
  disabled = { step === 1
}
className = "px-5 py-2.5 rounded-full text-sm font-medium text-charcoal/60 hover:text-charcoal disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
  >
  Back
  </button>
  < button
onClick = { nextStep }
disabled = {!canProceed(step, useBookingStore.getState())}
className = "px-8 py-2.5 bg-gold text-white rounded-full text-sm font-semibold hover:bg-gold-light hover:text-charcoal transition-all disabled:opacity-40 disabled:cursor-not-allowed"
  >
  Continue
  </button>
  </div>
        )}
</motion.div>
  </div>
  );
}
