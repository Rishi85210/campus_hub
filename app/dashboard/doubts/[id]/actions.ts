"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function addReply(doubtId: string, formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("doubt_replies").insert({
    doubt_id: doubtId,
    replied_by: user.id,
    body: formData.get("body") as string,
  });

  revalidatePath(`/dashboard/doubts/${doubtId}`);
}

export async function markResolved(doubtId: string) {
  const supabase = createClient();
  await supabase.from("doubts").update({ resolved: true }).eq("id", doubtId);
  revalidatePath(`/dashboard/doubts/${doubtId}`);
}
