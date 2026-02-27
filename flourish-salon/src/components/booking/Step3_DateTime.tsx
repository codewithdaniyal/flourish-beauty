"use client";

import { useState, useMemo } from "react";
import { useBookingStore } from "@/stores/bookingStore";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIME_SLOTS = [
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00",
];

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hr = h % 12 || 12;
  return hr + ":" + String(m).padStart(2, "0") + " " + ampm;
}

export default function Step3DateTime() {
  const { selectedDate, selectedTime, setDate, setTime } = useBookingStore();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewMonth, viewYear]);

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    return d < today;
  };

  const isSunday = (day: number) => {
    return new Date(viewYear, viewMonth, day).getDay() === 0;
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && selectedDate.getMonth() === viewMonth && selectedDate.getFullYear() === viewYear;
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
    else setViewMonth(viewMonth - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
    else setViewMonth(viewMonth + 1);
  };

  const monthLabel = new Date(viewYear, viewMonth).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="space-y-5">
      {/* Calendar */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-1 rounded-lg hover:bg-charcoal/5 transition-colors"><ChevronLeft size={18} /></button>
          <span className="font-display font-semibold text-lg">{monthLabel}</span>
          <button onClick={nextMonth} className="p-1 rounded-lg hover:bg-charcoal/5 transition-colors"><ChevronRight size={18} /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {DAYS.map((d) => (
            <div key={d} className="text-xs text-charcoal/40 font-medium py-1">{d}</div>
          ))}
          {calendarDays.map((day, i) => (
            <div key={i} className="aspect-square flex items-center justify-center">
              {day !== null ? (
                <button
                  disabled={isPast(day) || isSunday(day)}
                  onClick={() => setDate(new Date(viewYear, viewMonth, day))}
                  className={`w-9 h-9 rounded-full text-sm transition-all ${
                    isSelected(day)
                      ? "bg-gold text-white font-semibold"
                      : isPast(day) || isSunday(day)
                      ? "text-charcoal/20 cursor-not-allowed"
                      : "hover:bg-gold/10 text-charcoal"
                  }`}
                >
                  {day}
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div>
          <p className="text-sm font-medium text-charcoal mb-3">
            Select Time for {selectedDate.toLocaleDateString("en-PK", { weekday: "short", month: "short", day: "numeric" })}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {TIME_SLOTS.map((t) => (
              <button
                key={t}
                onClick={() => setTime(t)}
                className={`py-2 px-1 rounded-lg text-xs font-medium transition-all ${
                  selectedTime === t
                    ? "bg-gold text-white"
                    : "bg-charcoal/5 text-charcoal/70 hover:bg-gold/10 hover:text-gold"
                }`}
              >
                {formatTime(t)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
