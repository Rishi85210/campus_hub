export default function Home() {
  return (
    <main className="min-h-screen bg-base flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="font-mono text-accent font-bold text-lg">{"<CH />"}</span>
          <span className="text-primary font-display font-semibold">CampusHub</span>
        </div>
        <div className="flex gap-3">
          <a href="/login" className="text-sm text-secondary hover:text-primary transition-colors px-4 py-2">
            Log in
          </a>
          <a href="/signup" className="text-sm bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Get started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-accentSoft border border-accent/30 text-accentText text-xs font-mono px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          BS CSE · IIT Patna · Batch 2024–28
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-bold text-primary max-w-2xl leading-tight mb-6">
          Your batch, out of{" "}
          <span className="text-accent">WhatsApp</span>
        </h1>

        <p className="text-secondary text-lg max-w-xl mb-10 leading-relaxed">
          Resources, doubts, announcements, and tasks — structured, searchable,
          and actually yours. Not buried in 200 unread messages.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-16">
          <a href="/signup" className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Join your batch →
          </a>
          <a href="/login" className="border border-border hover:border-accent/50 text-secondary hover:text-primary px-6 py-3 rounded-lg font-medium transition-colors">
            Already have an account
          </a>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl w-full">
          {[
            { icon: "📚", label: "Resources", desc: "Notes, PYQs, slides — by subject" },
            { icon: "💬", label: "Chat", desc: "Channels, not group floods" },
            { icon: "🤔", label: "Doubts", desc: "Ask, answer, mark resolved" },
            { icon: "✅", label: "Tasks", desc: "Private progress tracker" },
          ].map((f) => (
            <div key={f.label} className="bg-surface border border-border rounded-xl p-4 text-left">
              <div className="text-2xl mb-3">{f.icon}</div>
              <p className="font-display font-semibold text-primary text-sm mb-1">{f.label}</p>
              <p className="text-secondary text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-border px-8 py-4 text-center text-secondary text-xs font-mono">
        built by BS CSE students, for BS CSE students · IIT Patna
      </footer>
    </main>
  );
}
