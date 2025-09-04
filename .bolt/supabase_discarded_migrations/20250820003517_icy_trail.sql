/*
  # Create Lawyer Accounts and Profiles

  1. New Auth Users
    - Creates 6 lawyer accounts with email/password authentication
    - Each user has proper metadata including name and role
    - All accounts are email confirmed and ready to use

  2. Lawyer Profiles
    - Creates corresponding lawyer profiles for each auth user
    - Includes all professional details (specialty, experience, contact info)
    - Sets status to 'approved' so they appear in client dashboard immediately
    - Includes realistic data like languages, office addresses, and bio

  3. Login Credentials
    - nikos@test.com / Nikos123!
    - ria@test.com / Ria123!
    - advalaw@test.com / Adva123!
    - expat@test.com / Expat123!
    - oganov@test.com / Oganov123!
    - nefeli@test.com / Nefeli123!
*/

-- Create Lawyer Auth Users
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
)
VALUES
  (
    '11111111-1111-1111-1111-111111111111', 
    '00000000-0000-0000-0000-000000000000', 
    'authenticated', 
    'authenticated', 
    'nikos@test.com', 
    crypt('Nikos123!', gen_salt('bf')), 
    now(), 
    now(), 
    now(), 
    '{"provider":"email","providers":["email"]}', 
    '{"full_name":"Nikos Paterakis","role":"lawyer"}', 
    false, 
    now()
  ),
  (
    '22222222-2222-2222-2222-222222222222', 
    '00000000-0000-0000-0000-000000000000', 
    'authenticated', 
    'authenticated', 
    'ria@test.com', 
    crypt('Ria123!', gen_salt('bf')), 
    now(), 
    now(), 
    now(), 
    '{"provider":"email","providers":["email"]}', 
    '{"full_name":"Ria Stavraka","role":"lawyer"}', 
    false, 
    now()
  ),
  (
    '33333333-3333-3333-3333-333333333333', 
    '00000000-0000-0000-0000-000000000000', 
    'authenticated', 
    'authenticated', 
    'advalaw@test.com', 
    crypt('Adva123!', gen_salt('bf')), 
    now(), 
    now(), 
    now(), 
    '{"provider":"email","providers":["email"]}', 
    '{"full_name":"ADVALAW Firm","role":"lawyer"}', 
    false, 
    now()
  ),
  (
    '44444444-4444-4444-4444-444444444444', 
    '00000000-0000-0000-0000-000000000000', 
    'authenticated', 
    'authenticated', 
    'expat@test.com', 
    crypt('Expat123!', gen_salt('bf')), 
    now(), 
    now(), 
    now(), 
    '{"provider":"email","providers":["email"]}', 
    '{"full_name":"Expat Law","role":"lawyer"}', 
    false, 
    now()
  ),
  (
    '55555555-5555-5555-5555-555555555555', 
    '00000000-0000-0000-0000-000000000000', 
    'authenticated', 
    'authenticated', 
    'oganov@test.com', 
    crypt('Oganov123!', gen_salt('bf')), 
    now(), 
    now(), 
    now(), 
    '{"provider":"email","providers":["email"]}', 
    '{"full_name":"Oganov & Partners","role":"lawyer"}', 
    false, 
    now()
  ),
  (
    '66666666-6666-6666-6666-666666666666', 
    '00000000-0000-0000-0000-000000000000', 
    'authenticated', 
    'authenticated', 
    'nefeli@test.com', 
    crypt('Nefeli123!', gen_salt('bf')), 
    now(), 
    now(), 
    now(), 
    '{"provider":"email","providers":["email"]}', 
    '{"full_name":"Nefeli Makrynikola","role":"lawyer"}', 
    false, 
    now()
  );

-- Create corresponding lawyer profiles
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
)
VALUES
  (
    '11111111-1111-1111-1111-111111111111',
    'Nikos Paterakis',
    'Immigration & Corporate Law',
    8,
    '+30 6947601994',
    'nikos@lawsyde.com',
    'Experienced immigration and corporate lawyer specializing in EU residency, business formation, and international law. Fluent in Greek, English, and German with over 8 years of successful practice.',
    ARRAY['Greek', 'English', 'German'],
    'Syntagma Square 15, Athens 10563, Greece',
    150.00,
    'BAR12345',
    'https://www.facebook.com/nikos.paterakis97',
    ARRAY['EU Immigration Specialist', 'Corporate Law Certification'],
    'approved',
    true
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    'Ria Stavraka',
    'Corporate & Immigration Law',
    6,
    '+30 6985799064',
    'ria@lawsyde.com',
    'Corporate and immigration law expert with 6 years of experience helping businesses and individuals navigate complex legal requirements. Specializes in startup law and EU immigration.',
    ARRAY['Greek', 'English'],
    'Kolonaki Square 8, Athens 10673, Greece',
    140.00,
    'BAR23456',
    'https://www.facebook.com/ria.st.3',
    ARRAY['Corporate Law Specialist', 'Immigration Expert'],
    'approved',
    true
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    'ADVALAW Firm',
    'Immigration Law',
    12,
    '+30 6987377519',
    'contact@advalaw.gr',
    'Leading immigration law firm in Athens with over 12 years of experience. We specialize in all aspects of immigration law including residency permits, citizenship applications, and family reunification.',
    ARRAY['Greek', 'English', 'French'],
    'Panepistimiou Street 42, Athens 10679, Greece',
    180.00,
    'FIRM001',
    'https://www.facebook.com/advalaw.gr',
    ARRAY['Immigration Law Firm', 'EU Law Specialists'],
    'approved',
    true
  ),
  (
    '44444444-4444-4444-4444-444444444444',
    'Expat Law',
    'Immigration & Corporate Law',
    10,
    '+30 6945551914',
    'info@expatlaw.gr',
    'Dedicated to helping expats and international businesses in Greece. 10 years of experience in immigration, corporate formation, and international business law.',
    ARRAY['Greek', 'English', 'Spanish'],
    'Ermou Street 67, Athens 10563, Greece',
    160.00,
    'BAR34567',
    'https://www.facebook.com/Xpatlaw',
    ARRAY['Expat Law Specialist', 'International Business'],
    'approved',
    true
  ),
  (
    '55555555-5555-5555-5555-555555555555',
    'Oganov & Partners',
    'Corporate & Immigration Law',
    15,
    '+30 6989825416',
    'contact@oganov.gr',
    'Premier law firm with 15 years of excellence in corporate and immigration law. We serve international clients with comprehensive legal solutions and multilingual support.',
    ARRAY['Greek', 'English', 'Russian'],
    'Vasilissis Sofias Avenue 115, Athens 11521, Greece',
    200.00,
    'FIRM002',
    'https://www.facebook.com/lawyerswithoutbordersgr',
    ARRAY['Senior Partner', 'International Law Expert'],
    'approved',
    true
  ),
  (
    '66666666-6666-6666-6666-666666666666',
    'Nefeli Makrynikola',
    'Immigration & Corporate Law',
    7,
    '+30 6937288138',
    'nefeli@lawsyde.com',
    'Passionate immigration and corporate lawyer with 7 years of experience. Specializes in helping individuals and families with residency applications and business legal needs.',
    ARRAY['Greek', 'English'],
    'Plaka District, Adrianou Street 23, Athens 10556, Greece',
    130.00,
    'BAR45678',
    'https://www.facebook.com/profile.php?id=100064046242044',
    ARRAY['Immigration Specialist', 'Family Law'],
    'approved',
    true
  );