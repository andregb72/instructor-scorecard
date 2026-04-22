CREATE TABLE assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reference_code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  candidate_name TEXT NOT NULL,
  candidate_email TEXT NOT NULL,
  answers JSONB NOT NULL,
  section_scores JSONB NOT NULL,
  total_score INTEGER NOT NULL,
  band TEXT NOT NULL CHECK (band IN ('priority', 'approved', 'hold', 'not_suitable')),
  flags JSONB,
  pdf_url TEXT,
  klaviyo_synced BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_assessments_reference_code ON assessments(reference_code);
CREATE INDEX idx_assessments_email ON assessments(candidate_email);

ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Access by reference code" ON assessments FOR ALL USING (true);
