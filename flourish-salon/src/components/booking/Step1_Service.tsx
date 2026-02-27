"use client";

import { useEffect, useState } from "react";
import { useBookingStore, BookingService } from "@/stores/bookingStore";
import { createBrowserClient } from "@supabase/ssr";
import { Search } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  display_order: number | null;
}

interface ServiceRow {
  id: string;
  name: string;
  price_min: number;
  price_max: number | null;
  duration_minutes: number | null;
  category_id: string | null;
}

export default function Step1Service() {
  const { selectedService, setService } = useBookingStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [activeTab, setActiveTab] = useState<string>("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    (async () => {
      const { data: cats } = await supabase.from("service_categories").select("*").eq("is_active", true).order("display_order");
      const { data: svcs } = await supabase.from("services").select("*").eq("is_active", true).order("display_order");
      if (cats) { setCategories(cats); if (cats.length > 0) setActiveTab(cats[0].id); }
      if (svcs) setServices(svcs);
    })();
  }, []);

  const filtered = services.filter((s) => {
    const matchTab = s.category_id === activeTab;
    const matchSearch = search ? s.name.toLowerCase().includes(search.toLowerCase()) : true;
    return search ? matchSearch : matchTab;
  });

  const handleSelect = (svc: ServiceRow) => {
    const cat = categories.find((c) => c.id === svc.category_id);
    const mapped: BookingService = {
      id: svc.id,
      name: svc.name,
      price_min: svc.price_min,
      price_max: svc.price_max,
      duration_minutes: svc.duration_minutes,
      category: cat?.name || "",
    };
    setService(mapped);
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-charcoal/10 bg-cream/50 text-sm focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Category Tabs */}
      {!search && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeTab === cat.id
                  ? "bg-gold text-white"
                  : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10"
              }`}
            >
              {cat.icon && <span className="mr-1">{cat.icon}</span>}
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* Service Cards */}
      <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
        {filtered.map((svc) => (
          <button
            key={svc.id}
            onClick={() => handleSelect(svc)}
            className={`w-full text-left p-4 rounded-xl border transition-all ${
              selectedService?.id === svc.id
                ? "border-gold bg-gold/5"
                : "border-charcoal/10 hover:border-gold/50"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm text-charcoal">{svc.name}</p>
                <p className="text-gold text-xs mt-0.5">
                  PKR {svc.price_min.toLocaleString()}
                  {svc.price_max ? ` - ${svc.price_max.toLocaleString()}` : ""}
                </p>
              </div>
              {svc.duration_minutes && (
                <span className="text-xs bg-charcoal/5 text-charcoal/50 px-2 py-1 rounded-full">
                  {svc.duration_minutes} min
                </span>
              )}
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-charcoal/40 text-sm py-8">No services found</p>
        )}
      </div>
    </div>
  );
}
