-- PeakPath Initial Schema
-- Run this in Supabase SQL Editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- TABLES
-- ============================================================

-- Users (extends auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id           uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name         text NOT NULL,
  email        text UNIQUE NOT NULL,
  avatar_url   text,
  vision_statement text,
  peak_energy_hours jsonb DEFAULT '{"start": 9, "end": 12}'::jsonb,
  timezone     text DEFAULT 'UTC',
  created_at   timestamptz DEFAULT now()
);

-- Circles (2-person accountability groups)
CREATE TABLE IF NOT EXISTS public.circles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  created_by  uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at  timestamptz DEFAULT now()
);

-- Circle members
CREATE TABLE IF NOT EXISTS public.circle_members (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id   uuid NOT NULL REFERENCES public.circles(id) ON DELETE CASCADE,
  user_id     uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role        text NOT NULL CHECK (role IN ('owner', 'partner')),
  joined_at   timestamptz DEFAULT now(),
  UNIQUE (circle_id, user_id)
);

-- Goals (top of the 5-layer hierarchy)
CREATE TABLE IF NOT EXISTS public.goals (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title           text NOT NULL,
  category        text NOT NULL CHECK (category IN ('career', 'finance', 'fitness', 'personal')),
  why_statement   text,
  target_year     int NOT NULL,
  status          text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused', 'archived')),
  visibility      text NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  created_at      timestamptz DEFAULT now()
);

-- OKRs (quarterly objectives)
CREATE TABLE IF NOT EXISTS public.okrs (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id        uuid NOT NULL REFERENCES public.goals(id) ON DELETE CASCADE,
  user_id        uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  objective      text NOT NULL,
  quarter        text NOT NULL CHECK (quarter IN ('Q1', 'Q2', 'Q3', 'Q4')),
  year           int NOT NULL,
  progress_pct   int NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  created_at     timestamptz DEFAULT now()
);

-- Key results (belong to OKRs)
CREATE TABLE IF NOT EXISTS public.key_results (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  okr_id         uuid NOT NULL REFERENCES public.okrs(id) ON DELETE CASCADE,
  description    text NOT NULL,
  metric_type    text NOT NULL CHECK (metric_type IN ('number', 'percent', 'boolean')),
  target_value   numeric NOT NULL,
  current_value  numeric NOT NULL DEFAULT 0,
  created_at     timestamptz DEFAULT now()
);

-- Milestones (monthly checkpoints, belong to OKRs)
CREATE TABLE IF NOT EXISTS public.milestones (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  okr_id       uuid NOT NULL REFERENCES public.okrs(id) ON DELETE CASCADE,
  title        text NOT NULL,
  due_date     date NOT NULL,
  completed_at timestamptz,
  notes        text,
  created_at   timestamptz DEFAULT now()
);

-- Tasks (daily work, belong to milestones)
CREATE TABLE IF NOT EXISTS public.tasks (
  id                       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                  uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  milestone_id             uuid REFERENCES public.milestones(id) ON DELETE SET NULL,
  goal_id                  uuid NOT NULL REFERENCES public.goals(id) ON DELETE CASCADE,
  title                    text NOT NULL,
  size                     text NOT NULL CHECK (size IN ('big', 'medium', 'small')),
  estimated_minutes        int,
  due_date                 date,
  completed_at             timestamptz,
  implementation_intention text,
  created_at               timestamptz DEFAULT now()
);

-- Sprints (12-week sprints)
CREATE TABLE IF NOT EXISTS public.sprints (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  start_date             date NOT NULL,
  end_date               date NOT NULL,
  target_completion_rate int NOT NULL DEFAULT 85,
  actual_completion_rate int,
  CONSTRAINT valid_dates CHECK (end_date > start_date)
);

-- Check-ins (Monday partner-facing ritual)
CREATE TABLE IF NOT EXISTS public.check_ins (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id      uuid NOT NULL REFERENCES public.circles(id) ON DELETE CASCADE,
  user_id        uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  week_number    int NOT NULL,
  year           int NOT NULL,
  wins           text,
  commitments    text,
  blockers       text,
  energy_rating  int CHECK (energy_rating BETWEEN 1 AND 5),
  created_at     timestamptz DEFAULT now(),
  UNIQUE (circle_id, user_id, week_number, year)
);

-- Weekly reviews (Sunday solo ritual)
CREATE TABLE IF NOT EXISTS public.weekly_reviews (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  week_number     int NOT NULL,
  year            int NOT NULL,
  celebration     text,
  blockers        text,
  next_week_focus text,
  energy_rating   int CHECK (energy_rating BETWEEN 1 AND 5),
  created_at      timestamptz DEFAULT now(),
  UNIQUE (user_id, week_number, year)
);

