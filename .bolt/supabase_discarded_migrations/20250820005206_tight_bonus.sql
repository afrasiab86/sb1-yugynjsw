/*
  # Create Authentication Users and Lawyer Profiles

  1. New Auth Users
    - Creates 6 lawyer accounts in auth.users table
    - Sets up proper authentication with encrypted passwords
    - Includes user metadata for names and roles

  2. Lawyer Profiles
    - Creates corresponding lawyer profiles in lawyers table
    - Links to auth users via user_id
    - Sets approved status for immediate availability
    - Includes complete professional information

  3. Security
    - Uses proper password encryption
    - Sets email confirmation to true
    - Follows Supabase auth best practices
*/

-- Create authentication users first
INSERT INTO auth.users (
  id, 
  instance_id, 
  aud, 
  role, 
  email, 
  encrypted_password, 
  email_confirmed_at, 
  created_at, 
  updated_at, 
  raw_app_meta_data, 
  raw_user_meta_data, 
  is_super_admin, 
  last_sign_in_at
) VALUES
  (
    '11111111-1111-1111-1111-111111111111'::uuid,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    'nikos@test.com',
    crypt('Nikos123!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Nikos Paterakis","role":"lawyer"}'::jsonb,
    false,
    now()
  ),
  (
    '22222222-2222-2222-2222-222222222222'::uuid,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    'ria@test.com',
    crypt('Ria123!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Ria Stavraka","role":"lawyer"}'::jsonb,
    false,
    now()
  ),
  (
    '33333333-3333-3333-3333-333333333333'::uuid,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    'advalaw@test.com',
    crypt('Adva123!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"ADVALAW Firm","role":"lawyer"}'::jsonb,
    false,
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444444'::uuid,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    'expat@test.com',
    crypt('Expat123!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Expat Law","role":"lawyer"}'::jsonb,
    false,
    now()
  ),
  (
    '55555555-5555-5555-5555-555555555555'::uuid,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    'oganov@test.com',
    crypt('Oganov123!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Oganov & Partners","role":"lawyer"}'::jsonb,
    false,
    now()
  ),
  (
    '66666666-6666-6666-6666-666666666666'::uuid,
    '00000000-0000-0000-0000-000000000000'::uuid,
    'authenticated',
    'authenticated',
    'nefeli@test.com',
    crypt('Nefeli123!', gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Nefeli Makrynikola","role":"lawyer"}'::jsonb,
    false,
    now()
  )
ON CONFLICT (email) DO NOTHING;

-- Create corresponding lawyer profiles
INSERT INTO lawyers (
  id,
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
    '11111111-1111-1111-1111-111111111111'::uuid,
    'Nikos Paterakis',
    'Immigration & Corporate Law',
    8,
    '+30 6947601994',
    'nikos@test.com',
    'Experienced immigration and corporate lawyer with 8 years of practice. Specializing in EU immigration, business formation, and international contracts. Fluent in Greek, English, and German.',
    ARRAY['Greek', 'English', 'German'],
    'Syntagma Square 15, Athens 10563, Greece',
    150.00,
    'BAR12345',
    'https://www.facebook.com/nikos.paterakis97',
    ARRAY['Athens Bar Association', 'EU Immigration Specialist'],
    'approved',
    true
  ),
  (
    gen_random_uuid(),
    '22222222-2222-2222-2222-222222222222'::uuid,
    'Ria Stavraka',
    'Corporate & Immigration Law',
    6,
    '+30 6985799064',
    'ria@test.com',
    'Corporate and immigration law specialist with focus on startup legal services and EU residency permits. Known for quick response times and personalized service.',
    ARRAY['Greek', 'English'],
    'Kolonaki Square 8, Athens 10673, Greece',
    140.00,
    'BAR23456',
    'https://www.facebook.com/ria.st.3',
    ARRAY['Athens Bar Association', 'Corporate Law Certification'],
    'approved',
    true
  ),
  (
    gen_random_uuid(),
    '33333333-3333-3333-3333-333333333333'::uuid,
    'ADVALAW Firm',
    'Immigration Law',
    12,
    '+30 6987377519',
    'advalaw@test.com',
    'Leading immigration law firm in Athens with over 12 years of experience. Specializing in Golden Visa, family reunification, and business immigration to Greece and EU.',
    ARRAY['Greek', 'English', 'French'],
    'Panepistimiou 25, Athens 10564, Greece',
    180.00,
    'FIRM001',
    'https://www.facebook.com/advalaw.gr',
    ARRAY['Athens Bar Association', 'Immigration Law Specialist', 'EU Law Certification'],
    'approved',
    true
  ),
  (
    gen_random_uuid(),
    '44444444-4444-4444-4444-444444444444'::uuid,
    'Expat Law',
    'Immigration & Corporate Law',
    10,
    '+30 6945551914',
    'expat@test.com',
    'Dedicated to helping expats navigate Greek legal system. Expertise in residence permits, property law, and business establishment for foreign nationals.',
    ARRAY['Greek', 'English', 'Spanish'],
    'Kifisias Avenue 42, Athens 11523, Greece',
    160.00,
    'BAR34567',
    'https://www.facebook.com/Xpatlaw',
    ARRAY['Athens Bar Association', 'Expat Legal Services'],
    'approved',
    true
  ),
  (
    gen_random_uuid(),
    '55555555-5555-5555-5555-555555555555'::uuid,
    'Oganov & Partners',
    'Corporate & Immigration Law',
    15,
    '+30 6989825416',
    'oganov@test.com',
    'International law firm with extensive experience in cross-border transactions, immigration, and corporate law. Serving clients from Russia, EU, and worldwide.',
    ARRAY['Greek', 'English', 'Russian'],
    'Vasilissis Sofias 46, Athens 11528, Greece',
    200.00,
    'FIRM002',
    'https://www.facebook.com/lawyerswithoutbordersgr',
    ARRAY['Athens Bar Association', 'International Law Specialist', 'Russian Legal Services'],
    'approved',
    true
  ),
  (
    gen_random_uuid(),
    '66666666-6666-6666-6666-666666666666'::uuid,
    'Nefeli Makrynikola',
    'Immigration & Corporate Law',
    7,
    '+30 6937288138',
    'nefeli@test.com',
    'Immigration and corporate law attorney with focus on family immigration, student visas, and small business legal services. Committed to providing accessible legal help.',
    ARRAY['Greek', 'English'],
    'Ermou 120, Athens 10563, Greece',
    130.00,
    'BAR45678',
    'https://www.facebook.com/profile.php?id=100064046242044',
    ARRAY['Athens Bar Association', 'Family Immigration Specialist'],
    'approved',
    true
  )
ON CONFLICT (user_id) DO NOTHING;