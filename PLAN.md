# PeakPath — Full Product & Implementation Plan

## Context

PeakPath is a goal-achievement and accountability platform that bridges the gap between high-level vision and daily action. The product blueprint specifies a 5-layer goal hierarchy (Vision > Annual Goal > OKR > Monthly Milestone > Weekly Sprint + Daily Task) combined with a 2-person accountability circle. This plan covers building the full-custom MVP (Path B) using React + Next.js + Supabase + Tailwind CSS.

The project directory is empty — this is a greenfield build.

---

## Product Overview

**Tagline:** From Vision to Daily Action — With Your Accountability Circle

**Problem:** Ambitious individuals have two extremes: high-level vision boards (OKR platforms at 30,000 feet) and basic task managers (ground level). Nobody bridges them cleanly. And isolation kills follow-through — accountability partners boost goal achievement from 43% to 76%.

**Solution:** PeakPath combines a 5-layer goal hierarchy with a deeply social accountability layer, built on neuroscience — not willpower.

**Target Users (MVP):** 2-person accountability circles — ambitious individuals pursuing career, financial, fitness, and personal development goals together.

**Brand:**
- Primary: Deep Purple `#6C3CE1` (ambition, premium)
- Secondary: Teal `#00C6AE` (momentum, growth)
- Tone: Warm but disciplined. Encouraging but honest. Elite but accessible.

---

## Product Features

### Core Feature 1: The 5-Layer Goal Stack
The foundational framework — every goal lives inside a hierarchy:

| Layer | What It Is | Example |
|-------|-----------|---------|
| **Vision** | 5-year life vision (the WHY) | "Be a VP of Engineering leading a 50-person team" |
| **Annual Goal** | Big yearly goal by category | "Get promoted to Senior Manager by Dec 2026" |
| **OKR (Quarterly)** | 1-3 objectives with 3-5 measurable key results | "O: Build leadership visibility. KR: Give 3 conference talks" |
| **Monthly Milestone** | Concrete checkpoint proving you're on track | "Submit CFP to 5 conferences by end of month" |
| **Weekly Sprint + Daily Task** | 1-3-5 task list (1 big, 3 medium, 5 small) | "Draft CFP abstract for ReactConf (big task)" |

Every task traces back to its Vision. This hierarchy is the core data model.

### Core Feature 2: The Mission Tower (Left Sidebar)
A persistent sidebar showing the full goal hierarchy at all times. Users see exactly how today's task connects to their 5-year vision. Color-coded by category:
- Career = Blue
- Finance = Green
- Fitness = Orange
- Personal Development = Purple

### Core Feature 3: The War Room Dashboard
The central command center with 7 widgets:
1. **Today's 1-3-5** — 1 big task, 3 medium, 5 small. Checkbox completion with celebration animations
2. **Momentum Score** — Visual 0-100 score combining streak length, weekly completion rate, and goal progress. Trend arrow shows direction
3. **Weekly Completion Rate** — Target 85% (12 Week Year method). Red/yellow/green gauge
4. **Sprint Burndown Chart** — Planned vs actual task completion across 12-week sprint
5. **Habit Streak Tracker** — Daily streaks per goal category. Longest streak prominently displayed
6. **Quick Win Log** — Feed of recent completions from both users with micro-celebrations
7. **Cognitive Load Indicator** — Warns when daily tasks exceed estimated available hours

### Core Feature 4: The Accountability Hub
The social engine that moves achievement from 43% to 76%:
- **Partner Dashboard** — See partner's goals, streaks, completion rate, momentum score
- **Weekly Check-In** — Every Monday: top 3 wins from last week + top 3 commitments for this week. Both users see each other's responses
- **Comment & Cheer System** — Comment on any goal/task/milestone. React with emojis (fire, trophy, lightning). @mention partner
- **Accountability Contract** — Optional quarterly written agreement: goals, check-in commitment, stakes
- **Goal Visibility Settings** — Per-goal: public to partner or private
- **Streak Battles** — Friendly competition: who has the longest streak? Mini leaderboard
- **Monthly Retrospective** — Guided end-of-month review: What worked? What didn't? What changes?

### Core Feature 5: AI Goal Breakdown Engine
Eliminates blank-page paralysis:
- **Goal Decomposition** — Input "Get promoted to Senior Manager by December 2026" → AI generates 3 quarterly OKRs, monthly milestones, weekly targets, daily tasks
- **Implementation Intentions** — AI prompts: When? Where? What triggers start? What if X blocks you? Generates if-then statements
- **Cognitive Load Check** — AI estimates time for weekly tasks, warns if over-scheduled
- **Conflict Detection** — Flags when two goals compete for the same time/energy
- **Chunking Assistant** — One-click "Break this into 5 smaller steps"
- **Reframe Tool** — Converts vague goals ("get fit") into SMART + OKR format

### Core Feature 6: Elite Performance Features
Borrowed from elite sports performance science:
- **Intrinsic Motivation Anchor** — Every goal has a "Why" field. AI prompts: "This serves your vision of ___. Still true?"
- **Periodization** — After 3 intense sprint weeks, system suggests a lighter recovery week
- **Willpower Protection** — Set peak energy hours; high-priority tasks auto-scheduled there
- **Pre-Mortem Tool** — "Imagine this goal failed in 3 months. What went wrong?" Generates risk mitigation plan
- **After-Action Review** — Structured reflection after completing a goal/sprint
- **Energy/Recovery Tracking** — Daily 1-5 energy rating. System learns patterns
- **Focus Block Scheduling** — 90-minute deep work blocks synced with Google Calendar