-- Goal comments (per-entity split to avoid polymorphic FK issues)
CREATE TABLE IF NOT EXISTS public.goal_comments (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id    uuid NOT NULL REFERENCES public.goals(id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  body       text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Check-in comments
CREATE TABLE IF NOT EXISTS public.checkin_comments (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  checkin_id   uuid NOT NULL REFERENCES public.check_ins(id) ON DELETE CASCADE,
  user_id      uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  body         text NOT NULL,
  created_at   timestamptz DEFAULT now()
);

-- Goal reactions (fire, trophy, lightning)
CREATE TABLE IF NOT EXISTS public.goal_reactions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id    uuid NOT NULL REFERENCES public.goals(id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  emoji      text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE (goal_id, user_id, emoji)
);

-- Check-in reactions
CREATE TABLE IF NOT EXISTS public.checkin_reactions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  checkin_id   uuid NOT NULL REFERENCES public.check_ins(id) ON DELETE CASCADE,
  user_id      uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  emoji        text NOT NULL,
  created_at   timestamptz DEFAULT now(),
  UNIQUE (checkin_id, user_id, emoji)
);

-- Invitations (partner invite lifecycle)
CREATE TABLE IF NOT EXISTS public.invitations (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id    uuid NOT NULL REFERENCES public.circles(id) ON DELETE CASCADE,
  inviter_id   uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  invitee_email text NOT NULL,
  token        text UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(32), 'hex'),
  expires_at   timestamptz NOT NULL DEFAULT (now() + interval '7 days'),
  status       text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'expired')),
  resend_count int NOT NULL DEFAULT 0,
  created_at   timestamptz DEFAULT now()
);

-- Notification preferences
CREATE TABLE IF NOT EXISTS public.notification_preferences (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               uuid UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  daily_reminder_time   time DEFAULT '07:00',
  weekly_review_time    time DEFAULT '18:00',
  streak_alert_time     time DEFAULT '20:00',
  email_enabled         boolean DEFAULT true,
  push_enabled          boolean DEFAULT true,
  quiet_hours_start     time DEFAULT '22:00',
  quiet_hours_end       time DEFAULT '07:00',
  timezone              text DEFAULT 'UTC',
  created_at            timestamptz DEFAULT now()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_goals_user_id ON public.goals(user_id);
CREATE INDEX IF NOT EXISTS idx_goals_category ON public.goals(user_id, category);
CREATE INDEX IF NOT EXISTS idx_goals_status ON public.goals(user_id, status);
CREATE INDEX IF NOT EXISTS idx_okrs_goal ON public.okrs(goal_id);
CREATE INDEX IF NOT EXISTS idx_okrs_user_quarter ON public.okrs(user_id, year, quarter);
CREATE INDEX IF NOT EXISTS idx_key_results_okr ON public.key_results(okr_id);
CREATE INDEX IF NOT EXISTS idx_milestones_okr ON public.milestones(okr_id);
CREATE INDEX IF NOT EXISTS idx_milestones_due ON public.milestones(due_date) WHERE completed_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_tasks_user_due ON public.tasks(user_id, due_date) WHERE completed_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_tasks_size ON public.tasks(user_id, size, due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_milestone ON public.tasks(milestone_id);
CREATE INDEX IF NOT EXISTS idx_checkins_circle ON public.check_ins(circle_id, year, week_number);
CREATE INDEX IF NOT EXISTS idx_circle_members_user ON public.circle_members(user_id);
CREATE INDEX IF NOT EXISTS idx_goal_comments_goal ON public.goal_comments(goal_id);
CREATE INDEX IF NOT EXISTS idx_checkin_comments_checkin ON public.checkin_comments(checkin_id);
CREATE INDEX IF NOT EXISTS idx_invitations_token ON public.invitations(token);
CREATE INDEX IF NOT EXISTS idx_invitations_email ON public.invitations(invitee_email);

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================

-- Check if a viewer can see a goal (own goal OR partner's public goal in shared circle)
CREATE OR REPLACE FUNCTION public.is_goal_visible_to(p_goal_id uuid, p_viewer_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    -- Own goal
    SELECT 1 FROM public.goals
    WHERE id = p_goal_id AND user_id = p_viewer_id
  )
  OR EXISTS (
    -- Partner's public goal in shared circle
    SELECT 1 FROM public.goals g
    JOIN public.circle_members cm_owner ON cm_owner.user_id = g.user_id
    JOIN public.circle_members cm_viewer ON cm_viewer.circle_id = cm_owner.circle_id
      AND cm_viewer.user_id = p_viewer_id
    WHERE g.id = p_goal_id
      AND g.visibility = 'public'
      AND g.user_id <> p_viewer_id
  );
$$;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.circles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.circle_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.okrs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.key_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sprints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goal_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checkin_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goal_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checkin_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;

-- users
CREATE POLICY "users_own" ON public.users
  FOR ALL USING (id = auth.uid());

CREATE POLICY "users_circle_partner_read" ON public.users
  FOR SELECT USING (
    id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.circle_members cm1
      JOIN public.circle_members cm2 ON cm2.circle_id = cm1.circle_id
      WHERE cm1.user_id = auth.uid() AND cm2.user_id = users.id
    )
  );

-- circles
CREATE POLICY "circles_member_read" ON public.circles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.circle_members
      WHERE circle_id = circles.id AND user_id = auth.uid()
    )
  );

