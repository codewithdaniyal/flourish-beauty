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
-- Seed Branches
INSERT INTO branches (id, name, address, phone) VALUES
('b1111111-1111-1111-1111-111111111111', 'Johar', 'R-6, Block-1, near Continental Bakery, Gulistan-e-Johar', '0213 4613 005'),
('b2222222-2222-2222-2222-222222222222', 'Gulshan', 'Plot 217, Shop 2, KDA Market Block-3, Gulshan-e-Iqbal', '0213 4833 323'),
('b3333333-3333-3333-3333-333333333333', 'North Nazimabad', 'Showroom 5, Plot 100, Block H, Near 5 Star Food Street', '0213 3384 218');

-- Seed Service Categories
INSERT INTO service_categories (id, name, slug) VALUES
('c1111111-1111-1111-1111-111111111111', 'Threading', 'threading'),
('c2222222-2222-2222-2222-222222222222', 'Waxing Rica', 'waxing-rica'),
('c3333333-3333-3333-3333-333333333333', 'Bridal Packages', 'bridal-packages'),
('c4444444-4444-4444-4444-444444444444', 'Massage', 'massage'),
('c5555555-5555-5555-5555-555555555555', 'Mehndi', 'mehndi'),
('c6666666-6666-6666-6666-666666666666', 'Add-Ons', 'add-ons'),
('c7777777-7777-7777-7777-777777777777', 'Facial', 'facial');

-- Seed Services
INSERT INTO services (category_id, name, price_min, price_max) VALUES
-- Threading
('c1111111-1111-1111-1111-111111111111', 'Eyebrows', 300, NULL),
('c1111111-1111-1111-1111-111111111111', 'Upper Lips', 200, NULL),
('c1111111-1111-1111-1111-111111111111', 'Chin', 250, NULL),
('c1111111-1111-1111-1111-111111111111', 'Full Face', 1500, NULL),
('c1111111-1111-1111-1111-111111111111', 'Forehead', 250, NULL),

-- Waxing Rica
('c2222222-2222-2222-2222-222222222222', 'Eyebrows', 300, NULL),
('c2222222-2222-2222-2222-222222222222', 'Upper Lips', 300, NULL),
('c2222222-2222-2222-2222-222222222222', 'Forehead', 400, NULL),
('c2222222-2222-2222-2222-222222222222', 'Side Wax', 600, NULL),
('c2222222-2222-2222-2222-222222222222', 'Nose', 400, NULL),
('c2222222-2222-2222-2222-222222222222', 'Full Face with Mask', 2200, NULL),
('c2222222-2222-2222-2222-222222222222', 'Back Neck', 1000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Front Neck', 1000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Half Arms (Organic)', 800, NULL),
('c2222222-2222-2222-2222-222222222222', 'Half Arms (Rica)', 1000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Full Arms (Organic)', 1000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Full Arms (Rica)', 1800, NULL),
('c2222222-2222-2222-2222-222222222222', 'Half Legs (Organic)', 900, NULL),
('c2222222-2222-2222-2222-222222222222', 'Half Legs (Rica)', 1800, NULL),
('c2222222-2222-2222-2222-222222222222', 'Full Legs (Organic)', 1200, NULL),
('c2222222-2222-2222-2222-222222222222', 'Full Legs (Rica)', 2200, NULL),
('c2222222-2222-2222-2222-222222222222', 'Body Wax (Organic)', 6000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Body Wax (Rica)', 10000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Under Legs', 4000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Under Arms (Organic)', 600, NULL),
('c2222222-2222-2222-2222-222222222222', 'Under Arms (Rica)', 1000, NULL),
('c2222222-2222-2222-2222-222222222222', 'Stomach/Belly (Organic)', 1200, NULL),
('c2222222-2222-2222-2222-222222222222', 'Stomach/Belly (Rica)', 1700, NULL),

-- Bridal Packages
('c3333333-3333-3333-3333-333333333333', 'Exclusive Bridal', 12000, NULL),
('c3333333-3333-3333-3333-333333333333', 'Luxury Bridal', 17000, NULL),
('c3333333-3333-3333-3333-333333333333', 'Signature Bridal', 20000, NULL),

-- Massage
('c4444444-4444-4444-4444-444444444444', 'Morocco Massage', 3000, NULL),
('c4444444-4444-4444-4444-444444444444', 'Full Body 30min', 5000, NULL),
('c4444444-4444-4444-4444-444444444444', 'Feet & Legs', 2000, NULL),
('c4444444-4444-4444-4444-444444444444', 'Head', 2000, NULL),
('c4444444-4444-4444-4444-444444444444', 'Back', 1500, NULL),
('c4444444-4444-4444-4444-444444444444', 'Jacuzzi Spa', 6000, NULL),

-- Mehndi
('c5555555-5555-5555-5555-555555555555', 'Normal (per side)', 800, 2000),
('c5555555-5555-5555-5555-555555555555', 'Engagement/Nikkah', 8000, NULL),
('c5555555-5555-5555-5555-555555555555', 'Bridal', 12000, NULL),
('c5555555-5555-5555-5555-555555555555', 'Uroosa', 15000, NULL),

-- Add-Ons
('c6666666-6666-6666-6666-666666666666', 'Beats', 1000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Lenses', 4000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Hair Extensions', 4000, 6000),
('c6666666-6666-6666-6666-666666666666', 'Jura', 2500, NULL),
('c6666666-6666-6666-6666-666666666666', 'Flowers', 1500, 3000),
('c6666666-6666-6666-6666-666666666666', 'Dupatta Head', 6000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Dupatta Shoulder', 2000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Eyelashes App', 1000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Eyelashes with App', 2000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Nails App', 1000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Nails with App', 2000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Extension App', 1000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Saree Setting', 2000, NULL),
('c6666666-6666-6666-6666-666666666666', 'Fillings', 2500, NULL),
('c6666666-6666-6666-6666-666666666666', 'Serum', 3000, NULL);