### Core Feature 7: Review Rituals
- **Weekly Review** (Sunday evening, 15 min) — Celebrate wins, identify blockers, plan next week
- **Monthly Retrospective** — Both users answer: What worked? What didn't? What changes?
- **Quarterly OKR Grading** — Review and score OKRs (60-70% achievement = healthy target)

### Core Feature 8: Notification System
Respectful, earned notifications:
| Trigger | When | Message |
|---------|------|---------|
| Daily Morning | 7am (configurable) | Today's top 3 tasks. Max 1 sentence |
| Weekly Check-In | Sunday 6pm | "Time for your weekly review. 5 minutes." |
| Partner Activity | On completion | "[Partner] just completed [task]. You've got this!" |
| Streak At Risk | 8pm if no log | "Your X-day streak is at risk. Log one task." |
| Monthly Retro | Last Sunday of month | Retrospective prompt |
| Quarterly OKR | Last week of quarter | OKR grading reminder |

---

## Screens (10 Core Screens)

1. **Onboarding** — Vision setting, first goal creation, partner invitation
2. **Dashboard (War Room)** — Daily command center with all 7 widgets
3. **Goal Detail Page** — Full hierarchy for one goal with why statement and progress
4. **Goal Breakdown Wizard** — AI-powered step-by-step goal setup
5. **Accountability Hub** — Shared view with partner: their dashboard, check-ins, comments
6. **Weekly Review** — Guided Sunday evening ritual
7. **Monthly Retrospective** — End-of-month review with both users
8. **Sprint Overview** — 12-week sprint view with burndown chart
9. **Settings** — Profile, notifications, partner management, visibility
10. **Win Feed / Activity Log** — Chronological log of completions, check-ins, comments

---

## Key User Flows

### First-Time Onboarding (under 10 minutes)
1. Welcome screen → "Start My Journey" or "Join a Partner's Circle"
2. Vision Setting: "Describe your ideal life in 5 years." AI refines into crisp statement
3. Category Selection: Career / Finance / Fitness / Personal Development (1-4)
4. First Goal: Guided SMART + OKR setup. AI generates full breakdown instantly
5. Implementation Intentions: 3 if-then statements for first goal
6. Invite Partner: Email/link invitation with goal preview
7. First Daily Task: Commit to one task today — sets the habit from Day 1

### Daily Ritual (under 3 minutes)
1. Morning push notification → opens Today's 1-3-5 task list
2. Review tasks with time estimates. Cognitive load indicator confirms achievability
3. Check off tasks throughout day. Each triggers micro-celebration
4. Partner's recent activity visible in sidebar for social motivation
5. Evening: Optional end-of-day review — tasks completed, energy rating, tomorrow's blockers

---

## Future Roadmap (V2.0 — Months 4-6)

| Feature | Description |
|---------|-------------|
| Group Circles | Expand from 2 to 10 people |
| Mobile App | iOS/Android via Expo/React Native |
| Wearable Integration | Apple Health, Oura, WHOOP |
| Calendar Sync | Google Calendar / Outlook for focus blocks |
| Public Goal Profiles | Optional public sharing |
| Coaching Integration | Human coach portal with dashboard access |
| Advanced Analytics | Historical trends, success rate patterns |
| API & Integrations | Zapier/Make.com webhooks |

---

## Monetization Model (Future)

| Tier | Price | Features |
|------|-------|----------|
| Free | $0 | Solo use, 3 goals, basic tasks, no AI |
| Pro | $19/mo | Unlimited goals, full hierarchy, AI engine, 1 partner |
| Circle | $49/mo | Everything in Pro + up to 10 people, group check-ins |
| Elite | $99/mo | Everything in Circle + wearables, coach portal, analytics, API |

---

## Competitive Positioning

PeakPath is the only tool that unifies: Vision-to-daily-task bridge + accountability circle + AI breakdown + neuroscience UX. Competitors cover pieces:
- **Todoist/Things**: Great tasks, no hierarchy or accountability
- **Notion/ClickUp**: Flexible but heavy setup, no accountability rituals
- **Sunsama**: Beautiful daily planning, no goal hierarchy above weekly
- **Tability/Profit.co**: Strong OKR tracking, enterprise-focused, no personal layer
- **Coach.me**: Human coaches, expensive, no structured hierarchy

**Unfair advantage:** Built specifically for the 2-10 person accountability circle — not solo productivity, not enterprise OKRs.

---

---

# TECHNICAL SPECIFICATION

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 14+ (App Router, TypeScript) | SSR, API routes, file-based routing, great DX |
| Styling | Tailwind CSS + shadcn/ui | Rapid UI development, consistent design system |
| Database | Supabase (PostgreSQL) | Open source, RLS, realtime, generous free tier |
| Auth | Supabase Auth | Email/password + magic link, JWT, middleware |
| Realtime | Supabase Realtime | Partner dashboard live updates without refresh |
| AI | OpenAI API (GPT-4o) | Goal breakdown, chunking, reframing |
| Charts | Recharts | React-native charting, burndown/gauge/progress |
| Email | Resend | Transactional email for notifications |
| Validation | Zod | Runtime type validation for forms and API |
| Icons | Lucide React | Clean, consistent icon set |
| Hosting | Vercel (frontend) + Supabase (backend) | Zero-config deploys, free tier sufficient |
| State | React Server Components + `use` hook | Minimize client-side state, leverage server |

