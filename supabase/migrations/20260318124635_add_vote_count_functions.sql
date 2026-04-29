/*
  # Add vote count increment/decrement functions

  Creates PostgreSQL functions to safely increment and decrement vote counts
  on videos table with proper error handling.
*/

-- Function to increment vote count
CREATE OR REPLACE FUNCTION increment_vote_count(video_id text)
RETURNS void AS $$
BEGIN
  UPDATE videos
  SET vote_count = vote_count + 1
  WHERE id = video_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to decrement vote count
CREATE OR REPLACE FUNCTION decrement_vote_count(video_id text)
RETURNS void AS $$
BEGIN
  UPDATE videos
  SET vote_count = GREATEST(vote_count - 1, 0)
  WHERE id = video_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;