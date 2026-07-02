import { createClient } from "@/lib/supabase/server";

export default async function DashboardHome() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user?.id).single();

  const [{ count: resourceCount }, { count: doubtCount }, { count: taskCount }] = await Promise.all([
    supabase.from("resources").select("*", { count: "exact", head: true }),
    supabase.from("doubts").select("*", { count: "exact", head: true }).eq("resolved", false),
    supabase.from("tasks").select("*", { count: "exact", head: true }).eq("owner_id", user?.id).neq("status", "done"),
  ]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const stats = [
    { label: "Resources shared",     value: resourceCount ?? 0, icon: "📚", href: "/dashboard/resources" },
    { label: "Open doubts",          value: doubtCount    ?? 0, icon: "🤔", href: "/dashboard/doubts"   },
    { label: "Your pending tasks",   value: taskCount     ?? 0, icon: "✅", href: "/dashboard/tasks"    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-secondary text-sm font-mono mb-1">{greeting},</p>
        <h1 className="font-display text-3xl font-bold text-primary">
          {profile?.full_name?.split(" ")[0] ?? "Student"} 👋
        </h1>
        <p className="text-secondary mt-1">Here's what's happening in your batch today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <a key={s.label} href={s.href}
            className="bg-surface border border-border rounded-xl p-5 hover:border-accent/40 transition-colors group">
            <div className="text-2xl mb-3">{s.icon}</div>
            <p className="font-display text-3xl font-bold text-primary group-hover:text-accent transition-colors">
              {s.value}
            </p>
            <p className="text-secondary text-sm mt-1">{s.label}</p>
          </a>
        ))}
      </div>

      {/* Quick links */}
      <div className="bg-surface border border-border rounded-xl p-5">
        <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-4">Quick actions</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Upload a resource",   href: "/dashboard/resources", desc: "Share notes or PYQs with your batch" },
            { label: "Ask a doubt",         href: "/dashboard/doubts",   desc: "Get help from your batchmates"       },
            { label: "Open batch chat",     href: "/dashboard/chat",     desc: "See what's happening in #general"    },
            { label: "Add a task",          href: "/dashboard/tasks",    desc: "Track what you need to do today"     },
          ].map((q) => (
            <a key={q.label} href={q.href}
              className="flex flex-col gap-1 p-4 rounded-lg border border-border hover:border-accent/40 hover:bg-elevated transition-all">
              <p className="text-primary text-sm font-medium">{q.label} →</p>
              <p className="text-secondary text-xs">{q.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
