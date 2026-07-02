import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { askDoubt } from "./actions";

export default async function DoubtsPage() {
  const supabase = createClient();
  const { data: doubts } = await supabase
    .from("doubts")
    .select("id, subject, title, resolved, created_at, profiles(full_name)")
    .order("created_at", { ascending: false });

  const open     = doubts?.filter((d) => !d.resolved) ?? [];
  const resolved = doubts?.filter((d) =>  d.resolved) ?? [];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-primary">Doubts</h1>
          <p className="text-secondary text-sm mt-1">Ask, answer, mark resolved — no more lost questions</p>
        </div>
        <div className="flex gap-2 font-mono text-xs">
          <span className="bg-warn/10 text-warn border border-warn/20 px-3 py-1 rounded-full">{open.length} open</span>
          <span className="bg-success/10 text-success border border-success/20 px-3 py-1 rounded-full">{resolved.length} resolved</span>
        </div>
      </div>

      {/* Ask form */}
      <div className="bg-surface border border-border rounded-2xl p-6 mb-8">
        <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-4">Ask a doubt</p>
        <form action={askDoubt} className="grid gap-3">
          <input name="subject" placeholder="Subject (e.g. Operating Systems)" required />
          <input name="title" placeholder="What's your question?" required />
          <textarea name="body" placeholder="Add more detail (optional)" rows={2} />
          <button type="submit"
            className="bg-accent hover:bg-accent/90 text-white py-2.5 rounded-lg font-medium transition-colors">
            Post doubt
          </button>
        </form>
      </div>

      {/* Open doubts */}
      {open.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-3">Open</p>
          <div className="grid gap-2">
            {open.map((d) => (
              <Link key={d.id} href={`/dashboard/doubts/${d.id}`}
                className="flex items-center gap-4 bg-surface border border-border rounded-xl px-5 py-4 hover:border-accent/40 transition-all group">
                <div className="w-2 h-2 rounded-full bg-warn shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-primary group-hover:text-accent transition-colors truncate">{d.title}</p>
                  <p className="text-secondary text-xs font-mono mt-0.5">
                    {d.subject} · {(d.profiles as any)?.full_name ?? "Student"} · {new Date(d.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-secondary group-hover:text-accent transition-colors shrink-0">→</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Resolved doubts */}
      {resolved.length > 0 && (
        <div>
          <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-3">Resolved</p>
          <div className="grid gap-2">
            {resolved.map((d) => (
              <Link key={d.id} href={`/dashboard/doubts/${d.id}`}
                className="flex items-center gap-4 bg-surface border border-border rounded-xl px-5 py-4 hover:border-border/80 transition-all group opacity-60 hover:opacity-100">
                <div className="w-2 h-2 rounded-full bg-success shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-primary truncate">{d.title}</p>
                  <p className="text-secondary text-xs font-mono mt-0.5">
                    {d.subject} · {(d.profiles as any)?.full_name ?? "Student"}
                  </p>
                </div>
                <span className="text-secondary shrink-0">→</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {doubts?.length === 0 && (
        <div className="text-center py-16 text-secondary">
          <p className="text-4xl mb-3">🤔</p>
          <p className="font-medium">No doubts yet</p>
          <p className="text-sm mt-1">Post the first one above — your batch is here to help.</p>
        </div>
      )}
    </div>
  );
}