CREATE POLICY "circles_owner_manage" ON public.circles
  FOR ALL USING (created_by = auth.uid());

-- circle_members
CREATE POLICY "circle_members_read" ON public.circle_members
  FOR SELECT USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.circle_members cm
      WHERE cm.circle_id = circle_members.circle_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "circle_members_manage_own" ON public.circle_members
  FOR ALL USING (user_id = auth.uid());

-- goals
CREATE POLICY "goals_own" ON public.goals
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "goals_partner_read" ON public.goals
  FOR SELECT USING (
    visibility = 'public'
    AND EXISTS (
      SELECT 1 FROM public.circle_members cm_owner
      JOIN public.circle_members cm_viewer ON cm_viewer.circle_id = cm_owner.circle_id
      WHERE cm_owner.user_id = goals.user_id AND cm_viewer.user_id = auth.uid()
    )
  );

-- okrs
CREATE POLICY "okrs_via_goal" ON public.okrs
  FOR ALL USING (
    public.is_goal_visible_to(goal_id, auth.uid())
  );

-- key_results
CREATE POLICY "key_results_via_okr" ON public.key_results
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.okrs o
      WHERE o.id = key_results.okr_id
        AND public.is_goal_visible_to(o.goal_id, auth.uid())
    )
  );

-- milestones
CREATE POLICY "milestones_via_okr" ON public.milestones
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.okrs o
      WHERE o.id = milestones.okr_id
        AND public.is_goal_visible_to(o.goal_id, auth.uid())
    )
  );

-- tasks
CREATE POLICY "tasks_own" ON public.tasks
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "tasks_partner_read" ON public.tasks
  FOR SELECT USING (
    public.is_goal_visible_to(goal_id, auth.uid())
  );

-- sprints
CREATE POLICY "sprints_own" ON public.sprints
  FOR ALL USING (user_id = auth.uid());

-- check_ins
CREATE POLICY "checkins_circle_members" ON public.check_ins
  FOR ALL USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.circle_members
      WHERE circle_id = check_ins.circle_id AND user_id = auth.uid()
    )
  );

-- weekly_reviews
CREATE POLICY "weekly_reviews_own" ON public.weekly_reviews
  FOR ALL USING (user_id = auth.uid());

-- goal_comments
CREATE POLICY "goal_comments_visible_goals" ON public.goal_comments
  FOR ALL USING (
    public.is_goal_visible_to(goal_id, auth.uid())
  );

-- checkin_comments
CREATE POLICY "checkin_comments_circle" ON public.checkin_comments
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.check_ins ci
      JOIN public.circle_members cm ON cm.circle_id = ci.circle_id
      WHERE ci.id = checkin_comments.checkin_id AND cm.user_id = auth.uid()
    )
  );

-- goal_reactions
CREATE POLICY "goal_reactions_visible_goals" ON public.goal_reactions
  FOR ALL USING (
    public.is_goal_visible_to(goal_id, auth.uid())
  );

-- checkin_reactions
CREATE POLICY "checkin_reactions_circle" ON public.checkin_reactions
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.check_ins ci
      JOIN public.circle_members cm ON cm.circle_id = ci.circle_id
      WHERE ci.id = checkin_reactions.checkin_id AND cm.user_id = auth.uid()
    )
  );

-- invitations
CREATE POLICY "invitations_inviter" ON public.invitations
  FOR ALL USING (inviter_id = auth.uid());

CREATE POLICY "invitations_by_token" ON public.invitations
  FOR SELECT USING (true); -- anyone with the token can read (for accept flow)

-- notification_preferences
CREATE POLICY "notification_preferences_own" ON public.notification_preferences
  FOR ALL USING (user_id = auth.uid());

-- ============================================================
-- TRIGGERS: auto-create user profile on signup
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.users (id, name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
