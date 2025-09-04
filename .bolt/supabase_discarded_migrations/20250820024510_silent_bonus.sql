/*
  # Create profiles table for user management

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `full_name` (text, required)
      - `role` (text, required - 'client' or 'lawyer')
      - `email` (text, required, unique)
      - `phone` (text, optional)
      - `facebook_link` (text, optional)
      - `office_address` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `profiles` table
    - Add policies for users to manage their own profiles
    - Add policy for public to view all profiles

  3. Triggers
    - Add trigger to automatically update `updated_at` timestamp