## Architecture Overview

```
Browser
  ├── Next.js App Router (React Server Components)
  │     ├── (auth) — login, signup
  │     ├── (onboarding) — 7-step first-time flow
  │     └── (dashboard) — main app
  │           ├── layout.tsx — Mission Tower sidebar + main content
  │           ├── dashboard/ — War Room
  │           ├── goals/ — CRUD + detail + wizard
  │           ├── circle/ — Accountability Hub
  │           ├── checkins/ — Weekly check-ins
  │           ├── review/ — Weekly + monthly reviews
  │           ├── sprints/ — 12-week sprint view
  │           └── settings/
  │
  ├── API Routes (/api)
  │     ├── ai/breakdown — GPT-4o goal decomposition
  │     ├── ai/chunk — Task splitting
  │     ├── ai/reframe — SMART conversion
  │     ├── ai/premortem — Failure analysis
  │     ├── notifications/ — Email queue
  │     └── cron/ — Scheduled notification triggers
  │
  └── Supabase
        ├── PostgreSQL (12 tables + RLS)
        ├── Auth (JWT + middleware)
        ├── Realtime (partner activity)
        └── Storage (avatars)
```

## Data Model (Full Schema)

### Entity Relationship Diagram

```
users ──1:N── goals ──1:N── okrs ──1:N── key_results
  │              │            │
  │              │            └──1:N── milestones
  │              │
  │              └──1:N── tasks
  │
  ├──N:M── circles (via circle_members)
  │
  ├──1:N── check_ins
  ├──1:N── comments
  ├──1:N── reactions
  └──1:N── sprints
```

### Table Definitions

**users** (profile extension of auth.users)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, references auth.users |
| name | text | NOT NULL |
| email | text | UNIQUE, NOT NULL |
| avatar_url | text | nullable |
| vision_statement | text | nullable |
| peak_energy_hours | jsonb | default '{"start": 9, "end": 12}' |
| created_at | timestamptz | default now() |

**circles**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, default gen_random_uuid() |
| name | text | NOT NULL |
| created_by | uuid | FK → users |
| created_at | timestamptz | default now() |

**circle_members**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| circle_id | uuid | FK → circles |
| user_id | uuid | FK → users |
| role | text | CHECK IN ('owner', 'partner') |
| joined_at | timestamptz | default now() |
| UNIQUE | | (circle_id, user_id) |

**goals**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users, NOT NULL |
| title | text | NOT NULL |
| category | text | CHECK IN ('career', 'finance', 'fitness', 'personal') |
| why_statement | text | nullable |
| target_date | date | nullable |
| status | text | CHECK IN ('active', 'completed', 'paused', 'archived'), default 'active' |
| parent_goal_id | uuid | FK → goals (self-referential), nullable |
| visibility | text | CHECK IN ('public', 'private'), default 'public' |
| created_at | timestamptz | default now() |

**okrs**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| goal_id | uuid | FK → goals, NOT NULL |
| user_id | uuid | FK → users, NOT NULL |
| objective | text | NOT NULL |
| quarter | text | CHECK IN ('Q1', 'Q2', 'Q3', 'Q4') |
| year | int | NOT NULL |
| progress_pct | int | default 0, CHECK 0-100 |
| created_at | timestamptz | default now() |

**key_results**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| okr_id | uuid | FK → okrs, NOT NULL |
| description | text | NOT NULL |
| metric_type | text | CHECK IN ('number', 'percent', 'boolean') |
| target_value | numeric | NOT NULL |
| current_value | numeric | default 0 |
| created_at | timestamptz | default now() |

**milestones**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| okr_id | uuid | FK → okrs, nullable |
| goal_id | uuid | FK → goals, nullable |
| title | text | NOT NULL |
| due_date | date | NOT NULL |
| completed_at | timestamptz | nullable |
| notes | text | nullable |
| CHECK | | okr_id IS NOT NULL OR goal_id IS NOT NULL |

**tasks**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users, NOT NULL |
| milestone_id | uuid | FK → milestones, nullable |
| goal_id | uuid | FK → goals, nullable |
| title | text | NOT NULL |
| size | text | CHECK IN ('big', 'medium', 'small'), NOT NULL |
| estimated_minutes | int | nullable |
| due_date | date | nullable |
| completed_at | timestamptz | nullable |
| implementation_intention | text | nullable |
| created_at | timestamptz | default now() |

**sprints**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users, NOT NULL |
| start_date | date | NOT NULL |
| end_date | date | NOT NULL |
| target_completion_rate | int | default 85 |
| actual_completion_rate | int | nullable |

**check_ins**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| circle_id | uuid | FK → circles, NOT NULL |
| user_id | uuid | FK → users, NOT NULL |
| week_number | int | NOT NULL |
| wins | text | nullable |
| commitments | text | nullable |
| blockers | text | nullable |
| energy_rating | int | CHECK 1-5, nullable |
| created_at | timestamptz | default now() |

**comments**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| entity_type | text | CHECK IN ('goal', 'task', 'milestone', 'checkin') |
| entity_id | uuid | NOT NULL |
| user_id | uuid | FK → users, NOT NULL |
| text | text | NOT NULL |
| created_at | timestamptz | default now() |

