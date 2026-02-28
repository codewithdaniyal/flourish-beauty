export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            branches: {
                Row: {
                    id: string
                    name: string
                    address: string
                    phone: string
                    google_maps_url: string | null
                    is_active: boolean | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    name: string
                    address: string
                    phone: string
                    google_maps_url?: string | null
                    is_active?: boolean | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    name?: string
                    address?: string
                    phone?: string
                    google_maps_url?: string | null
                    is_active?: boolean | null
                    created_at?: string | null
                }
            }
            service_categories: {
                Row: {
                    id: string
                    name: string
                    slug: string
                    icon: string | null
                    display_order: number | null
                    is_active: boolean | null
                }
                Insert: {
                    id?: string
                    name: string
                    slug: string
                    icon?: string | null
                    display_order?: number | null
                    is_active?: boolean | null
                }
                Update: {
                    id?: string
                    name?: string
                    slug?: string
                    icon?: string | null
                    display_order?: number | null
                    is_active?: boolean | null
                }
            }
            services: {
                Row: {
                    id: string
                    category_id: string | null
                    name: string
                    description: string | null
                    price_min: number
                    price_max: number | null
                    duration_minutes: number | null
                    is_featured: boolean | null
                    is_active: boolean | null
                    display_order: number | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    category_id?: string | null
                    name: string
                    description?: string | null
                    price_min: number
                    price_max?: number | null
                    duration_minutes?: number | null
                    is_featured?: boolean | null
                    is_active?: boolean | null
                    display_order?: number | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    category_id?: string | null
                    name?: string
                    description?: string | null
                    price_min?: number
                    price_max?: number | null
                    duration_minutes?: number | null
                    is_featured?: boolean | null
                    is_active?: boolean | null
                    display_order?: number | null
                    created_at?: string | null
                }
            }
            stylists: {
                Row: {
                    id: string
                    branch_id: string | null
                    name: string
                    role: string
                    bio: string | null
                    photo_url: string | null
                    specialties: string[] | null
                    is_active: boolean | null
                    display_order: number | null
                }
                Insert: {
                    id?: string
                    branch_id?: string | null
                    name: string
                    role: string
                    bio?: string | null
                    photo_url?: string | null
                    specialties?: string[] | null
                    is_active?: boolean | null
                    display_order?: number | null
                }
                Update: {
                    id?: string
                    branch_id?: string | null
                    name?: string
                    role?: string
                    bio?: string | null
                    photo_url?: string | null
                    specialties?: string[] | null
                    is_active?: boolean | null
                    display_order?: number | null
                }
            }
            bookings: {
                Row: {
                    id: string
                    branch_id: string | null
                    stylist_id: string | null
                    service_id: string | null
                    customer_name: string
                    customer_phone: string
                    customer_email: string | null
                    booking_date: string
                    booking_time: string
                    status: string | null
                    notes: string | null
                    total_price: number | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    branch_id?: string | null
                    stylist_id?: string | null
                    service_id?: string | null
                    customer_name: string
                    customer_phone: string
                    customer_email?: string | null
                    booking_date: string
                    booking_time: string
                    status?: string | null
                    notes?: string | null
                    total_price?: number | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    branch_id?: string | null
                    stylist_id?: string | null
                    service_id?: string | null
                    customer_name?: string
                    customer_phone?: string
                    customer_email?: string | null
                    booking_date?: string
                    booking_time?: string
                    status?: string | null
                    notes?: string | null
                    total_price?: number | null
                    created_at?: string | null
                }
            }
            testimonials: {
                Row: {
                    id: string
                    customer_name: string
                    service_name: string | null
                    rating: number | null
                    review_text: string
                    photo_url: string | null
                    is_bridal: boolean | null
                    is_featured: boolean | null
                    source: string | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    customer_name: string
                    service_name?: string | null
                    rating?: number | null
                    review_text: string
                    photo_url?: string | null
                    is_bridal?: boolean | null
                    is_featured?: boolean | null
                    source?: string | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    customer_name?: string
                    service_name?: string | null
                    rating?: number | null
                    review_text?: string
                    photo_url?: string | null
                    is_bridal?: boolean | null
                    is_featured?: boolean | null
                    source?: string | null
                    created_at?: string | null
                }
            }
            gallery_items: {
                Row: {
                    id: string
                    category: string
                    before_url: string | null
                    after_url: string | null
                    caption: string | null
                    is_featured: boolean | null
                    display_order: number | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    category: string
                    before_url?: string | null
                    after_url?: string | null
                    caption?: string | null
                    is_featured?: boolean | null
                    display_order?: number | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    category?: string
                    before_url?: string | null
                    after_url?: string | null
                    caption?: string | null
                    is_featured?: boolean | null
                    display_order?: number | null
                    created_at?: string | null
                }
            }
        }
    }
}
