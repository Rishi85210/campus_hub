"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function addTask(formData: FormData) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("tasks").insert({
    owner_id: user.id,
    title: formData.get("title") as string,
    subject: (formData.get("subject") as string) || null,
    due_date: (formData.get("due_date") as string) || null,
  });

  revalidatePath("/dashboard/tasks");
}

export async function updateStatus(taskId: string, status: string) {
  const supabase = createClient();
  await supabase.from("tasks").update({ status }).eq("id", taskId);
  revalidatePath("/dashboard/tasks");
}
