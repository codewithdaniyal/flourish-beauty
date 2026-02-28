import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { customer_name, service_name, rating, review_text, is_bridal } = body;

        // Validate
        if (!customer_name || !review_text || !rating) {
            return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
        }

        const supabase = await createClient();
        const { data, error } = await supabase.from('testimonials' as any).insert([
            {
                customer_name,
                service_name,
                rating,
                review_text,
                is_bridal: is_bridal || false,
                is_featured: false, // require manual approval to show up
                source: 'direct'
            }
        ] as any).select().single();

        if (error) throw error;

        return NextResponse.json({ success: true, review: data });
    } catch (error: any) {
        console.error("Review submission error:", error);
        return NextResponse.json({ success: false, error: error.message || "Something went wrong" }, { status: 500 });
    }
}
