import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, roll_number")
    .eq("id", user?.id)
    .single();

  const links = [
    { href: "/dashboard",            icon: "⌂",  label: "Home"      },
    { href: "/dashboard/resources",  icon: "📚", label: "Resources" },
    { href: "/dashboard/chat",       icon: "💬", label: "Chat"      },
    { href: "/dashboard/doubts",     icon: "🤔", label: "Doubts"    },
    { href: "/dashboard/tasks",      icon: "✅", label: "Tasks"     },
  ];

  return (
    <div className="min-h-screen bg-base flex">
      {/* Sidebar */}
      <aside className="w-60 border-r border-border flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-border">
          <span className="font-mono text-accent font-bold text-base">{"<CH />"}</span>
          <p className="font-display font-semibold text-primary text-sm mt-0.5">CampusHub</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-secondary hover:text-primary hover:bg-elevated transition-all group">
              <span className="text-base">{l.icon}</span>
              <span className="font-medium">{l.label}</span>
            </Link>
          ))}
        </nav>

        {/* User + signout */}
        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-accentSoft border border-accent/30 flex items-center justify-center text-accent font-mono text-xs font-bold shrink-0">
              {profile?.full_name?.[0]?.toUpperCase() ?? "S"}
            </div>
            <div className="min-w-0">
              <p className="text-primary text-sm font-medium truncate">{profile?.full_name ?? "Student"}</p>
              <p className="text-secondary text-xs font-mono truncate">{profile?.roll_number ?? ""}</p>
            </div>
          </div>
          <form action={signOut}>
            <button className="text-xs text-secondary hover:text-warn transition-colors font-mono">
              → sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
