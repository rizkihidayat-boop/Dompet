-- 07. Sesi habis setelah 10 menit tanpa aktivitas + budget kategori. Jalankan sekali di SQL Editor.
BEGIN;
ALTER TABLE public.kategori ADD COLUMN IF NOT EXISTS budget bigint CHECK (budget > 0);

CREATE TABLE IF NOT EXISTS public.sesi_app (
  session_id uuid PRIMARY KEY REFERENCES auth.sessions(id) ON DELETE CASCADE,
  aktif_sampai timestamptz NOT NULL
);
ALTER TABLE public.sesi_app ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sesi_app FROM PUBLIC, anon, authenticated;

-- Dijalankan server SEBELUM setiap request data. Waktu selalu dari jam server.
CREATE OR REPLACE FUNCTION public.cek_sesi() RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
DECLARE
  klaim jsonb := COALESCE(NULLIF(current_setting('request.jwt.claims', true), ''), '{}')::jsonb;
  sid uuid := (klaim->>'session_id')::uuid;
  batas timestamptz;
BEGIN
  IF klaim->>'role' IS DISTINCT FROM 'authenticated' THEN RETURN; END IF;
  SELECT COALESCE(a.aktif_sampai, s.created_at + interval '10 minutes') INTO batas
    FROM auth.sessions s LEFT JOIN public.sesi_app a ON a.session_id = s.id
   WHERE s.id = sid;
  IF batas IS NULL OR batas < now() THEN
    RAISE EXCEPTION 'SESI_HABIS' USING ERRCODE = 'PT401';
  END IF;
  IF current_setting('transaction_read_only') = 'off' THEN
    -- selalu "sekarang + 10 menit", tidak pernah menambah batas lama
    INSERT INTO public.sesi_app VALUES (sid, now() + interval '10 minutes')
    ON CONFLICT (session_id) DO UPDATE SET aktif_sampai = EXCLUDED.aktif_sampai;
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.sesi_ping() RETURNS void LANGUAGE sql AS $$ SELECT $$;

GRANT EXECUTE ON FUNCTION public.cek_sesi() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.sesi_ping() TO authenticated;
ALTER ROLE authenticator SET pgrst.db_pre_request = 'public.cek_sesi';
NOTIFY pgrst, 'reload config';
NOTIFY pgrst, 'reload schema';
COMMIT;
