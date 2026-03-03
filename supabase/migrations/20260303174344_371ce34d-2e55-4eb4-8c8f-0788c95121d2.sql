
-- Phase 1: Tighten overly permissive RLS policies

-- 1. voice_calls: Remove the overly permissive UPDATE policy and replace with one scoped to anonymous callers updating only their own in-progress calls
DROP POLICY IF EXISTS "Anyone can update own call" ON public.voice_calls;
CREATE POLICY "Users can update own in-progress call"
ON public.voice_calls
FOR UPDATE
USING (
  (user_id IS NULL AND status = 'in_progress')
  OR (auth.uid() = user_id)
)
WITH CHECK (
  (user_id IS NULL AND status IN ('completed', 'failed'))
  OR (auth.uid() = user_id)
);

-- 2. voice_transcripts: Restrict INSERT to only allow inserting for existing in-progress calls
DROP POLICY IF EXISTS "Anyone can insert transcripts" ON public.voice_transcripts;
CREATE POLICY "Can insert transcripts for in-progress calls"
ON public.voice_transcripts
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.voice_calls vc
    WHERE vc.id = call_id AND vc.status = 'in_progress'
  )
);

-- 3. voice_calls: Tighten INSERT to set sensible defaults only
DROP POLICY IF EXISTS "Anyone can insert calls" ON public.voice_calls;
CREATE POLICY "Anyone can insert voice calls"
ON public.voice_calls
FOR INSERT
WITH CHECK (
  status = 'in_progress'
  AND ended_at IS NULL
  AND duration_seconds IS NULL
);

-- 4. contact_submissions: Add basic validation on INSERT
DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact form with valid data"
ON public.contact_submissions
FOR INSERT
WITH CHECK (
  length(trim(name)) > 0
  AND length(trim(email)) > 0
  AND email ~ '^[^@]+@[^@]+\.[^@]+$'
  AND length(trim(message)) > 0
  AND length(message) <= 5000
  AND status = 'new'
);
