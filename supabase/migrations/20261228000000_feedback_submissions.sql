CREATE TABLE IF NOT EXISTS public.feedback_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    name TEXT NOT NULL DEFAULT 'Anonymous Suki',
    category TEXT NOT NULL CHECK (
        category IN ('Suggestion', 'Bug Report', 'Feature Request', 'User Experience', 'Other')
    ),
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title TEXT NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 120),
    message TEXT NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 2500)
);

CREATE INDEX IF NOT EXISTS idx_feedback_submissions_created_at
    ON public.feedback_submissions (created_at DESC);

ALTER TABLE public.feedback_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit feedback" ON public.feedback_submissions;
CREATE POLICY "Public can submit feedback"
    ON public.feedback_submissions
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

REVOKE ALL ON public.feedback_submissions FROM anon, authenticated;
GRANT INSERT (name, category, rating, title, message)
    ON public.feedback_submissions TO anon, authenticated;
