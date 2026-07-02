"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function askDoubt(formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("doubts").insert({
    asked_by: user.id,
    subject: formData.get("subject") as string,
    title: formData.get("title") as string,
    body: (formData.get("body") as string) || null,
  });

  revalidatePath("/dashboard/doubts");
}
