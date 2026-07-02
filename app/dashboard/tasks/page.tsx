import { createClient } from "@/lib/supabase/server";
import { addTask } from "./actions";
import TaskStatusSelect from "@/components/TaskStatusSelect";

export default async function TasksPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: tasks } = await supabase
    .from("tasks")
    .select("id, title, subject, status, due_date")
    .eq("owner_id", user?.id)
    .order("due_date", { ascending: true, nullsFirst: false });

  const todo    = tasks?.filter((t) => t.status === "todo")        ?? [];
  const doing   = tasks?.filter((t) => t.status === "in_progress") ?? [];
  const done    = tasks?.filter((t) => t.status === "done")        ?? [];

  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-primary">Tasks</h1>
          <p className="text-secondary text-sm mt-1">Private to you — your batchmates can&apos;t see this</p>
        </div>
        <div className="flex gap-2 font-mono text-xs">
          <span className="bg-elevated border border-border text-secondary px-3 py-1 rounded-full">{todo.length} to do</span>
          <span className="bg-accentSoft border border-accent/30 text-accentText px-3 py-1 rounded-full">{doing.length} in progress</span>
          <span className="bg-success/10 border border-success/20 text-success px-3 py-1 rounded-full">{done.length} done</span>
        </div>
      </div>

      {/* Add task */}
      <div className="bg-surface border border-border rounded-2xl p-6 mb-8">
        <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-4">Add a task</p>
        <form action={addTask} className="grid grid-cols-3 gap-3">
          <input name="title" placeholder="What do you need to do?" required className="col-span-3" />
          <input name="subject" placeholder="Subject (optional)" className="col-span-2" />
          <input name="due_date" type="date" />
          <button type="submit"
            className="col-span-3 bg-accent hover:bg-accent/90 text-white py-2.5 rounded-lg font-medium transition-colors">
            Add task
          </button>
        </form>
      </div>

      {/* Task list */}
      {tasks?.length === 0 ? (
        <div className="text-center py-16 text-secondary">
          <p className="text-4xl mb-3">✅</p>
          <p className="font-medium">No tasks yet</p>
          <p className="text-sm mt-1">Add your assignments and deadlines above.</p>
        </div>
      ) : (
        <div className="grid gap-2">
          {tasks?.map((t) => {
            const isOverdue = t.due_date && new Date(t.due_date) < new Date() && t.status !== "done";
            return (
              <div key={t.id}
                className={`flex items-center gap-4 bg-surface border rounded-xl px-5 py-4 transition-all ${
                  t.status === "done" ? "border-border opacity-50" : isOverdue ? "border-warn/30" : "border-border"
                }`}>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm ${t.status === "done" ? "line-through text-secondary" : "text-primary"}`}>
                    {t.title}
                  </p>
                  <p className={`text-xs font-mono mt-0.5 ${isOverdue ? "text-warn" : "text-secondary"}`}>
                    {t.subject ?? "General"}
                    {t.due_date ? ` · due ${new Date(t.due_date).toLocaleDateString()}${isOverdue ? " · overdue" : ""}` : ""}
                  </p>
                </div>
                <TaskStatusSelect taskId={t.id} status={t.status} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
