# PeakPath — Full Product & Implementation Plan

> **Scope revision (Apr 2026):** Based on Codex review, MVP is narrowed to 5 core web flows. Elite features move to fast-follow phases. Schema, RLS, privacy model, and metrics are tightened before any code is written.

## Context

PeakPath is a goal-achievement and accountability platform that bridges the gap between high-level vision and daily action. The product blueprint specifies a 5-layer goal hierarchy (Vision > Annual Goal > OKR > Monthly Milestone > Weekly Sprint + Daily Task) combined with a 2-person accountability circle. This plan covers building the full-custom MVP (Path B) using React + Next.js + Supabase + Tailwind CSS.

The project directory is empty — this is a greenfield build.

---

## MVP Scope (Weeks 1–6): Core Web Flows Only

These are the only flows that ship in the MVP. Everything else is fast-follow.

| # | Flow | Why it's MVP |
|---|------|-------------|
| 1 | Auth + profile + vision statement | Gate to everything |
| 2 | 5-layer goal hierarchy (create/view/edit) | Core product value |
| 3 | Daily 1-3-5 task view + completion | Daily ritual, habit formation |
| 4 | Partner invite + shared circle view | Accountability (the 43%→76% effect) |
| 5 | Weekly check-in (wins + commitments) | Social accountability loop |

**Deliberately cut from MVP:**
- AI goal breakdown engine → Fast-follow 1
- War Room dashboard widgets (momentum score, burndown, gauges) → Fast-follow 1
- Notification system → Fast-follow 1
- Weekly review ritual → Fast-follow 1
- Streak tracking → Fast-follow 2
- Elite performance features (pre-mortem, periodization, energy tracking) → Fast-follow 2
- Google Calendar sync → Fast-follow 3
- Search, conflict detection, pattern learning → Fast-follow 3 or cut

---

## Fast-Follow Phases

### Fast-Follow 1 (Weeks 7–10): Engagement Engine
- AI goal breakdown wizard (GPT-4o, server-side)
- War Room dashboard: Today's 1-3-5, weekly completion rate gauge, streak tracker
- Email notifications: daily morning, Sunday review prompt, streak-at-risk
- Weekly review ritual screen (Sunday evening guided flow)

### Fast-Follow 2 (Weeks 11–14): Performance Layer
- Momentum score (formula-defined, see Metrics Spec)
- Sprint burndown chart
- Pre-mortem tool (AI-guided)
- Energy/recovery tracking (daily 1-5 rating)
- Streak battles leaderboard between partners
- Monthly retrospective screen

### Fast-Follow 3 (Weeks 15+): Scale & Polish
- Google Calendar sync (focus blocks)
- In-app notifications (not just email)
- Advanced analytics
- Group circles (3-10 people)
- Search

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

## Data Model (Revised Schema)

> Fixes Codex findings: explicit 5-layer FK chain, invitations table, per-table comments, notification preferences, corrected RLS.

### 5-Layer Hierarchy — Explicit FK Chain

Each layer has a hard FK to its parent so any task can always trace back to a goal and vision.

```
users.vision_statement (Layer 1 — Vision, on the user record)
  └── goals (Layer 2 — Annual Goal, category-tagged, year field)
        └── okrs (Layer 3 — Quarterly OKR)
              └── milestones (Layer 4 — Monthly Milestone)
                    └── tasks (Layer 5 — Daily Task, must have milestone_id)
```

`tasks.milestone_id` is **NOT NULL** — every task must belong to a milestone. This enforces full traceability. Tasks can also exist without a milestone (free tasks) by setting `milestone_id = NULL` only for the daily 1-3-5 quick-add flow; those are treated as "untracked" and excluded from OKR progress.

### Table Definitions

**users** (extends auth.users)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, references auth.users(id) |
| name | text | NOT NULL |
| email | text | UNIQUE, NOT NULL |
| avatar_url | text | nullable |
| vision_statement | text | nullable |
| timezone | text | NOT NULL, default 'UTC' |
| peak_energy_start | int | default 9 (hour, 0-23) |
| peak_energy_end | int | default 12 (hour, 0-23) |
| created_at | timestamptz | default now() |

