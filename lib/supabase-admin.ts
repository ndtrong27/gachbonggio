import { createClient } from "@supabase/supabase-js";
import { Database } from "@/types/database.types";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://yxzlcvhprkdctoeqjmrw.supabase.co";

// Server-only client for privileged operations (e.g. Storage uploads in /api/admin/upload).
// Uses SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY) when configured; falls back to anon key
// until the secret key is set in Vercel Environment Variables and .env.local.
const supabaseServerKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4emxjdmhwcmtkY3RvZXFqbXJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NzM0OTUsImV4cCI6MjEwNzM0OTQ5NX0.KsobajGV0yiyzmDX1M_YxfVAvOfKmRVPB0V0r0Hq6Dk";

export const supabaseAdmin = createClient<Database>(supabaseUrl, supabaseServerKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});