**reactions**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| entity_type | text | CHECK IN ('goal', 'task', 'milestone', 'checkin') |
| entity_id | uuid | NOT NULL |
| user_id | uuid | FK → users, NOT NULL |
| emoji | text | NOT NULL |
| created_at | timestamptz | default now() |
| UNIQUE | | (entity_type, entity_id, user_id, emoji) |

### Row Level Security (RLS) Policies

| Table | Policy | Rule |
|-------|--------|------|
| users | Own profile | user_id = auth.uid() |
| goals | Own goals | user_id = auth.uid() |
| goals | Partner visibility | visibility = 'public' AND user is in same circle |
| tasks | Own tasks | user_id = auth.uid() |
| check_ins | Circle members | user is member of check_in's circle |
| comments | Circle members | user is member of related circle |
| circles | Members only | user is in circle_members for that circle |

### Database Indexes

```sql
CREATE INDEX idx_goals_user_id ON goals(user_id);
CREATE INDEX idx_goals_parent ON goals(parent_goal_id);
CREATE INDEX idx_goals_category ON goals(user_id, category);
CREATE INDEX idx_tasks_user_due ON tasks(user_id, due_date) WHERE completed_at IS NULL;
CREATE INDEX idx_tasks_size ON tasks(user_id, size, due_date);
CREATE INDEX idx_okrs_goal ON okrs(goal_id);
CREATE INDEX idx_milestones_okr ON milestones(okr_id);
CREATE INDEX idx_checkins_circle ON check_ins(circle_id, week_number);
CREATE INDEX idx_comments_entity ON comments(entity_type, entity_id);
CREATE INDEX idx_reactions_entity ON reactions(entity_type, entity_id);
```

## API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/ai/breakdown` | POST | Goal → full hierarchy (OKRs, milestones, tasks) |
| `/api/ai/chunk` | POST | Task → 5 sub-tasks |
| `/api/ai/reframe` | POST | Vague goal → SMART + OKR format |
| `/api/ai/premortem` | POST | Goal → failure analysis + risk mitigation |
| `/api/ai/intentions` | POST | Goal → 3 if-then implementation intentions |
| `/api/notifications/send` | POST | Trigger email notification |
| `/api/cron/daily` | GET | Vercel cron: morning task reminders |
| `/api/cron/weekly` | GET | Vercel cron: Sunday review prompts |
| `/api/cron/streak-check` | GET | Vercel cron: 8pm streak-at-risk alerts |
| `/api/invite/[token]` | GET | Accept partner invitation |

## AI Prompt Architecture

All AI calls go through server-side API routes (never expose API key to browser).

**Goal Breakdown Prompt Structure:**
```
System: You are a goal-achievement coach using the 5-layer hierarchy...
User provides: goal title, category, target date, why statement
Output: JSON with { okrs: [...], milestones: [...], weeklyTargets: [...], starterTasks: [...] }
```

**Guardrails:**
- Max tokens: 2000 per breakdown call
- Structured JSON output with zod validation
- Retry with exponential backoff on failure
- Cache identical requests for 24 hours

## Security Architecture

- All API keys (OpenAI, Resend) stored in environment variables, never client-side
- Supabase RLS enforced on every table — no server-side bypass
- CSRF protection via Next.js built-in mechanisms
- Rate limiting on AI endpoints (10 requests/minute per user)
- Input sanitization on all user-generated content
- Partner invitations use time-limited signed tokens

## Real-time Architecture

Supabase Realtime channels for:
- `circle:{circle_id}` — partner task completions, check-ins, comments
- `user:{user_id}:tasks` — own task status changes (for multi-tab sync)

Client subscribes on dashboard mount, unsubscribes on unmount.

---

# DESIGN SPECIFICATION

## Brand Identity

| Element | Value |
|---------|-------|
| Primary Color | Deep Purple `#6C3CE1` — ambition, focus, premium |
| Secondary Color | Teal `#00C6AE` — momentum, clarity, growth |
| Success | Green `#22C55E` |
| Warning | Amber `#F59E0B` |
| Danger | Red `#EF4444` |
| Background | `#FAFAFA` (light) / `#0F0F13` (dark) |
| Surface | `#FFFFFF` (light) / `#1A1A24` (dark) |
| Text Primary | `#1A1A2E` (light) / `#F0F0F5` (dark) |
| Text Secondary | `#6B7280` (light) / `#9CA3AF` (dark) |

### Category Colors
| Category | Color | Hex | Icon |
|----------|-------|-----|------|
| Career | Blue | `#3B82F6` | Briefcase |
| Finance | Green | `#10B981` | TrendingUp |
| Fitness | Orange | `#F97316` | Flame |
| Personal Dev | Purple | `#8B5CF6` | Star |

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Display / Hero | Inter | 700 (Bold) | 36px / 2.25rem |
| H1 | Inter | 700 | 30px / 1.875rem |
| H2 | Inter | 600 (Semibold) | 24px / 1.5rem |
| H3 | Inter | 600 | 20px / 1.25rem |
| Body | Inter | 400 (Regular) | 16px / 1rem |
| Body Small | Inter | 400 | 14px / 0.875rem |
| Caption | Inter | 500 (Medium) | 12px / 0.75rem |
| Mono (data) | JetBrains Mono | 400 | 14px / 0.875rem |

