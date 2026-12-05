CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  assessment_id UUID NOT NULL UNIQUE,
  company_name TEXT NOT NULL,
  industry TEXT NOT NULL,
  company_size TEXT NOT NULL,
  financial_year_end TEXT NOT NULL,
  current_grc_maturity TEXT NOT NULL,
  job_title TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  contact_consent BOOLEAN NOT NULL DEFAULT false,
  total_score INTEGER NOT NULL CHECK (total_score BETWEEN 0 AND 100),
  percentage INTEGER NOT NULL CHECK (percentage BETWEEN 0 AND 100),
  maturity_level TEXT NOT NULL,
  risk_governance_score INTEGER NOT NULL CHECK (risk_governance_score BETWEEN 0 AND 20),
  material_controls_score INTEGER NOT NULL CHECK (material_controls_score BETWEEN 0 AND 20),
  monitoring_testing_score INTEGER NOT NULL CHECK (monitoring_testing_score BETWEEN 0 AND 20),
  board_oversight_score INTEGER NOT NULL CHECK (board_oversight_score BETWEEN 0 AND 20),
  audit_committee_score INTEGER NOT NULL CHECK (audit_committee_score BETWEEN 0 AND 20),
  partner_vendor TEXT NOT NULL,
  lead_source TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL
);

GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;