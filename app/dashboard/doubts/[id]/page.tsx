import { createClient } from "@/lib/supabase/server";
import { addReply, markResolved } from "./actions";

export default async function DoubtThreadPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: doubt } = await supabase
    .from("doubts")
    .select("id, subject, title, body, resolved, profiles(full_name)")
    .eq("id", params.id)
    .single();

  const { data: replies } = await supabase
    .from("doubt_replies")
    .select("id, body, created_at, upvotes, profiles(full_name)")
    .eq("doubt_id", params.id)
    .order("upvotes", { ascending: false });

  const replyAction   = addReply.bind(null, params.id);
  const resolveAction = markResolved.bind(null, params.id);

  return (
    <div className="p-8 max-w-2xl">
      {/* Back */}
      <a href="/dashboard/doubts" className="text-secondary hover:text-primary text-sm font-mono transition-colors mb-6 block">
        ← back to doubts
      </a>

      {/* Doubt header */}
      <div className="bg-surface border border-border rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <span className="text-xs font-mono bg-accentSoft text-accentText border border-accent/20 px-2.5 py-1 rounded-full">
            {doubt?.subject}
          </span>
          {doubt?.resolved
            ? <span className="text-xs font-mono bg-success/10 text-success border border-success/20 px-2.5 py-1 rounded-full">✓ Resolved</span>
            : <form action={resolveAction}><button className="text-xs font-mono text-secondary hover:text-success transition-colors">Mark resolved</button></form>
          }
        </div>
        <h1 className="font-display text-xl font-bold text-primary mb-2">{doubt?.title}</h1>
        {doubt?.body && <p className="text-secondary text-sm leading-relaxed">{doubt.body}</p>}
        <p className="text-secondary/50 text-xs font-mono mt-3">
          asked by {(doubt?.profiles as any)?.full_name ?? "Student"}
        </p>
      </div>

      {/* Replies */}
      <div className="mb-6">
        <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-3">
          {replies?.length ?? 0} {replies?.length === 1 ? "reply" : "replies"}
        </p>
        <div className="grid gap-3">
          {replies?.map((r, i) => (
            <div key={r.id} className={`bg-surface border rounded-xl p-5 ${i === 0 && (replies?.length ?? 0) > 0 ? "border-accent/30" : "border-border"}`}>
              {i === 0 && (replies?.length ?? 0) > 0 && (
                <span className="text-xs font-mono text-accent mb-2 block">top answer</span>
              )}
              <p className="text-primary text-sm leading-relaxed">{r.body}</p>
              <p className="text-secondary/50 text-xs font-mono mt-3">
                {(r.profiles as any)?.full_name ?? "Student"} · {new Date(r.created_at).toLocaleDateString()}
              </p>
            </div>
          ))}
          {replies?.length === 0 && (
            <p className="text-secondary text-sm py-4">No replies yet — be the first to help.</p>
          )}
        </div>
      </div>

      {/* Reply form */}
      <div className="bg-surface border border-border rounded-2xl p-6">
        <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-4">Write a reply</p>
        <form action={replyAction} className="grid gap-3">
          <textarea name="body" required placeholder="Your answer..." rows={3} />
          <button type="submit"
            className="bg-accent hover:bg-accent/90 text-white py-2.5 rounded-lg font-medium transition-colors">
            Post reply
          </button>
        </form>
      </div>
    </div>
  );
}
