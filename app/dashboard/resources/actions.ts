"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function addResource(formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("resources").insert({
    uploaded_by: user.id,
    title: formData.get("title") as string,
    subject: formData.get("subject") as string,
    semester: Number(formData.get("semester")) || null,
    resource_type: formData.get("resource_type") as string,
    url: formData.get("url") as string,
    description: (formData.get("description") as string) || null,
  });

  // CONCEPT: revalidatePath tells Next.js "the data behind this page
  // changed, throw away any cached version" — so the new resource shows
  // up immediately without a manual refresh.
  revalidatePath("/dashboard/resources");
}
