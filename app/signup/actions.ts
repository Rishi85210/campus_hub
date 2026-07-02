"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function signup(formData: FormData) {
  const supabase = createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("full_name") as string;
  const rollNumber = formData.get("roll_number") as string;

  // CONCEPT: passing extra fields into auth.users' metadata.
  // Our DB trigger (handle_new_user, in schema.sql) reads
  // raw_user_meta_data->>'full_name' to fill the profiles table
  // automatically the moment this signup succeeds.
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, roll_number: rollNumber },
    },
  });

  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/login?error=" + encodeURIComponent("Check your email to confirm your account, then log in."));
}
