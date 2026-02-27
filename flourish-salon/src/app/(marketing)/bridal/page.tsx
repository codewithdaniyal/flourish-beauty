import { createClient } from "@/lib/supabase/server";
import BridalPageContent from "@/components/sections/BridalPageContent";

export const metadata = {
  title: "Bridal Packages | Flourish Salon by Aqsa Danish",
  description: "Karachi's most trusted bridal salon. Exclusive, Luxury & Signature bridal packages starting from PKR 12,000. 500+ brides served across 3 branches.",
};

export default async function BridalPage() {
  const supabase = await createClient();
  const { data: testimonials } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_bridal", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(6);

  return <BridalPageContent testimonials={testimonials || []} />;
}
