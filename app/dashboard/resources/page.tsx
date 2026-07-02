import { createClient } from "@/lib/supabase/server";
import { addResource } from "./actions";

const TYPE_COLORS: Record<string, string> = {
  note:  "bg-blue-500/10 text-blue-400 border-blue-500/20",
  pyq:   "bg-purple-500/10 text-purple-400 border-purple-500/20",
  slide: "bg-green-500/10 text-green-400 border-green-500/20",
  link:  "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export default async function ResourcesPage() {
  const supabase = createClient();
  const { data: resources } = await supabase
    .from("resources")
    .select("id, title, subject, semester, resource_type, url, description, created_at, profiles(full_name)")
    .order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-primary">Resources</h1>
          <p className="text-secondary text-sm mt-1">All notes, PYQs, and links — shared by your batch</p>
        </div>
        <span className="font-mono text-xs text-secondary border border-border rounded-full px-3 py-1">
          {resources?.length ?? 0} items
        </span>
      </div>

      {/* Upload form */}
      <div className="bg-surface border border-border rounded-2xl p-6 mb-8">
        <p className="text-xs font-mono text-secondary uppercase tracking-wider mb-4">Share a resource</p>
        <form action={addResource} className="grid grid-cols-2 gap-3">
          <input name="title" placeholder="Title" required className="col-span-2" />
          <input name="subject" placeholder="Subject (e.g. Data Structures)" required />
          <input name="semester" type="number" placeholder="Semester" />
          <select name="resource_type" required>
            <option value="note">📝 Note</option>
            <option value="pyq">📄 PYQ</option>
            <option value="slide">🖼 Slide</option>
            <option value="link">🔗 Link</option>
          </select>
          <input name="url" placeholder="Link to file or resource" required />
          <textarea name="description" placeholder="Short description (optional)" className="col-span-2" rows={2} />
          <button type="submit"
            className="col-span-2 bg-accent hover:bg-accent/90 text-white py-2.5 rounded-lg font-medium transition-colors">
            Share resource
          </button>
        </form>
      </div>

      {/* Resource list */}
      <div className="grid gap-3">
        {resources?.length === 0 && (
          <div className="text-center py-16 text-secondary">
            <p className="text-4xl mb-3">📭</p>
            <p className="font-medium">No resources yet</p>
            <p className="text-sm mt-1">Be the first to share something with your batch.</p>
          </div>
        )}
        {resources?.map((r) => (
          <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer"
            className="flex items-start gap-4 bg-surface border border-border rounded-xl p-4 hover:border-accent/40 transition-all group">
            <div className="shrink-0 w-10 h-10 rounded-lg bg-elevated border border-border flex items-center justify-center text-lg">
              {r.resource_type === "note" ? "📝" : r.resource_type === "pyq" ? "📄" : r.resource_type === "slide" ? "🖼" : "🔗"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <p className="font-medium text-primary group-hover:text-accent transition-colors truncate">{r.title}</p>
                <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${TYPE_COLORS[r.resource_type] ?? ""}`}>
                  {r.resource_type}
                </span>
              </div>
              {r.description && <p className="text-secondary text-sm truncate">{r.description}</p>}
              <p className="text-secondary text-xs mt-1 font-mono">
                {r.subject}{r.semester ? ` · Sem ${r.semester}` : ""} ·{" "}
                {(r.profiles as any)?.full_name ?? "Student"} ·{" "}
                {new Date(r.created_at).toLocaleDateString()}
              </p>
            </div>
            <span className="text-secondary group-hover:text-accent transition-colors text-sm shrink-0">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
