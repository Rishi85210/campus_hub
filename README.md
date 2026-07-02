# CampusHub — Phase 1 scaffold

# CampusHub — Phase 1 (MVP)

## What's in this build
- Next.js 14 (App Router) + TypeScript + Tailwind
- Supabase: Auth, Postgres DB, Realtime — see `lib/supabase/`
- `middleware.ts` — protects everything under `/dashboard`, keeps sessions fresh
- `supabase/schema.sql` — full schema with RLS policies, commented for learning

### Pages built
- `/` — landing page
- `/signup`, `/login` — Supabase Auth (email/password)
- `/dashboard` — home
- `/dashboard/resources` — add + browse shared notes/PYQs/links
- `/dashboard/chat` — realtime group chat (#general)
- `/dashboard/doubts` — ask doubts, threaded replies, mark resolved
- `/dashboard/tasks` — private per-user task tracker

## Setup

1. **Install Node.js** (v18+): https://nodejs.org
2. **Create a free Supabase project**: https://supabase.com/dashboard
3. **Run the schema**: Supabase → SQL Editor → paste all of `supabase/schema.sql` → Run
4. **Get API keys**: Project Settings → API → copy "Project URL" and "anon public" key
5. **Env vars**:
   ```
   cp .env.local.example .env.local
   ```
   Paste in your URL + anon key.
6. **Install + run**:
   ```
   npm install
   npm run dev
   ```
   Open http://localhost:3000

7. **Important — confirm email setting**: by default Supabase requires email
   confirmation before login works. For testing with your batch quickly:
   Supabase → Authentication → Providers → Email → turn OFF "Confirm email"
   (turn it back on before a real public launch).

## What's next (Phase 2, once this is tested with your batch)
- [ ] File upload to Supabase Storage (currently resources are link-only)
- [ ] Skill/expertise tagging on profiles
- [ ] Focus timer / streaks (anti-procrastination)
- [ ] Project/team boards
- [ ] Multiple chat channels (currently just #general)

Tell Claude which piece to build next when you're ready.

