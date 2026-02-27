import { createClient } from "@/lib/supabase/server";
import GalleryPageContent from "@/components/sections/GalleryPageContent";

export const metadata = {
  title: "Gallery | Flourish Salon by Aqsa Danish",
  description: "Browse our portfolio of bridal makeup, mehndi art, hair styling, facials, and nail art. Before & after transformations from Karachi's premier women's salon.",
};

export default async function GalleryPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("is_featured", true)
    .order("display_order");

  return <GalleryPageContent items={items || []} />;
}