### Spacing Scale (Tailwind)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px (1) | Icon padding |
| sm | 8px (2) | Tight spacing |
| md | 16px (4) | Default component padding |
| lg | 24px (6) | Section spacing |
| xl | 32px (8) | Major section gaps |
| 2xl | 48px (12) | Page-level spacing |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| sm | 6px | Buttons, inputs |
| md | 8px | Cards |
| lg | 12px | Modals, large cards |
| full | 9999px | Avatars, badges |

## Layout System

### Overall App Layout (3-Panel)

```
┌──────────────────────────────────────────────────────┐
│  Header Bar (logo, search, notifications, avatar)     │
├────────────┬─────────────────────┬───────────────────┤
│            │                     │                   │
│  Mission   │    Main Content     │  Accountability   │
│  Tower     │    (War Room /      │  Hub              │
│  (Left     │     Goal Detail /   │  (Right Panel)    │
│  Sidebar)  │     Review etc.)    │                   │
│            │                     │                   │
│  240px     │    flex-1           │  320px             │
│  fixed     │                     │  collapsible      │
│            │                     │                   │
└────────────┴─────────────────────┴───────────────────┘
```

- **Mobile (<768px):** Single column. Mission Tower becomes bottom tab bar. Accountability Hub accessible via tab.
- **Tablet (768-1024px):** Mission Tower collapsible. Hub hidden behind toggle.
- **Desktop (>1024px):** Full 3-panel layout.

### Mission Tower Sidebar (Left — 240px)

```
┌─────────────────────┐
│ 🏔 My Vision        │  ← Always visible, editable
│ "Be a VP of Eng..." │
├─────────────────────┤
│ ▼ Career [●●●○]     │  ← Category with progress dots
│   ▶ Get Promoted     │  ← Goal
│     ▶ Q2 OKR         │  ← OKR
│       • Milestone 1  │  ← Milestone
│       ○ Task A       │  ← Task (unchecked)
│       ● Task B       │  ← Task (checked)
│                      │
│ ▶ Finance [●○○○]     │  ← Collapsed category
│ ▶ Fitness [●●○○]     │
│ ▶ Personal [●●●●]    │
├─────────────────────┤
│ 📅 Sprint Week 4/12  │  ← Current sprint indicator
│ ━━━━━━━━━░░░ 33%     │
├─────────────────────┤
│ ☀ Today: 6/9 done    │  ← Quick daily stats
└─────────────────────┘
```

### War Room Dashboard (Main Content)

```
┌─────────────────────────────────────────┐
│  Good morning, Bolaji.           Apr 12 │
│  Your momentum is UP. Keep pushing.     │
├──────────────────┬──────────────────────┤
│                  │                      │
│  TODAY'S 1-3-5   │   MOMENTUM: 78/100  │
│                  │   ▲ +5 from last wk  │
│  ★ [Big Task]    │                      │
│  ○ Medium 1      │   WEEKLY: 87%       │
│  ○ Medium 2      │   ████████░░ 85% ✓  │
│  ○ Medium 3      │                      │
│  · Small 1       │   STREAK: 12 days   │
│  · Small 2       │   🔥🔥🔥🔥🔥🔥      │
│  · Small 3       │                      │
│  · Small 4       │                      │
│  · Small 5       │                      │
│                  │                      │
├──────────────────┴──────────────────────┤
│  SPRINT BURNDOWN                        │
│  ┌──────────────────────────────┐       │
│  │  ╲     planned               │       │
│  │    ╲  ·····actual            │       │
│  │      ╲····                   │       │
│  │        ·╲                    │       │
│  └──────────────────────────────┘       │
│  Wk1  Wk2  Wk3  Wk4  ...  Wk12        │
├─────────────────────────────────────────┤
│  QUICK WINS                             │
│  ✓ You: "Draft CFP abstract" — 2h ago   │
│  ✓ Partner: "Run 5K" — 4h ago           │
│  ✓ You: "Review budget" — yesterday     │
└─────────────────────────────────────────┘
```

### Goal Detail Page

```
┌─────────────────────────────────────────┐
│  ← Back to Goals                        │
│                                         │
│  🎯 Get Promoted to Senior Manager      │
│  Category: Career 🔵    Due: Dec 2026   │
│  Status: Active    Progress: ████░ 45%  │
│                                         │
│  WHY: "Leading a team lets me multiply  │
│  my impact and mentor others."          │
├─────────────────────────────────────────┤
│  QUARTERLY OKRs                         │
│  ┌─────────────────────────────────┐    │
│  │ Q2 2026: Build Leadership       │    │
│  │ Visibility                      │    │
│  │                                 │    │
│  │ KR1: Give 3 talks    [2/3] 67% │    │
│  │ KR2: Publish 5 posts [3/5] 60% │    │
│  │ KR3: Mentor 2 juniors [1/2] 50%│    │
│  │                                 │    │
│  │ Overall: 59%                    │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│  MILESTONES                             │
│  ✓ Jan: Complete leadership course      │
│  ✓ Feb: Give first internal talk        │
│  ◻ Mar: Submit 5 conference CFPs        │
│  ◻ Apr: Present to leadership team      │
├─────────────────────────────────────────┤
│  THIS WEEK'S TASKS                      │
│  ★ Draft ReactConf CFP abstract         │
│  ○ Review Q1 OKR scores                 │
│  ○ 1:1 with VP about promotion path     │
│  · Update LinkedIn with new talks       │
│  · Research Q3 conference deadlines     │
├─────────────────────────────────────────┤
│  [🤖 AI Breakdown] [✂ Chunk] [📝 Edit] │
└─────────────────────────────────────────┘
```

