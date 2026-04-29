/*
  # Create audition_songs table

  1. New Tables
    - `audition_songs`
      - `id` (uuid, primary key) - Unique identifier for each song
      - `title` (text) - Song title
      - `artist` (text) - Artist name
      - `genre` (text) - Music genre(s)
      - `file_url` (text) - URL to the MR file in storage
      - `duration` (text) - Song duration in MM:SS format
      - `created_at` (timestamptz) - Record creation timestamp
  
  2. Security
    - Enable RLS on `audition_songs` table
    - Add policy for authenticated users to read all songs
    - Add policy for authenticated users to insert songs
*/

CREATE TABLE IF NOT EXISTS audition_songs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  artist text NOT NULL,
  genre text NOT NULL,
  file_url text NOT NULL,
  duration text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE audition_songs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read audition songs"
  ON audition_songs
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert audition songs"
  ON audition_songs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);