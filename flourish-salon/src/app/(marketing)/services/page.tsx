import { createClient } from "@/lib/supabase/server";
import ServicesPageContent from "@/components/sections/ServicesPageContent";

export const metadata = {
  title: "Our Services | Flourish Salon by Aqsa Danish",
  description: "Browse our complete menu of salon services including threading, waxing, bridal packages, massage, mehndi, facials and add-ons across 3 branches in Karachi.",
};

interface ServiceRow {
  id: string;
  name: string;
  price_min: number;
  price_max: number | null;
  duration_minutes: number | null;
  category_id: string | null;
  is_featured: boolean | null;
  display_order: number | null;
}

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  display_order: number | null;
  services: ServiceRow[];
}

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("service_categories")
    .select("*, services(*)")
    .eq("is_active", true)
    .order("display_order");

  // Sort services within each category
  const sorted = (categories as CategoryRow[] | null)?.map((cat) => ({
    ...cat,
    services: cat.services?.sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99)) || [],
  })) || [];

  return <ServicesPageContent categories={sorted} />;
}