### Accountability Hub (Right Panel — 320px)

```
┌─────────────────────┐
│  PARTNER: Sarah      │
│  ●  Online now       │
├─────────────────────┤
│  Her Momentum: 72    │
│  Weekly: 81%         │
│  Streak: 8 days      │
├─────────────────────┤
│  RECENT ACTIVITY     │
│  ✓ "Run 5K" · 4h ago│
│  ✓ "Read ch.5" · 8h │
│  💬 "Crushed it!"   │
├─────────────────────┤
│  THIS WEEK'S CHECK-IN│
│                      │
│  Sarah's Wins:       │
│  1. Finished sprint  │
│  2. New PR on run    │
│  3. Budget on track  │
│                      │
│  Sarah's Commitments:│
│  1. Ship feature X   │
│  2. Run 3x this week │
│  3. Start book club  │
├─────────────────────┤
│  [💬 Comment]        │
│  [🔥 Cheer]          │
│  [📋 My Check-In]    │
└─────────────────────┘
```

## Component Library (shadcn/ui + Custom)

### From shadcn/ui (install these)
- Button, Card, Dialog, DropdownMenu, Input, Label, Textarea
- Select, Checkbox, Progress, Badge, Avatar, Tooltip
- Sheet (mobile sidebar), Tabs, Separator, Skeleton

### Custom Components to Build
| Component | Description |
|-----------|-------------|
| `MissionTower` | Left sidebar with collapsible goal tree |
| `TaskCard` | Task item with checkbox, size badge, time estimate |
| `TaskList135` | 1-3-5 grouped task view |
| `GoalCard` | Goal summary with category color, progress bar |
| `MomentumGauge` | Circular/radial gauge showing 0-100 score |
| `CompletionGauge` | Progress bar with 85% target line |
| `BurndownChart` | Recharts line chart (planned vs actual) |
| `StreakDisplay` | Fire emoji streak with count and category |
| `QuickWinFeed` | Activity feed with timestamps and avatars |
| `CognitiveLoadBar` | Hours used vs available with warning state |
| `CheckInForm` | Wins/commitments/blockers structured form |
| `PartnerDashboard` | Compact partner stats and recent activity |
| `CommentThread` | Comments with reactions on any entity |
| `EmojiReaction` | Reaction picker (fire, trophy, lightning) |
| `CategoryBadge` | Colored pill showing goal category |
| `ProgressDots` | Compact dot-based progress indicator |
| `CelebrationOverlay` | Confetti/fireworks animation on completion |
| `EmptyState` | Encouraging empty state with CTA |
| `WeeklyReviewWizard` | Step-by-step guided review flow |
| `GoalBreakdownWizard` | Multi-step AI goal setup |

## Animation & Micro-Interactions

| Trigger | Animation | Duration |
|---------|-----------|----------|
| Task completed | Checkbox fills with check + confetti burst | 400ms |
| Milestone completed | Trophy icon + fireworks overlay | 800ms |
| Goal completed | Full-screen confetti + celebration message | 1500ms |
| Streak milestone (7, 30, 100 days) | Special badge animation | 600ms |
| Partner completes task | Subtle glow on partner panel + toast | 300ms |
| Momentum score change | Number counter animation with trend arrow | 500ms |
| Navigation | Page transitions with fade/slide | 200ms |
| Loading states | Skeleton shimmer (shadcn default) | continuous |

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|-----------|-------|----------------|
| Mobile | <768px | Single column. Bottom tab nav (Dashboard, Goals, Circle, Profile). No sidebar. |
| Tablet | 768-1024px | Mission Tower collapses to icons. Hub hidden behind toggle button. |
| Desktop | 1024-1440px | Full 3-panel. Hub collapsible. |
| Wide | >1440px | Full 3-panel. Max content width 1440px, centered. |

## Accessibility Requirements

- All interactive elements keyboard navigable (tab order follows visual layout)
- ARIA labels on all icons, gauges, and charts
- Color-blind safe: never rely on color alone — use icons + labels
- Focus indicators on all interactive elements
- Minimum 4.5:1 contrast ratio on text
- Screen reader support for progress percentages and streaks
- Reduced motion option respects `prefers-reduced-motion`

---

## Phase 1: Project Scaffolding & Database (Sprint 1 — Week 1-2)

### 1.1 Project Setup
- `npx create-next-app@latest peakpath --typescript --tailwind --app --src-dir`
- Install dependencies: `@supabase/supabase-js`, `@supabase/ssr`, `shadcn/ui`, `recharts`, `openai`, `resend`, `lucide-react`, `zod`
- Initialize shadcn/ui with the PeakPath color tokens:
  - Primary: Deep Purple `#6C3CE1`
  - Secondary: Teal `#00C6AE`
  - Category colors: Career (blue), Finance (green), Fitness (orange), Personal Dev (purple)
- Set up environment variables template (`.env.local.example`)

### 1.2 Supabase Schema (Core Data Model)
Create migration files for these tables (with Row Level Security from day one):

