import { login } from "./actions";

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="min-h-screen bg-base flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="font-mono text-accent font-bold text-2xl">{"<CH />"}</span>
          <h1 className="font-display text-2xl font-bold text-primary mt-2">Welcome back</h1>
          <p className="text-secondary text-sm mt-1">BS CSE · IIT Patna</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6">
          {searchParams.error && (
            <div className="mb-4 bg-warnSoft border border-warn/30 text-warn text-sm rounded-lg px-4 py-3">
              {searchParams.error}
            </div>
          )}

          <form action={login} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-medium text-secondary mb-2 font-mono uppercase tracking-wider">
                Email
              </label>
              <input name="email" type="email" required placeholder="you@iitp.ac.in" />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-2 font-mono uppercase tracking-wider">
                Password
              </label>
              <input name="password" type="password" required placeholder="••••••••" />
            </div>
            <button type="submit"
              className="w-full bg-accent hover:bg-accent/90 text-white py-2.5 rounded-lg font-medium transition-colors mt-2">
              Log in
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-secondary mt-4">
          New here?{" "}
          <a href="/signup" className="text-accent hover:underline">Create an account</a>
        </p>
      </div>
    </main>
  );
}
