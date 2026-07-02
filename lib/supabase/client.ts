import { createBrowserClient } from "@supabase/ssr";

/**
 * CONCEPT: Why two Supabase clients?
 *
 * Next.js code can run in two places: in the user's BROWSER (client components,
 * "use client") or on the SERVER (server components, API routes).
 *
 * The browser client below reads the logged-in user's session from cookies
 * and is safe to use in client components — it only ever acts AS that user,
 * and Supabase's Row Level Security (RLS, set up in schema.sql) makes sure
 * it can only see/edit rows that user is allowed to.
 *
 * We'll add a separate server client (lib/supabase/server.ts) for use in
 * Server Components and Route Handlers, where cookies are read differently.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