```
users (extends Supabase auth.users)
  - id, name, email, avatar_url, vision_statement, peak_energy_hours, created_at

circles
  - id, name, created_by, created_at

circle_members
  - circle_id, user_id, role (owner/partner), joined_at

goals
  - id, user_id, title, category (career/finance/fitness/personal), why_statement,
    target_date, status, parent_goal_id (self-referential), visibility (public/private), created_at

okrs
  - id, goal_id, user_id, objective, quarter, year, progress_pct, created_at

key_results
  - id, okr_id, description, metric_type (number/percent/boolean), target_value,
    current_value, created_at

milestones
  - id, okr_id, goal_id, title, due_date, completed_at, notes

tasks
  - id, milestone_id, goal_id, user_id, title, size (big/medium/small),
    estimated_minutes, due_date, completed_at, implementation_intention, created_at

sprints
  - id, user_id, start_date, end_date, target_completion_rate, actual_completion_rate

check_ins
  - id, circle_id, user_id, week_number, wins, commitments, blockers,
    energy_rating (1-5), created_at

comments
  - id, entity_type, entity_id, user_id, text, created_at

reactions
  - id, entity_type, entity_id, user_id, emoji, created_at
```

### 1.3 Auth & User Profiles
- Supabase Auth with email/password + magic link
- Profile setup page: name, avatar, vision statement
- Protected routes via middleware

### 1.4 Goal CRUD
- Goal creation form with category selection (Career/Finance/Fitness/Personal Dev)
- Goal list view grouped by category with color coding
- Goal detail page showing the full hierarchy

**Files created:**
```
src/app/layout.tsx
src/app/page.tsx (landing/login)
src/app/(auth)/login/page.tsx
src/app/(auth)/signup/page.tsx
src/app/(dashboard)/layout.tsx (sidebar + main content layout)
src/app/(dashboard)/dashboard/page.tsx
src/app/(dashboard)/goals/page.tsx
src/app/(dashboard)/goals/[id]/page.tsx
src/app/(dashboard)/goals/new/page.tsx
src/lib/supabase/client.ts
src/lib/supabase/server.ts
src/lib/supabase/middleware.ts
src/types/database.ts (generated from Supabase)
supabase/migrations/001_initial_schema.sql
```

---

## Phase 2: Goal Hierarchy & Daily Tasks (Sprint 2 — Week 2-3)

### 2.1 5-Layer Hierarchy Navigation (Mission Tower)
- Left sidebar component showing: Vision > Goals > OKRs > Milestones > Tasks
- Expandable/collapsible tree structure
- Click any node to navigate to its detail view

### 2.2 OKR, Milestone, and Task CRUD
- OKR creation tied to a goal (quarterly objectives + key results)
- Milestone creation tied to OKR or goal
- Task creation with size (big/medium/small) and time estimates

### 2.3 Daily 1-3-5 Task View
- Today's tasks split into: 1 Big, 3 Medium, 5 Small
- Checkbox completion with micro-celebration animation
- Cognitive load indicator (total estimated minutes vs. available hours)

**Key files:**
```
src/components/mission-tower.tsx (left sidebar)
src/components/task-list.tsx (1-3-5 view)
src/app/(dashboard)/tasks/page.tsx
src/app/(dashboard)/okrs/new/page.tsx
src/app/(dashboard)/milestones/new/page.tsx
```

---

## Phase 3: Accountability Hub (Sprint 3 — Week 3-4)

### 3.1 Partner Invitation
- Invite by email link
- Partner preview of user's goals before joining
- Circle creation on acceptance

### 3.2 Shared Circle View
- See partner's dashboard: goals, streaks, completion rate, momentum
- Goal visibility settings (public to partner / private)

### 3.3 Weekly Check-In
- Form: top 3 wins, top 3 commitments, blockers, energy rating
- Both users see each other's check-ins
- Automated Monday prompt via notification

### 3.4 Comments & Reactions
- Comment on any goal, task, milestone, or check-in
- Emoji reactions (fire, trophy, lightning)

### 3.5 Streak Tracking
- Per-goal daily streak counter
- Streak battles leaderboard between partners
- "Streak at risk" notification at 8pm

**Key files:**
```
src/app/(dashboard)/circle/page.tsx
src/app/(dashboard)/circle/invite/page.tsx
src/app/(dashboard)/checkins/page.tsx
src/components/partner-dashboard.tsx
src/components/comments.tsx
src/components/streak-tracker.tsx
```

---

## Phase 4: AI Goal Breakdown Engine (Sprint 4 — Week 5-6)

### 4.1 Goal Breakdown Wizard
- User inputs a big goal (e.g., "Get promoted to Senior Manager by Dec 2026")
- Server-side OpenAI API call generates: 3 quarterly OKRs, monthly milestones, weekly targets, starter daily tasks
- User reviews, edits, and confirms the breakdown

### 4.2 Implementation Intentions Builder
- AI prompts: When? Where? What triggers your start? What if X blocks you?
- Generates if-then statements stored on each task

### 4.3 Chunking Assistant
- One-click "Break this into 5 smaller steps" on any task
- Cognitive load check: warns if over-scheduled

### 4.4 Reframe Tool
- Converts vague goals into SMART + OKR format

**Key files:**
```
src/app/api/ai/breakdown/route.ts
src/app/api/ai/chunk/route.ts
src/app/api/ai/reframe/route.ts
src/app/(dashboard)/goals/wizard/page.tsx
src/lib/openai.ts
```

---

## Phase 5: War Room Dashboard (Sprint 5 — Week 6-8)

