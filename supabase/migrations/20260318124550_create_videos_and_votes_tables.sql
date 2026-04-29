/*
  # Create videos and votes tables for like functionality

  1. New Tables
    - `videos`
      - `id` (text, primary key) - Video unique identifier
      - `vote_count` (integer) - Current number of votes/likes
      - `created_at` (timestamptz) - When video was created
      
    - `votes`
      - `id` (uuid, primary key) - Vote record identifier
      - `user_id` (uuid) - User who voted (references auth.users)
      - `video_id` (text) - Video that was voted on (references videos)
      - `created_at` (timestamptz) - When vote was created
      - Unique constraint on (user_id, video_id) to prevent duplicate votes

  2. Security
    - Enable RLS on both tables
    - Users can read all videos
    - Users can read all votes
    - Authenticated users can insert their own votes
    - Authenticated users can delete their own votes
*/

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
  id text PRIMARY KEY,
  vote_count integer DEFAULT 0 NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Create votes table
CREATE TABLE IF NOT EXISTS votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  video_id text NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, video_id)
);

-- Enable RLS
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;

-- Videos policies
CREATE POLICY "Anyone can view videos"
  ON videos
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "System can insert videos"
  ON videos
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "System can update videos"
  ON videos
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Votes policies
CREATE POLICY "Anyone can view votes"
  ON votes
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Authenticated users can insert their own votes"
  ON votes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Authenticated users can delete their own votes"
  ON votes
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_votes_user_id ON votes(user_id);
CREATE INDEX IF NOT EXISTS idx_votes_video_id ON votes(video_id);
CREATE INDEX IF NOT EXISTS idx_votes_user_video ON votes(user_id, video_id);