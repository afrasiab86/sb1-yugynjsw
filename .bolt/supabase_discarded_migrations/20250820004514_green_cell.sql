/*
  # Seed Lawyers Data

  1. New Data
    - Insert 6 verified lawyers with complete profiles
    - All lawyers are pre-approved and ready for bookings
    - Includes contact info, specialties, and professional details

  2. Security
    - Uses existing RLS policies on lawyers table
    - All lawyers are set to 'active' status for immediate availability
*/

-- Insert lawyer profiles using the correct column names from the actual schema
INSERT INTO lawyers (
  user_id,
  name,
  specialty,
  calendly_link,
  contact_info,
  profile_photo_url,
  status,
  created_at,
  updated_at
) VALUES
  (
    gen_random_uuid(),
    'Nikos Paterakis',
    'Immigration & Corporate Law',
    'https://calendly.com/nikos-paterakis',
    'Phone: +30 6947601994, Email: nikos@lawsyde.com, Facebook: https://www.facebook.com/nikos.paterakis97',
    'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400',
    'active',
    now(),
    now()
  ),
  (
    gen_random_uuid(),
    'Ria Stavraka',
    'Corporate & Immigration Law',
    'https://calendly.com/ria-stavraka',
    'Phone: +30 6985799064, Email: ria@lawsyde.com, Facebook: https://www.facebook.com/ria.st.3',
    'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
    'active',
    now(),
    now()
  ),
  (
    gen_random_uuid(),
    'ADVALAW Firm',
    'Immigration Law',
    'https://calendly.com/advalaw',
    'Phone: +30 6987377519, Email: contact@advalaw.gr, Facebook: https://www.facebook.com/advalaw.gr',
    'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400',
    'active',
    now(),
    now()
  ),
  (
    gen_random_uuid(),
    'Expat Law',
    'Immigration & Corporate Law',
    'https://calendly.com/expat-law',
    'Phone: +30 6945551914, Email: info@expatlaw.gr, Facebook: https://www.facebook.com/Xpatlaw',
    'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
    'active',
    now(),
    now()
  ),
  (
    gen_random_uuid(),
    'Oganov & Partners',
    'Corporate & Immigration Law',
    'https://calendly.com/oganov-partners',
    'Phone: +30 6989825416, Email: contact@oganov.gr, Facebook: https://www.facebook.com/lawyerswithoutbordersgr',
    'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400',
    'active',
    now(),
    now()
  ),
  (
    gen_random_uuid(),
    'Nefeli Makrynikola',
    'Immigration & Corporate Law',
    'https://calendly.com/nefeli-makrynikola',
    'Phone: +30 6937288138, Email: nefeli@lawsyde.com, Facebook: https://www.facebook.com/profile.php?id=100064046242044',
    'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
    'active',
    now(),
    now()
  )
ON CONFLICT (id) DO NOTHING;