### 5.1 Dashboard Widgets
- **Today's 1-3-5** — task list with completion animations
- **Momentum Score** — composite 0-100 (streak + completion rate + goal progress)
- **Weekly Completion Rate** — gauge with 85% target (red/yellow/green)
- **Sprint Burndown Chart** — Recharts line chart (planned vs actual)
- **Habit Streak Tracker** — per-category streaks
- **Quick Win Log** — feed of recent completions from both users
- **Cognitive Load Indicator** — estimated hours vs available

### 5.2 Sprint Overview
- 12-week sprint view with burndown
- Week-by-week target tracking

**Key files:**
```
src/app/(dashboard)/dashboard/page.tsx (enhanced)
src/components/momentum-score.tsx
src/components/burndown-chart.tsx
src/components/completion-gauge.tsx
src/components/quick-win-feed.tsx
src/app/(dashboard)/sprints/page.tsx
```

---

## Phase 6: Reviews & Notifications (Sprint 6 — Week 8-10)

### 6.1 Weekly Review Ritual
- Guided Sunday evening flow: celebrate wins, identify blockers, plan next week
- Both users complete independently, then see each other's

### 6.2 Monthly Retrospective
- End-of-month guided conversation: What worked? What didn't? What changes?

### 6.3 Notification System
- Background queue (not inline with user actions)
- Triggers: daily morning (7am), weekly check-in (Sun 6pm), partner activity, streak at risk (8pm), monthly retro, quarterly OKR review
- Email via Resend

### 6.4 Elite Performance Features
- Pre-Mortem Tool (AI-guided failure analysis)
- After-Action Review (structured reflection template)
- Willpower Protection (peak energy hour scheduling)
- Energy/Recovery tracking (daily 1-5 rating)

**Key files:**
```
src/app/(dashboard)/review/weekly/page.tsx
src/app/(dashboard)/review/monthly/page.tsx
src/app/api/notifications/route.ts
src/lib/notifications.ts
src/app/api/ai/premortem/route.ts
```

---

## Phase 7: Polish & Launch (Sprint 7 — Week 10-12)

### 7.1 Onboarding Flow
- Welcome > Vision Setting > Category Selection > First Goal (AI breakdown) > Implementation Intentions > Invite Partner > First Daily Task
- Must be completable in under 10 minutes

### 7.2 UX Polish
- Celebration animations (confetti/fireworks on task completion)
- Empty states for all screens (encouraging messages)
- Mobile responsiveness
- Loading states and error handling
- Dark mode support

### 7.3 Performance
- Optimize Supabase queries
- Add proper indexes
- Implement optimistic UI updates

### 7.4 Settings
- Profile management
- Notification preferences (timing, channels)
- Partner management
- Goal visibility defaults

**Key files:**
```
src/app/(onboarding)/layout.tsx
src/app/(onboarding)/welcome/page.tsx
src/app/(onboarding)/vision/page.tsx
src/app/(onboarding)/categories/page.tsx
src/app/(onboarding)/first-goal/page.tsx
src/app/(onboarding)/invite/page.tsx
src/app/(dashboard)/settings/page.tsx
```

---

## Verification & Testing

1. **Schema validation**: Run Supabase migrations locally, verify all tables and RLS policies
2. **Auth flow**: Sign up, log in, protected routes work correctly
3. **Goal hierarchy**: Create Vision > Goal > OKR > Milestone > Task, verify parent-child relationships
4. **Daily 1-3-5**: Create tasks of each size, verify they appear correctly on the dashboard
5. **Accountability**: Invite partner, verify shared view, check-in flow, comments/reactions
6. **AI breakdown**: Input a goal, verify generated hierarchy is reasonable and saveable
7. **Dashboard widgets**: Verify momentum score, burndown chart, streak tracking calculations
8. **Notifications**: Verify email delivery for key triggers
9. **Onboarding**: Complete full flow in under 10 minutes
10. **Mobile**: Test all screens at mobile viewport sizes

---

## UX Design Principles (The 7 Laws)

1. **Speed to Value** — New user sets first goal and sees daily tasks in under 10 minutes
2. **Daily Ritual Design** — Base use case completable in under 3 minutes/day
3. **Visible Progress Always** — Never more than one tap from knowing exactly how you're tracking
4. **Social Warmth** — Partner's progress feels motivating, never judgmental or toxic
5. **Cognitive Kindness** — Max 9 tasks visible. Max 3 decisions at once. Protect the brain
6. **Celebrate Small** — Every completed task triggers micro-celebration at every layer
7. **Honest Reflection** — Gently confront avoidance with compassion, not shame

---

## Implementation Order Summary

| Sprint | Weeks | Focus | Key Deliverable |
|--------|-------|-------|----------------|
| 1 | 1-2 | Scaffolding + DB + Auth + Goal CRUD | Users can create and view goals |
| 2 | 2-3 | 5-layer hierarchy + Daily 1-3-5 | Full goal tree + daily task view |
| 3 | 3-4 | Accountability Hub | Partner view + check-ins + streaks |
| 4 | 5-6 | AI Engine | Goal breakdown wizard works |
| 5 | 6-8 | War Room Dashboard | All widgets live |
| 6 | 8-10 | Reviews + Notifications | Weekly/monthly rituals + emails |
| 7 | 10-12 | Onboarding + Polish | Production-ready MVP |