**notification_preferences** (fixes Codex finding 5)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users(id), UNIQUE |
| daily_morning_enabled | bool | default true |
| daily_morning_hour | int | default 7 |
| weekly_review_enabled | bool | default true |
| streak_alert_enabled | bool | default true |
| partner_activity_enabled | bool | default true |
| email_opt_in | bool | default true |
| quiet_hours_start | int | nullable (hour, 0-23) |
| quiet_hours_end | int | nullable |

**circles**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| name | text | NOT NULL |
| created_by | uuid | FK → users(id), NOT NULL |
| created_at | timestamptz | default now() |

**circle_members**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| circle_id | uuid | FK → circles(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| role | text | CHECK IN ('owner', 'partner'), NOT NULL |
| joined_at | timestamptz | default now() |
| UNIQUE | | (circle_id, user_id) |

**invitations** (fixes Codex finding 8 — was missing entirely)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| circle_id | uuid | FK → circles(id), NOT NULL |
| invited_by | uuid | FK → users(id), NOT NULL |
| invitee_email | text | NOT NULL |
| token | text | UNIQUE, NOT NULL |
| status | text | CHECK IN ('pending', 'accepted', 'revoked', 'expired'), default 'pending' |
| expires_at | timestamptz | NOT NULL (default now() + 7 days) |
| accepted_at | timestamptz | nullable |
| resend_count | int | default 0 |
| created_at | timestamptz | default now() |

**goals** (Layer 2 — Annual Goals)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users(id), NOT NULL |
| title | text | NOT NULL |
| category | text | CHECK IN ('career', 'finance', 'fitness', 'personal'), NOT NULL |
| why_statement | text | nullable |
| target_year | int | NOT NULL |
| status | text | CHECK IN ('active', 'completed', 'paused', 'archived'), default 'active' |
| visibility | text | CHECK IN ('public', 'private'), default 'public' |
| created_at | timestamptz | default now() |

> Note: `parent_goal_id` removed — hierarchy is enforced via explicit layer tables, not self-referential FK.

**okrs** (Layer 3 — Quarterly)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| goal_id | uuid | FK → goals(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| objective | text | NOT NULL |
| quarter | text | CHECK IN ('Q1', 'Q2', 'Q3', 'Q4'), NOT NULL |
| year | int | NOT NULL |
| progress_pct | int | default 0, CHECK (progress_pct BETWEEN 0 AND 100) |
| created_at | timestamptz | default now() |

**key_results**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| okr_id | uuid | FK → okrs(id), NOT NULL |
| description | text | NOT NULL |
| metric_type | text | CHECK IN ('number', 'percent', 'boolean'), NOT NULL |
| target_value | numeric | NOT NULL |
| current_value | numeric | default 0 |
| created_at | timestamptz | default now() |

**milestones** (Layer 4 — Monthly)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| okr_id | uuid | FK → okrs(id), NOT NULL |
| title | text | NOT NULL |
| due_date | date | NOT NULL |
| completed_at | timestamptz | nullable |
| notes | text | nullable |

> `goal_id` removed — milestones always belong to an OKR. This enforces the chain.

**tasks** (Layer 5 — Daily)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users(id), NOT NULL |
| milestone_id | uuid | FK → milestones(id), nullable (null = untracked quick-add) |
| title | text | NOT NULL |
| size | text | CHECK IN ('big', 'medium', 'small'), NOT NULL |
| estimated_minutes | int | nullable |
| due_date | date | nullable |
| completed_at | timestamptz | nullable |
| created_at | timestamptz | default now() |

**check_ins** (Weekly, distinct from weekly_reviews — fixes Codex finding 4)
> **Check-in**: Partner-facing. Submitted Monday. Top 3 wins + commitments. Both partners see each other's.
> **Weekly review**: Solo. Submitted Sunday evening. Personal reflection on own progress. Does NOT require partner.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| circle_id | uuid | FK → circles(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| year | int | NOT NULL |
| week_number | int | NOT NULL (ISO week 1-53) |
| wins | text | nullable |
| commitments | text | nullable |
| blockers | text | nullable |
| created_at | timestamptz | default now() |
| UNIQUE | | (circle_id, user_id, year, week_number) |

**weekly_reviews** (Solo, Sunday evening — distinct from check_ins)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK → users(id), NOT NULL |
| year | int | NOT NULL |
| week_number | int | NOT NULL |
| wins | text | nullable |
| blockers | text | nullable |
| next_week_focus | text | nullable |
| created_at | timestamptz | default now() |
| UNIQUE | | (user_id, year, week_number) |

**goal_comments** (fixes Codex finding 2 — split by table, no polymorphism)
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| goal_id | uuid | FK → goals(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| text | text | NOT NULL |
| created_at | timestamptz | default now() |

**checkin_comments**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| check_in_id | uuid | FK → check_ins(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| text | text | NOT NULL |
| created_at | timestamptz | default now() |

**goal_reactions**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| goal_id | uuid | FK → goals(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| emoji | text | CHECK IN ('🔥', '🏆', '⚡'), NOT NULL |
| created_at | timestamptz | default now() |
| UNIQUE | | (goal_id, user_id, emoji) |

**checkin_reactions**
| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK |
| check_in_id | uuid | FK → check_ins(id), NOT NULL |
| user_id | uuid | FK → users(id), NOT NULL |
| emoji | text | CHECK IN ('🔥', '🏆', '⚡'), NOT NULL |
| created_at | timestamptz | default now() |
| UNIQUE | | (check_in_id, user_id, emoji) |

### Visibility Inheritance Rules (fixes Codex finding 3)

When `goals.visibility = 'private'`:
- OKRs, milestones, and tasks under that goal are **hidden from partner** (inherited)
- Activity from that goal does NOT appear in partner's quick win feed
- Progress metrics from that goal are **excluded** from shared momentum score / completion rate shown to partner
- Partner can see the goal title exists (so they know you have private goals) but not its contents

When `goals.visibility = 'public'`:
- All child OKRs, milestones, and tasks are visible to circle partners
- Activity appears in shared feed

This is enforced via Supabase RLS using a helper function:
```sql
CREATE OR REPLACE FUNCTION is_goal_visible_to(goal_id uuid, viewer_id uuid)
RETURNS boolean AS $$
  SELECT EXISTS (
    SELECT 1 FROM goals g
    JOIN circle_members cm1 ON cm1.user_id = g.user_id
    JOIN circle_members cm2 ON cm2.circle_id = cm1.circle_id AND cm2.user_id = viewer_id
    WHERE g.id = goal_id AND (g.user_id = viewer_id OR g.visibility = 'public')
  );
$$ LANGUAGE sql SECURITY DEFINER;
```

### Row Level Security — Complete Coverage (fixes Codex finding 9)

All policies follow pattern: owner always has full access; partner access is read-only on public data.

| Table | Operation | Rule |
|-------|-----------|------|
| users | SELECT | id = auth.uid() OR in same circle |
| users | INSERT/UPDATE/DELETE | id = auth.uid() |
| notification_preferences | ALL | user_id = auth.uid() |
| circles | SELECT | auth.uid() in circle_members for this circle |
| circles | INSERT | auth.uid() = created_by |
| circles | UPDATE/DELETE | auth.uid() = created_by |
| circle_members | SELECT | auth.uid() in same circle |
| circle_members | INSERT | auth.uid() = invited_by (via invitation) |
| circle_members | DELETE | auth.uid() = user_id (leave) OR circle owner |
| invitations | SELECT | invited_by = auth.uid() OR invitee_email = current user email |
| invitations | INSERT | invited_by = auth.uid() |
| invitations | UPDATE | invited_by = auth.uid() (revoke) |
| goals | SELECT | user_id = auth.uid() OR is_goal_visible_to(id, auth.uid()) |
| goals | INSERT/UPDATE/DELETE | user_id = auth.uid() |
| okrs | SELECT | user_id = auth.uid() OR is_goal_visible_to(goal_id, auth.uid()) |
| okrs | INSERT/UPDATE/DELETE | user_id = auth.uid() |
| key_results | SELECT | via okr owner or is_goal_visible_to |
| key_results | INSERT/UPDATE/DELETE | okr.user_id = auth.uid() |
| milestones | SELECT | via okr.goal visibility check |
| milestones | INSERT/UPDATE/DELETE | okr.user_id = auth.uid() |
| tasks | SELECT | user_id = auth.uid() OR (milestone visible to viewer) |
| tasks | INSERT/UPDATE/DELETE | user_id = auth.uid() |
| check_ins | SELECT | user is circle member |
| check_ins | INSERT | user_id = auth.uid() AND in circle |
| check_ins | UPDATE/DELETE | user_id = auth.uid() |
| weekly_reviews | ALL | user_id = auth.uid() |
| goal_comments | SELECT | auth.uid() in same circle as goal owner AND goal is public |
| goal_comments | INSERT | auth.uid() in same circle |
| goal_comments | UPDATE/DELETE | user_id = auth.uid() |
| checkin_comments | SELECT | auth.uid() in check_in's circle |
| checkin_comments | INSERT/UPDATE/DELETE | user_id = auth.uid() |
| goal_reactions | SELECT/INSERT/DELETE | same rules as goal_comments |
| checkin_reactions | SELECT/INSERT/DELETE | same rules as checkin_comments |

### Database Indexes

```sql
CREATE INDEX idx_goals_user_id ON goals(user_id);
CREATE INDEX idx_goals_category ON goals(user_id, category, target_year);
CREATE INDEX idx_okrs_goal ON okrs(goal_id);
CREATE INDEX idx_milestones_okr ON milestones(okr_id);
CREATE INDEX idx_tasks_user_due ON tasks(user_id, due_date) WHERE completed_at IS NULL;
CREATE INDEX idx_tasks_size ON tasks(user_id, size, due_date);
CREATE INDEX idx_checkins_circle_week ON check_ins(circle_id, year, week_number);
CREATE INDEX idx_invitations_token ON invitations(token) WHERE status = 'pending';
CREATE INDEX idx_invitations_email ON invitations(invitee_email) WHERE status = 'pending';
```

---

## Metrics Specification (fixes Codex finding 7)

> Fast-follow 1 feature, but defined now so frontend/backend/tests stay aligned.

### Weekly Completion Rate
```
completed_tasks_this_week / total_tasks_due_this_week × 100
- "this week" = Mon 00:00 to Sun 23:59 in user's timezone
- only counts tasks with due_date in that window
- target: 85%. Green ≥85%, Yellow 70-84%, Red <70%
```

### Habit Streak
```
streak = consecutive calendar days with at least 1 task completed
- broken if user completes 0 tasks on a calendar day (in their timezone)
- grace period: streak not broken until 23:59 on the day (not midnight)
- streak per goal category, aggregated to overall streak
```

### Momentum Score (0–100)
```
momentum = (streak_score × 0.3) + (completion_rate_score × 0.5) + (goal_progress_score × 0.2)
- streak_score: min(streak_days / 30, 1) × 100
- completion_rate_score: weekly_completion_rate (0-100)
- goal_progress_score: avg(okr.progress_pct) across active goals
- refreshed daily at midnight in user's timezone
```

### Cognitive Load Indicator
```
load = sum(estimated_minutes for today's incomplete tasks)
available = (peak_energy_end - peak_energy_start) × 60 minutes
warning shown if load > available × 1.2
```

---

## MVP API Routes (Weeks 1–6 only)

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/invite` | POST | Create invitation, send email |
| `/api/invite/[token]` | GET | Accept invitation, create circle_member |
| `/api/invite/[token]/revoke` | POST | Revoke pending invitation |

> AI and notification routes added in Fast-Follow 1.

## Fast-Follow 1 API Routes (Weeks 7–10)

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/ai/breakdown` | POST | Goal → OKRs + milestones + tasks |
| `/api/ai/chunk` | POST | Task → 5 sub-tasks |
| `/api/ai/reframe` | POST | Vague goal → SMART + OKR format |
| `/api/notifications/send` | POST | Trigger single email |
| `/api/cron/daily` | GET | Vercel cron: morning reminders (7am per user tz) |
| `/api/cron/weekly` | GET | Vercel cron: Sunday 6pm review prompt |
| `/api/cron/streak` | GET | Vercel cron: 8pm streak-at-risk check |

## Security Architecture

- All API keys (OpenAI, Resend) in environment variables only — never client-side
- Supabase RLS on every table — no server-side bypass
- Invitation tokens: `crypto.randomUUID()` + 7-day expiry, single-use
- Rate limiting on AI endpoints: 10 req/min per user
- Input sanitization on all user-generated text fields
- Cron endpoints protected by `CRON_SECRET` header

## Real-time Architecture (MVP scope)

Supabase Realtime for:
- `circle:{circle_id}` — partner check-in submissions and goal completions
- Subscribe on circle page mount, unsubscribe on unmount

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

## MVP Build Sprints (Weeks 1–6)

---

## Sprint 1 (Week 1–2): Foundation

### 1.1 Project Setup
- `npx create-next-app@latest peakpath --typescript --tailwind --app --src-dir`
- Install: `@supabase/supabase-js @supabase/ssr shadcn/ui lucide-react zod resend`
- Configure shadcn/ui with PeakPath color tokens (purple `#6C3CE1`, teal `#00C6AE`)
- `.env.local.example` with all required keys

### 1.2 Supabase — Migration 001
Apply revised schema (see Data Model above):
- Tables: `users`, `notification_preferences`, `circles`, `circle_members`, `invitations`, `goals`, `okrs`, `key_results`, `milestones`, `tasks`, `check_ins`, `weekly_reviews`, `goal_comments`, `checkin_comments`, `goal_reactions`, `checkin_reactions`
- All RLS policies (see RLS table above)
- `is_goal_visible_to()` helper function
- All indexes

### 1.3 Auth
- Email/password + magic link via Supabase Auth
- Middleware protecting all `/dashboard/*` routes
- Post-signup redirect to `/onboarding`

### 1.4 Simplified Onboarding (3 steps — fixes Codex finding 10)
1. Set your name + timezone
2. Write your 5-year vision statement
3. Create your first goal (category + title + why) → immediately redirected to goal detail to add OKR

> Partner invite and implementation intentions moved to post-onboarding nudge (in-app banner after first OKR created)

**Key files:**
```
src/app/(auth)/login/page.tsx
src/app/(auth)/signup/page.tsx
src/app/(onboarding)/layout.tsx
src/app/(onboarding)/profile/page.tsx
src/app/(onboarding)/vision/page.tsx
src/app/(onboarding)/first-goal/page.tsx
src/middleware.ts
src/lib/supabase/client.ts
src/lib/supabase/server.ts
supabase/migrations/001_initial_schema.sql
src/types/database.ts
```

---

## Sprint 2 (Week 2–3): Goal Hierarchy

### 2.1 App Shell
- 2-panel layout: Mission Tower (left, 240px) + main content
- No right panel in MVP — partner view is a dedicated page
- Responsive: Mission Tower collapses to top nav on mobile

### 2.2 Goal CRUD
- Goal list page grouped by category with color coding
- Goal creation form: title, category, why, target year, visibility toggle
- Goal detail page: shows OKRs, milestones, tasks, progress

### 2.3 OKR + Key Result CRUD
- Create OKR tied to a goal (objective + quarter + year)
- Add key results (description, metric type, target/current value)
- Progress % auto-calculated from key results

### 2.4 Milestone CRUD
- Create milestone tied to an OKR (title + due date)
- Monthly view of milestones on goal detail page

### 2.5 Task CRUD + Daily 1-3-5
- Create task tied to a milestone (title, size, estimated minutes, due date)
- Quick-add task (untracked, no milestone) from daily view
- Today's view: tasks grouped as 1 Big / 3 Medium / 5 Small
- Checkbox completion with micro-celebration (confetti burst)

**Key files:**
```
src/app/(dashboard)/layout.tsx
src/components/mission-tower.tsx
src/app/(dashboard)/goals/page.tsx
src/app/(dashboard)/goals/new/page.tsx
src/app/(dashboard)/goals/[id]/page.tsx
src/app/(dashboard)/goals/[id]/okrs/new/page.tsx
src/app/(dashboard)/goals/[id]/okrs/[okrId]/milestones/new/page.tsx
src/app/(dashboard)/today/page.tsx
src/components/task-card.tsx
src/components/task-list-135.tsx
```

---

## Sprint 3 (Week 3–4): Accountability Hub

### 3.1 Partner Invitation Flow
- Send invite by email → creates `invitations` record, sends Resend email with token link
- `/invite/[token]` page: shows inviter's public goals as preview, "Accept & Join" button
- On accept: creates `circle_members`, marks invitation `accepted`, redirects to circle page
- Revoke invite from settings
- Edge cases: expired token → show error; already accepted → redirect to circle

### 3.2 Circle / Partner Page
- See partner's public goals (respects visibility rules)
- Partner's recent task completions (public goals only)
- Partner's last check-in (wins + commitments)
- Comment on partner's public goals (goal_comments)
- React with 🔥 🏆 ⚡ on goals and check-ins

### 3.3 Weekly Check-In
- Form: top 3 wins, top 3 commitments, blockers (all text)
- Submitted check-in visible to partner on circle page
- UNIQUE constraint prevents duplicate submissions per week

### 3.4 Goal Visibility Toggle
- Per-goal public/private toggle on goal detail page
- Private goals show as "Private goal" placeholder to partner

**Key files:**
```
src/app/(dashboard)/circle/page.tsx
src/app/(dashboard)/circle/invite/page.tsx
src/app/invite/[token]/page.tsx
src/app/(dashboard)/checkins/new/page.tsx
src/app/(dashboard)/checkins/[id]/page.tsx
src/components/partner-goal-card.tsx
src/components/comment-form.tsx
src/components/reaction-bar.tsx
src/app/api/invite/route.ts
src/app/api/invite/[token]/route.ts
src/app/api/invite/[token]/revoke/route.ts
```

---

## Sprint 4 (Week 4–6): MVP Polish + Testing

### 4.1 Settings Page
- Profile: name, avatar, timezone, vision statement
- Notification preferences (opt-in fields — notifications not wired yet, fast-follow)
- Goal visibility defaults
- Leave circle / manage partner

### 4.2 Empty States
- Goals page (no goals yet) — encouraging CTA
- Today page (no tasks today) — "Add your first task for today"
- Circle page (no partner yet) — invite prompt
- Check-in page (already submitted this week) — show submitted check-in

### 4.3 Automated Testing (fixes Codex finding 11)
- Unit tests: visibility inheritance logic, `is_goal_visible_to` helper
- Integration tests: invite flow (create → accept → revoke), RLS on goals/tasks/check-ins
- E2E (Playwright): onboarding flow, goal → OKR → milestone → task chain, partner invite acceptance

### 4.4 Bug fixes + performance
- Optimistic UI on task completion checkbox
- Proper loading skeletons on all data-fetching pages
- Mobile layout pass (all 5 core flows usable on 375px viewport)

**Key files:**
```
src/app/(dashboard)/settings/page.tsx
tests/unit/visibility.test.ts
tests/integration/invite.test.ts
tests/integration/rls.test.ts
tests/e2e/onboarding.spec.ts
tests/e2e/goal-hierarchy.spec.ts
tests/e2e/partner-invite.spec.ts
```

---

## Fast-Follow 1 Build (Weeks 7–10): Engagement Engine

### FF1.1 AI Goal Breakdown Wizard
- Multi-step wizard: input goal → AI generates OKRs + milestones + starter tasks
- User reviews each layer, edits inline, then bulk-saves to DB
- Chunking assistant: one-click on any task → 5 sub-tasks
- Reframe tool: vague goal → SMART format suggestion

### FF1.2 War Room Dashboard
- Today's 1-3-5 (already in MVP — promote to main dashboard)
- Weekly completion rate gauge (formula from Metrics Spec)
- Habit streak tracker (formula from Metrics Spec)
- Quick win feed: recent completions from you and partner (public goals only)
- Cognitive load indicator

### FF1.3 Email Notifications
- Daily morning: today's tasks (7am user timezone via Vercel cron)
- Sunday 6pm: weekly review prompt
- Monday 8am: check-in reminder
- 8pm streak-at-risk: if no tasks completed today

### FF1.4 Weekly Review Screen
- Sunday guided flow: celebrate wins, blockers, next week focus
- Saves to `weekly_reviews` table
- Distinct from check-in (solo, not shared with partner)

**Key files:**
```
src/app/(dashboard)/goals/wizard/page.tsx
src/app/api/ai/breakdown/route.ts
src/app/api/ai/chunk/route.ts
src/app/api/ai/reframe/route.ts
src/lib/openai.ts
src/app/(dashboard)/dashboard/page.tsx (War Room)
src/components/momentum-score.tsx
src/components/completion-gauge.tsx
src/components/quick-win-feed.tsx
src/app/(dashboard)/review/weekly/page.tsx
src/app/api/cron/daily/route.ts
src/app/api/cron/weekly/route.ts
src/app/api/cron/streak/route.ts
src/lib/notifications.ts
```

---

## Fast-Follow 2 Build (Weeks 11–14): Performance Layer

- Momentum Score widget (composite formula — see Metrics Spec)
- Sprint burndown chart (Recharts)
- Pre-mortem AI tool
- Energy/recovery daily rating (1-5)
- Streak battles leaderboard between partners
- Monthly retrospective screen

---

## Fast-Follow 3 Build (Weeks 15+): Scale

- Google Calendar sync (focus blocks)
- In-app notifications (not just email)
- Advanced analytics
- Group circles (3-10 people)
- Search

---

## Verification & Testing (revised)

### MVP acceptance criteria
1. User can sign up, set vision, create Goal → OKR → Milestone → Task in one session
2. Task completion shows confetti animation
3. Partner invite email arrives, token link works, circle is created
4. Partner can see inviter's public goals, cannot see private goals
5. Weekly check-in submitted by both users visible on circle page
6. Comments and reactions work on public goals and check-ins
7. All 5 core flows work on 375px mobile viewport

### Automated test coverage (minimum for MVP ship)
- `is_goal_visible_to()` unit tests (own goal, partner public, partner private, non-circle user)
- Invite token lifecycle: create, accept, revoke, expire, duplicate email
- RLS: partner cannot SELECT private goal children (okrs, milestones, tasks)
- E2E: full onboarding → first goal hierarchy → partner invite → check-in loop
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

| Phase | Weeks | Focus | Key Deliverable |
|-------|-------|-------|----------------|
| **MVP Sprint 1** | 1–2 | Foundation: schema, auth, 3-step onboarding | User can sign up and set vision |
| **MVP Sprint 2** | 2–3 | Goal hierarchy: Goals → OKRs → Milestones → Tasks | Full 5-layer chain + daily 1-3-5 |
| **MVP Sprint 3** | 3–4 | Accountability Hub: invite, circle view, check-ins, reactions | 2-person circle works end-to-end |
| **MVP Sprint 4** | 4–6 | Polish, empty states, testing, mobile | Shippable MVP — all 5 core flows |
| **Fast-Follow 1** | 7–10 | AI breakdown, War Room widgets, email notifications, weekly review | Engagement engine live |
| **Fast-Follow 2** | 11–14 | Momentum score, burndown, pre-mortem, energy tracking, streak battles | Performance layer live |
| **Fast-Follow 3** | 15+ | Calendar sync, in-app notifications, group circles, search | Scale & polish |
