/*
  # Create Contact Requests Table

  1. New Tables
    - `contact_requests`
      - `id` (uuid, primary key) - Unique identifier for each contact request
      - `name` (text) - Full name of the person submitting the request
      - `email` (text) - Email address for follow-up communication
      - `phone` (text) - Phone number for direct contact
      - `service` (text) - Type of service requested (elektra, laadpaal, thuisbatterij, etc.)
      - `message` (text) - Detailed message from the customer
      - `status` (text) - Request status: 'new', 'contacted', 'completed'
      - `created_at` (timestamptz) - Timestamp when the request was submitted
  
  2. Security
    - Enable RLS on `contact_requests` table
    - Add policy for public insert access (allow customers to submit requests)
    - Add policy for authenticated read access (for staff to view requests)
  
  3. Indexes
    - Create index on status for filtering pending requests
    - Create index on created_at for chronological sorting
    - Create index on email for lookup
  
  4. Purpose
    This table stores all contact form submissions from the website, allowing staff
    to track and follow up on customer inquiries and quote requests.
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public to submit contact requests"
  ON contact_requests
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to view contact requests"
  ON contact_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to update request status"
  ON contact_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_contact_requests_status 
  ON contact_requests(status);

CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at 
  ON contact_requests(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_requests_email 
  ON contact_requests(email);
