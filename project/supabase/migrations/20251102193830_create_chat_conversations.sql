/*
  # Create Chat Conversations Table

  1. New Tables
    - `chat_conversations`
      - `id` (uuid, primary key) - Unique identifier for each conversation
      - `session_id` (text) - Browser session identifier for tracking conversations
      - `user_message` (text) - The message sent by the user
      - `assistant_message` (text) - The response from the AI assistant
      - `created_at` (timestamptz) - Timestamp when the conversation was created
  
  2. Security
    - Enable RLS on `chat_conversations` table
    - Add policy for public read access (for analytics/reporting)
    - Add policy for public insert access (for anonymous chat submissions)
  
  3. Indexes
    - Create index on session_id for faster conversation retrieval
    - Create index on created_at for time-based queries
  
  4. Purpose
    This table stores all chat conversations between website visitors and the AI assistant.
    It allows for conversation history tracking, analytics, and potential follow-up by staff.
*/

CREATE TABLE IF NOT EXISTS chat_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  user_message text NOT NULL,
  assistant_message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access for analytics"
  ON chat_conversations
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert for chat submissions"
  ON chat_conversations
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_chat_conversations_session_id 
  ON chat_conversations(session_id);

CREATE INDEX IF NOT EXISTS idx_chat_conversations_created_at 
  ON chat_conversations(created_at DESC);
