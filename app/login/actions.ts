"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

/**
 * CONCEPT: Server Actions
 *
 * A function marked "use server" runs only on the server, even though
 * you call it directly from a form like a normal function. No need to
 * hand-build an API route for simple cases like this — Next.js wires
 * the network call for you. Great for forms: less boilerplate, and the
 * Supabase service call never touches the browser.
 */
export async function login(formData: FormData) {
  const supabase = createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/dashboard");
}
