/*
  # Create lawyers table and update schema

  1. New Tables
    - `lawyers` table for storing lawyer profiles
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `name` (text)
      - `specialty` (text)
      - `experience_years` (integer)
      - `phone` (text)
      - `email` (text)
      - `bio` (text)
      - `languages` (text array)
      - `office_address` (text)
      - `hourly_rate` (numeric)
      - `bar_number` (text)
      - `facebook_profile` (text)
      - `certifications` (text array)
      - `status` (text) - pending, approved, rejected
      - `profile_completed` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `lawyers` table
    - Add policies for lawyers to manage their own profiles
    - Add policy for public to view approved lawyers

  3. Updates
    - Update existing lawyer_profiles table structure if needed
*/

-- Create lawyers table
CREATE TABLE IF NOT EXISTS lawyers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  specialty text NOT NULL,
  experience_years integer DEFAULT 0,
  phone text NOT NULL,
  email text NOT NULL,
  bio text,
  languages text[] DEFAULT '{}',
  office_address text,
  hourly_rate numeric(10,2),
  bar_number text,
  facebook_profile text,
  certifications text[] DEFAULT '{}',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  profile_completed boolean DEFAULT false,
  rating numeric(3,2) DEFAULT 0.0,
  total_reviews integer DEFAULT 0,
  total_cases integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE lawyers ENABLE ROW LEVEL SECURITY;

-- Policies for lawyers table
CREATE POLICY "Lawyers can manage their own profiles"
  ON lawyers
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Public can view approved lawyers"
  ON lawyers
  FOR SELECT
  TO public
  USING (status = 'approved' AND profile_completed = true);

-- Create bookings table for appointments
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  lawyer_id uuid REFERENCES lawyers(id) ON DELETE CASCADE,
  consultation_type text NOT NULL CHECK (consultation_type IN ('video', 'in_person', 'phone')),
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  message text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  meeting_link text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS for bookings
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Policies for bookings
CREATE POLICY "Users can create bookings"
  ON bookings
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = client_id);

CREATE POLICY "Users can view their own bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (auth.uid() = client_id OR auth.uid() = (SELECT user_id FROM lawyers WHERE id = lawyer_id));

CREATE POLICY "Users can update their own bookings"
  ON bookings
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = client_id OR auth.uid() = (SELECT user_id FROM lawyers WHERE id = lawyer_id));

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_lawyers_updated_at
  BEFORE UPDATE ON lawyers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();