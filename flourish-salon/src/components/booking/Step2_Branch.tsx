"use client";

import { useEffect, useState } from "react";
import { useBookingStore, BookingStylist } from "@/stores/bookingStore";
import { createBrowserClient } from "@supabase/ssr";
import { MapPin, Phone, User } from "lucide-react";

interface BranchRow {
  id: string;
  name: string;
  address: string;
  phone: string;
}

interface StylistRow {
  id: string;
  name: string;
  role: string;
  photo_url: string | null;
  specialties: string[] | null;
  branch_id: string | null;
}

export default function Step2Branch() {
  const { selectedBranch, selectedStylist, setBranch, setStylist } = useBookingStore();
  const [branches, setBranches] = useState<BranchRow[]>([]);
  const [stylists, setStylists] = useState<StylistRow[]>([]);

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    (async () => {
      const { data: b } = await supabase.from("branches").select("*").eq("is_active", true);
      const { data: s } = await supabase.from("stylists").select("*").eq("is_active", true);
      if (b) setBranches(b);
      if (s) setStylists(s);
    })();
  }, []);

  const branchStylists = stylists.filter((s) => s.branch_id === selectedBranch?.id);

  return (
    <div className="space-y-5">
      {/* Branch Selection */}
      <div>
        <p className="text-sm font-medium text-charcoal mb-3">Select Branch</p>
        <div className="space-y-2">
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => {
                setBranch({ id: branch.id, name: branch.name, address: branch.address, phone: branch.phone });
                setStylist(null);
              }}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedBranch?.id === branch.id
                  ? "border-gold bg-gold/5"
                  : "border-charcoal/10 hover:border-gold/50"
              }`}
            >
              <p className="font-medium text-sm">{branch.name}</p>
              <div className="flex items-center gap-1 mt-1 text-charcoal/50 text-xs">
                <MapPin size={12} />
                <span>{branch.address}</span>
              </div>
              <div className="flex items-center gap-1 mt-0.5 text-charcoal/50 text-xs">
                <Phone size={12} />
                <span>{branch.phone}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stylist Selection */}
      {selectedBranch && (
        <div>
          <p className="text-sm font-medium text-charcoal mb-3">Select Stylist (Optional)</p>
          <div className="space-y-2">
            {/* Any Available */}
            <button
              onClick={() => setStylist(null)}
              className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition-all ${
                selectedStylist === null ? "border-gold bg-gold/5" : "border-charcoal/10 hover:border-gold/50"
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center"><User size={18} className="text-gold" /></div>
              <div>
                <p className="font-medium text-sm">Any Available Stylist</p>
                <p className="text-xs text-charcoal/50">We will assign the best available</p>
              </div>
            </button>
            {branchStylists.map((s) => (
              <button
                key={s.id}
                onClick={() => setStylist({ id: s.id, name: s.name, role: s.role, photo_url: s.photo_url, specialties: s.specialties })}
                className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition-all ${
                  selectedStylist?.id === s.id ? "border-gold bg-gold/5" : "border-charcoal/10 hover:border-gold/50"
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-display font-bold text-lg">
                  {s.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-sm">{s.name}</p>
                  <p className="text-xs text-charcoal/50">{s.role}</p>
                  {s.specialties && s.specialties.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {s.specialties.slice(0, 3).map((sp) => (
                        <span key={sp} className="text-[10px] bg-gold/10 text-gold px-2 py-0.5 rounded-full">{sp}</span>
                      ))}
                    </div>
                  )}
                </div>
              </button>
            ))}
            {branchStylists.length === 0 && (
              <p className="text-charcoal/40 text-xs text-center py-2">No specific stylists listed for this branch</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
