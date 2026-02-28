import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { service_id, branch_id, stylist_id, booking_date, booking_time, customer_name, customer_phone, customer_email, notes, total_price } = body;

    if (!customer_name || !customer_phone || !booking_date || !booking_time) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const phoneRegex = /^03\d{2}-?\d{7}$/;
    if (!phoneRegex.test(customer_phone.replace(/\s/g, ""))) {
      return NextResponse.json({ success: false, error: "Invalid phone number format" }, { status: 400 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        service_id,
        branch_id,
        stylist_id,
        booking_date,
        booking_time,
        customer_name,
        customer_phone,
        customer_email,
        notes,
        total_price,
        status: "pending",
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, bookingId: data.id });
  } catch (err) {
    console.error("Booking API error:", err);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
