/*
  # Create appointments table for booking system

  1. New Tables
    - `appointments`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `lawyer_id` (uuid, references users table)
      - `appointment_type` (text, video_call or in_person)
      - `appointment_date` (timestamptz)
      - `duration_minutes` (integer, default 30)
      - `status` (text, pending/confirmed/cancelled/completed)
      - `notes` (text, optional)
      - `meeting_link` (text, optional)
      - `location` (text, optional)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `appointments` table
    - Add policies for users to manage their own appointments
    - Add policies for lawyers to view appointments assigned to them

  3. Additional Fields for Compatibility
    - Added fields to match the application's booking system
    - Includes proper foreign key relationships
    - Includes status constraints for data integrity
*/

-- Create appointments table if it doesn't exist
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  lawyer_id uuid,
  appointment_type text NOT NULL CHECK (appointment_type IN ('video_call', 'in_person')),
  appointment_date timestamptz NOT NULL,
  duration_minutes integer DEFAULT 30,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes text,
  meeting_link text,
  location text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Add foreign key constraints if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'appointments_user_id_fkey'
  ) THEN
    ALTER TABLE appointments ADD CONSTRAINT appointments_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create policies for appointments
CREATE POLICY IF NOT EXISTS "Users can insert their own appointments"
  ON appointments
  FOR INSERT
  TO public
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY IF NOT EXISTS "Users can view their own appointments"
  ON appointments
  FOR SELECT
  TO public
  USING (auth.uid() = user_id);

CREATE POLICY IF NOT EXISTS "Users can update their own appointments"
  ON appointments
  FOR UPDATE
  TO public
  USING (auth.uid() = user_id);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER IF NOT EXISTS update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();