-- Heritage Korean waitlist table
-- Run this against your Supabase project before deploying.

CREATE TABLE IF NOT EXISTS waitlist (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  email       TEXT        NOT NULL,
  child_age   TEXT        NOT NULL CHECK (child_age IN ('4-6', '7-9', '10-12', '13+')),
  korean_level TEXT       NOT NULL CHECK (korean_level IN ('understands_spoken', 'some_reading', 'complete_beginner')),
  country     TEXT        NOT NULL,
  language    TEXT        NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'ko')),
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Unique email constraint (one entry per address)
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_email_idx ON waitlist (LOWER(email));

-- RLS: table is write-only via service role (no public read)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Deny all access by default (service role bypasses RLS)
CREATE POLICY "no public access" ON waitlist
  FOR ALL
  USING (false);
