-- Branches table
CREATE TABLE branches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  google_maps_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Service categories
CREATE TABLE service_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,           -- e.g., "Threading", "Waxing", "Bridal", "Massage"
  slug TEXT UNIQUE NOT NULL,
  icon TEXT,                    -- emoji or icon name
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true
);

-- Services table
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES service_categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price_min INTEGER NOT NULL,   -- in PKR
  price_max INTEGER,            -- null if fixed price
  duration_minutes INTEGER DEFAULT 30,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Stylists
CREATE TABLE stylists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  branch_id UUID REFERENCES branches(id),
  name TEXT NOT NULL,
  role TEXT NOT NULL,           -- e.g., "Senior Bridal Artist"
  bio TEXT,
  photo_url TEXT,
  specialties TEXT[],           -- array of specialties
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0
);

-- Bookings
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  branch_id UUID REFERENCES branches(id),
  stylist_id UUID REFERENCES stylists(id),
  service_id UUID REFERENCES services(id),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','completed','cancelled')),
  notes TEXT,
  total_price INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Testimonials / Reviews
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name TEXT NOT NULL,
  service_name TEXT,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  review_text TEXT NOT NULL,
  photo_url TEXT,
  is_bridal BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  source TEXT DEFAULT 'direct',  -- 'google', 'direct', 'instagram'
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Gallery
CREATE TABLE gallery_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,       -- 'bridal', 'mehndi', 'hair', 'nails', 'facial'
  before_url TEXT,
  after_url TEXT,
  caption TEXT,
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read services" ON services FOR SELECT USING (true);
CREATE POLICY "Public can read branches" ON branches FOR SELECT USING (true);
CREATE POLICY "Public can read stylists" ON stylists FOR SELECT USING (true);
CREATE POLICY "Public can read testimonials" ON testimonials FOR SELECT USING (is_featured = true);
CREATE POLICY "Public can read gallery" ON gallery_items FOR SELECT USING (true);
CREATE POLICY "Public can read categories" ON service_categories FOR SELECT USING (true);

-- Bookings: anyone can insert
CREATE POLICY "Anyone can create booking" ON bookings FOR INSERT WITH CHECK (true);
