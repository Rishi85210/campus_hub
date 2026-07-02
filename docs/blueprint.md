# CampusHub — Project Blueprint

**Built by:** BS CSE, IIT Patna students
**Status:** Phase 1 in development
**Version:** 1.0 (Blueprint)

---

## 1. Vision & Problem Statement

Students in the BS CSE batch currently coordinate everything — resource
sharing, doubt-solving, project tracking, announcements — through a single
WhatsApp group. This causes three concrete problems:

1. **Signal loss** — academic messages compete with personal chats for
   attention, and important resources get buried within days.
2. **No structure** — there's no way to search, tag, or organize content;
   everything lives in scrollback.
3. **No tracking** — there's no shared way to see progress, skill growth,
   or who's working on what.

**CampusHub** is a single web platform that replaces these ad-hoc channels
with structured, searchable, role-aware tools — built first for one batch,
designed from day one to scale to the wider IIT Patna CS community.

---

## 2. Goals & Non-Goals

**Goals (V1 — this batch, ~next 2 months)**
- Centralized, searchable resource hub
- Channel-based communication (replaces WhatsApp for academic use)
- Doubt-solving board with threaded answers
- Personal task/progress tracker

**Goals (V2 — once club joins, ~months 3–4)**
- Skill/expertise tagging and peer discovery
- Procrastination tools (focus sessions, streaks)
- Project/team collaboration boards

**Goals (V3 — community-wide rollout)**
- Multi-batch / multi-branch support
- Public resource library with moderation
- Analytics dashboard for engagement & academic trends

