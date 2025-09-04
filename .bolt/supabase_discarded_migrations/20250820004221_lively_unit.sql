/*
  # Seed Lawyers Data

  1. New Data
    - Creates 6 lawyer profiles with complete information
    - All lawyers are pre-approved and ready for bookings
    - Includes realistic data: specialties, experience, contact info

  2. Security
    - Uses existing RLS policies on lawyers table
    - All lawyers are set to 'approved' status for immediate availability

  3. Features
    - Complete lawyer profiles with bio, languages, certifications
    - Realistic experience years and specialties
    - Contact information for phone, WhatsApp, Facebook
*/

-- Insert lawyer profiles directly into the lawyers table
INSERT INTO lawyers (
  user_id,
  name,
  specialty,
  experience_years,
  phone,
  email,
  bio,
  languages,
  office_address,
  hourly_rate,
  bar_number,
  facebook_profile,
  certifications,
  status,
  profile_completed
) VALUES
(
  gen_random_uuid(),
  'Nikos Paterakis',
  'Immigration & Corporate Law',
  8,
  '+30 6947601994',
  'nikos@lawsyde.com',
  'Experienced immigration and corporate lawyer with 8 years of practice. Specializing in EU immigration, business formation, and international corporate law. Fluent in Greek, English, and German.',
  ARRAY['Greek', 'English', 'German'],
  'Syntagma Square 15, Athens 10563, Greece',
  180.00,
  'BAR12345',
  'https://www.facebook.com/nikos.paterakis97',
  ARRAY['Athens Bar Association', 'EU Immigration Specialist', 'Corporate Law Certification'],
  'approved',
  true
),
(
  gen_random_uuid(),
  'Ria Stavraka',
  'Corporate & Immigration Law',
  6,
  '+30 6985799064',
  'ria@lawsyde.com',
  'Corporate and immigration law specialist with focus on startup legal services and EU residency permits. Known for quick response times and personalized client service.',
  ARRAY['Greek', 'English'],
  'Kolonaki District, Athens 10673, Greece',
  160.00,
  'BAR23456',
  'https://www.facebook.com/ria.st.3',
  ARRAY['Athens Bar Association', 'Startup Legal Advisor', 'Immigration Law Specialist'],
  'approved',
  true
),
(
  gen_random_uuid(),
  'ADVALAW Firm',
  'Immigration Law',
  12,
  '+30 6987377519',
  'contact@advalaw.gr',
  'Leading immigration law firm in Athens with over 12 years of experience. Specializing in complex immigration cases, family reunification, and business visas. Multilingual team serving international clients.',
  ARRAY['Greek', 'English', 'French'],
  'Panepistimiou Street 42, Athens 10679, Greece',
  200.00,
  'FIRM001',
  'https://www.facebook.com/advalaw.gr',
  ARRAY['Athens Bar Association', 'Immigration Law Firm License', 'EU Legal Network Member'],
  'approved',
  true
),
(
  gen_random_uuid(),
  'Expat Law',
  'Immigration & Corporate Law',
  10,
  '+30 6945551914',
  'info@expatlaw.gr',
  'Dedicated to helping expats navigate Greek legal system. Expertise in immigration, property law, and business establishment. Comprehensive support for international clients.',
  ARRAY['Greek', 'English', 'Spanish'],
  'Glyfada Center, Athens 16674, Greece',
  170.00,
  'BAR34567',
  'https://www.facebook.com/Xpatlaw',
  ARRAY['Athens Bar Association', 'Expat Legal Services', 'Property Law Specialist'],
  'approved',
  true
),
(
  gen_random_uuid(),
  'Oganov & Partners',
  'Corporate & Immigration Law',
  15,
  '+30 6989825416',
  'contact@oganov.gr',
  'Premier law firm with 15 years of excellence in corporate and immigration law. Serving multinational corporations and high-net-worth individuals. Expertise in complex legal structures.',
  ARRAY['Greek', 'English', 'Russian'],
  'Kifisia Business Center, Athens 14562, Greece',
  250.00,
  'FIRM002',
  'https://www.facebook.com/lawyerswithoutbordersgr',
  ARRAY['Athens Bar Association', 'International Law Firm', 'Corporate Legal Excellence Award'],
  'approved',
  true
),
(
  gen_random_uuid(),
  'Nefeli Makrynikola',
  'Immigration & Corporate Law',
  7,
  '+30 6937288138',
  'nefeli@lawsyde.com',
  'Immigration and corporate law attorney with passion for helping international clients. Specializes in EU citizenship applications and small business legal services.',
  ARRAY['Greek', 'English'],
  'Marousi Legal District, Athens 15122, Greece',
  150.00,
  'BAR45678',
  'https://www.facebook.com/profile.php?id=100064046242044',
  ARRAY['Athens Bar Association', 'EU Citizenship Specialist', 'Small Business Legal Advisor'],
  'approved',
  true
);