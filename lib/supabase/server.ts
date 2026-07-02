import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * CONCEPT: Server client
 *
 * Server Components render on the server before any HTML reaches the
 * browser. To know WHO is logged in there, we read the session straight
 * from the request's cookies (Next.js gives us `cookies()` for that).
 *
 * Use this version anywhere you fetch data in a Server Component or
 * inside an app/api route handler file. Use the browser client (client.ts)
 * only inside components marked "use client".
 */
export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          cookieStore.set({ name, value: "", ...options });
        },
      },
    }
  );
}