**Non-goals (explicitly out of scope for now)**
- Replacing institute LMS/ERP systems
- Video conferencing (use existing tools — don't rebuild Zoom)
- Mobile native apps (responsive web first; PWA later if needed)

---

## 3. Target Users

| Persona | Need |
|---|---|
| **Batchmate (primary)** | Find notes/PYQs fast, get doubts answered, track own deadlines |
| **Club contributor (V2)** | Moderate content, build features, manage channels |
| **Wider community (V3)** | Browse public resources, ask cross-batch questions |

---

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Browser (Client)                    │
│   Next.js App Router · React · Tailwind                  │
│   - Server Components (data fetched on server, fast load)│
│   - Client Components (interactive: chat, forms, timers) │
└───────────────────────┬───────────────────────────────────┘
                        │  HTTPS
┌───────────────────────▼───────────────────────────────────┐
│                  Next.js Server (Vercel)                  │
│   - Server Components / Route Handlers (app/api/*)        │
│   - Auth session handling (cookies via @supabase/ssr)     │
└───────────────────────┬───────────────────────────────────┘
                        │
┌───────────────────────▼───────────────────────────────────┐
│                        Supabase                           │
│   - Postgres DB (profiles, resources, channels, etc.)     │
│   - Auth (email/password, sessions, JWT)                  │
│   - Storage (uploaded notes/PDFs)                          │
│   - Realtime (live chat, live doubt updates)               │
│   - Row Level Security (DB-enforced authorization)         │
└─────────────────────────────────────────────────────────────┘
```

**Why this shape:** a single managed backend (Supabase) avoids running
your own auth server, file server, and database server separately —
which would be the realistic alternative in a "build everything custom"
setup. This is also genuinely how many funded startups ship v1.

---

## 5. Tech Stack & Justification

| Layer | Choice | Why |
|---|---|---|
| Frontend framework | Next.js 14 (App Router) | Industry-standard React framework; Server Components reduce client JS; great Vercel integration |
| Language | TypeScript | Catches bugs at compile time; expected in any SDE interview/job |
| Styling | Tailwind CSS | Fast to build with, no separate CSS files to maintain |
| Backend/DB | Supabase (Postgres) | Real SQL database + auth + storage + realtime, without running your own servers |
| Hosting | Vercel | Zero-config CI/CD from GitHub, generous free tier |
| Auth | Supabase Auth (email/password → OAuth later) | Built-in, secure, integrates with RLS |
| Version control | Git + GitHub | Non-negotiable industry standard |

---

## 6. Data Model (Phase 1)

See `supabase/schema.sql` for the executable version. Summary:

- `profiles` — one row per student (name, roll number, branch, batch)
- `resources` — notes, PYQs, links; tagged by subject/semester
- `channels` + `messages` — structured group chat
- `doubts` + `doubt_replies` — Q&A board
- `tasks` — private per-user progress tracker

**Security model:** every table has Row Level Security enabled. Public
data (resources, channels, doubts) is readable by any logged-in batch
member but only writable as yourself. Private data (tasks) is visible
only to its owner. This is enforced in the database, not just the UI —
so even a buggy frontend can't leak or corrupt another student's data.

---

## 7. "Industry-grade" practices we'll apply

This is what separates a weekend hack from something you can put on a
resume and actually trust with real student data:

### Code & repo
- **Git workflow:** `main` branch always deployable; feature branches
  (`feature/auth`, `feature/resource-upload`) merged via Pull Requests
- **Conventional commits** (`feat:`, `fix:`, `docs:`) for a readable history
- **Environment separation:** `.env.local` never committed (already in
  `.gitignore`); separate Supabase projects for dev vs production later

### Security
- Row Level Security on every table (no exceptions)
- Secrets only in environment variables, never hardcoded
- Input validation on every form (client *and* server side)
- Rate limiting on auth endpoints once public (Supabase has this built in)

### Quality
- TypeScript strict mode — no silent `any` types
- ESLint + Prettier for consistent code style
- Manual QA checklist before each release (we'll write one in Phase 1)
- Automated tests added incrementally starting Phase 2 (Vitest for logic,
  Playwright for critical flows like login/upload)

### Operations
- CI: GitHub Actions runs lint + build on every PR before merge
- CD: Vercel auto-deploys `main` on every merge (preview deploys per PR)
- Error tracking: Sentry (free tier) once we have real users
- Basic analytics: Vercel Analytics or Plausible (privacy-friendly)

### Accessibility & UX baseline
- Keyboard-navigable, visible focus states
- Color contrast meets WCAG AA
- Responsive down to mobile (most students will use this on phones)

---

## 8. Roadmap & Milestones

| Phase | Scope | Target |
|---|---|---|
| **0 — Foundation** ✅ | Project scaffold, DB schema, Supabase wiring | Done |
| **1 — Core MVP** | Auth, Resource Hub, Channels/Chat, Doubt Board, Tasks | Weeks 1–6 |
| **1.5 — Batch rollout** | Deploy, onboard batchmates, gather feedback | Week 7 |
| **2 — Club expansion** | Skill tagging, focus tools, project boards, club contributors join repo | Months 3–4 |
| **3 — Community rollout** | Multi-batch support, moderation, public library | Month 5+ |

---

## 9. Team & Ownership (current)

- **Solo founder/dev (you):** full-stack development, product decisions
- **Club members (joining Phase 2):** feature development, content
  moderation, QA — onboarded via the GitHub repo + this blueprint as
  shared reference

---

## 10. Success Metrics

- **Activation:** % of batch that creates an account in week 1
- **Retention:** % of batch using it weekly by week 4
- **Resource coverage:** number of subjects with ≥5 resources uploaded
- **Doubt resolution:** % of doubts marked resolved within 48 hours
- **WhatsApp displacement (qualitative):** informal check-in — has academic
  traffic actually moved off WhatsApp?

---

## 11. Open Risks

- **Adoption risk:** batch may default back to WhatsApp out of habit →
  mitigate with a hard "academic content moves here" social push at launch
- **Solo-dev bandwidth:** scope is large for one person → strictly enforce
  phase boundaries above, resist scope creep until Phase 2 help arrives
- **Data trust:** students need confidence their data (esp. doubts, tasks)
  is private → RLS policies + clear privacy note on the app itself
