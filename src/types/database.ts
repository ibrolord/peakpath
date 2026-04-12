export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type GoalCategory = 'career' | 'finance' | 'fitness' | 'personal'
export type GoalStatus = 'active' | 'completed' | 'paused' | 'archived'
export type GoalVisibility = 'public' | 'private'
export type TaskSize = 'big' | 'medium' | 'small'
export type OKRQuarter = 'Q1' | 'Q2' | 'Q3' | 'Q4'
export type MetricType = 'number' | 'percent' | 'boolean'
export type CircleRole = 'owner' | 'partner'
export type InvitationStatus = 'pending' | 'accepted' | 'declined' | 'expired'

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string
          email: string
          avatar_url: string | null
          vision_statement: string | null
          peak_energy_hours: { start: number; end: number }
          timezone: string
          created_at: string
        }
        Insert: {
          id: string
          name: string
          email: string
          avatar_url?: string | null
          vision_statement?: string | null
          peak_energy_hours?: { start: number; end: number }
          timezone?: string
          created_at?: string
        }
        Update: {
          name?: string
          avatar_url?: string | null
          vision_statement?: string | null
          peak_energy_hours?: { start: number; end: number }
          timezone?: string
        }
        Relationships: []
      }
      circles: {
        Row: {
          id: string
          name: string
          created_by: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_by: string
          created_at?: string
        }
        Update: {
          name?: string
        }
        Relationships: []
      }
      circle_members: {
        Row: {
          id: string
          circle_id: string
          user_id: string
          role: CircleRole
          joined_at: string
        }
        Insert: {
          id?: string
          circle_id: string
          user_id: string
          role: CircleRole
          joined_at?: string
        }
        Update: {
          role?: CircleRole
        }
        Relationships: []
      }
      goals: {
        Row: {
          id: string
          user_id: string
          title: string
          category: GoalCategory
          why_statement: string | null
          target_year: number
          status: GoalStatus
          visibility: GoalVisibility
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          category: GoalCategory
          why_statement?: string | null
          target_year: number
          status?: GoalStatus
          visibility?: GoalVisibility
          created_at?: string
        }
        Update: {
          title?: string
          category?: GoalCategory
          why_statement?: string | null
          target_year?: number
          status?: GoalStatus
          visibility?: GoalVisibility
        }
        Relationships: []
      }
      okrs: {
        Row: {
          id: string
          goal_id: string
          user_id: string
          objective: string
          quarter: OKRQuarter
          year: number
          progress_pct: number
          created_at: string
        }
        Insert: {
          id?: string
          goal_id: string
          user_id: string
          objective: string
          quarter: OKRQuarter
          year: number
          progress_pct?: number
          created_at?: string
        }
        Update: {
          objective?: string
          quarter?: OKRQuarter
          year?: number
          progress_pct?: number
        }
        Relationships: []
      }
      key_results: {
        Row: {
          id: string
          okr_id: string
          description: string
          metric_type: MetricType
          target_value: number
          current_value: number
          created_at: string
        }
        Insert: {
          id?: string
          okr_id: string
          description: string
          metric_type: MetricType
          target_value: number
          current_value?: number
          created_at?: string
        }
        Update: {
          description?: string
          metric_type?: MetricType
          target_value?: number
          current_value?: number
        }
        Relationships: []
      }
      milestones: {
        Row: {
          id: string
          okr_id: string
          title: string
          due_date: string
          completed_at: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          okr_id: string
          title: string
          due_date: string
          completed_at?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          title?: string
          due_date?: string
          completed_at?: string | null
          notes?: string | null
        }
        Relationships: []
      }
      tasks: {
        Row: {
          id: string
          user_id: string
          milestone_id: string | null
          goal_id: string
          title: string
          size: TaskSize
          estimated_minutes: number | null
          due_date: string | null
          completed_at: string | null
          implementation_intention: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          milestone_id?: string | null
          goal_id: string
          title: string
          size: TaskSize
          estimated_minutes?: number | null
          due_date?: string | null
          completed_at?: string | null
          implementation_intention?: string | null
          created_at?: string
        }
        Update: {
          title?: string
          size?: TaskSize
          estimated_minutes?: number | null
          due_date?: string | null
          completed_at?: string | null
          implementation_intention?: string | null
          milestone_id?: string | null
        }
        Relationships: []
      }
      sprints: {
        Row: {
          id: string
          user_id: string
          start_date: string
          end_date: string
          target_completion_rate: number
          actual_completion_rate: number | null
        }
        Insert: {
          id?: string
          user_id: string
          start_date: string
          end_date: string
          target_completion_rate?: number
          actual_completion_rate?: number | null
        }
        Update: {
          actual_completion_rate?: number | null
        }
        Relationships: []
      }
      check_ins: {
        Row: {
          id: string
          circle_id: string
          user_id: string
          week_number: number
          year: number
          wins: string | null
          commitments: string | null
          blockers: string | null
          energy_rating: number | null
          created_at: string
        }
        Insert: {
          id?: string
          circle_id: string
          user_id: string
          week_number: number
          year: number
          wins?: string | null
          commitments?: string | null
          blockers?: string | null
          energy_rating?: number | null
          created_at?: string
        }
        Update: {
          wins?: string | null
          commitments?: string | null
          blockers?: string | null
          energy_rating?: number | null
        }
        Relationships: []
      }
      weekly_reviews: {
        Row: {
          id: string
          user_id: string
          week_number: number
          year: number
          celebration: string | null
          blockers: string | null
          next_week_focus: string | null
          energy_rating: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          week_number: number
          year: number
          celebration?: string | null
          blockers?: string | null
          next_week_focus?: string | null
          energy_rating?: number | null
          created_at?: string
        }
        Update: {
          celebration?: string | null
          blockers?: string | null
          next_week_focus?: string | null
          energy_rating?: number | null
        }
        Relationships: []
      }
      goal_comments: {
        Row: {
          id: string
          goal_id: string
          user_id: string
          body: string
          created_at: string
        }
        Insert: {
          id?: string
          goal_id: string
          user_id: string
          body: string
          created_at?: string
        }
        Update: {
          body?: string
        }
        Relationships: []
      }
      checkin_comments: {
        Row: {
          id: string
          checkin_id: string
          user_id: string
          body: string
          created_at: string
        }
        Insert: {
          id?: string
          checkin_id: string
          user_id: string
          body: string
          created_at?: string
        }
        Update: {
          body?: string
        }
        Relationships: []
      }
      goal_reactions: {
        Row: {
          id: string
          goal_id: string
          user_id: string
          emoji: string
          created_at: string
        }
        Insert: {
          id?: string
          goal_id: string
          user_id: string
          emoji: string
          created_at?: string
        }
        Update: never
        Relationships: []
      }
      checkin_reactions: {
        Row: {
          id: string
          checkin_id: string
          user_id: string
          emoji: string
          created_at: string
        }
        Insert: {
          id?: string
          checkin_id: string
          user_id: string
          emoji: string
          created_at?: string
        }
        Update: never
        Relationships: []
      }
      invitations: {
        Row: {
          id: string
          circle_id: string
          inviter_id: string
          invitee_email: string
          token: string
          expires_at: string
          status: InvitationStatus
          resend_count: number
          created_at: string
        }
        Insert: {
          id?: string
          circle_id: string
          inviter_id: string
          invitee_email: string
          token?: string
          expires_at?: string
          status?: InvitationStatus
          resend_count?: number
          created_at?: string
        }
        Update: {
          status?: InvitationStatus
          resend_count?: number
          expires_at?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          id: string
          user_id: string
          daily_reminder_time: string
          weekly_review_time: string
          streak_alert_time: string
          email_enabled: boolean
          push_enabled: boolean
          quiet_hours_start: string
          quiet_hours_end: string
          timezone: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          daily_reminder_time?: string
          weekly_review_time?: string
          streak_alert_time?: string
          email_enabled?: boolean
          push_enabled?: boolean
          quiet_hours_start?: string
          quiet_hours_end?: string
          timezone?: string
          created_at?: string
        }
        Update: {
          daily_reminder_time?: string
          weekly_review_time?: string
          streak_alert_time?: string
          email_enabled?: boolean
          push_enabled?: boolean
          quiet_hours_start?: string
          quiet_hours_end?: string
          timezone?: string
        }
        Relationships: []
      }
    }
    Views: Record<never, never>
    Functions: {
      is_goal_visible_to: {
        Args: { p_goal_id: string; p_viewer_id: string }
        Returns: boolean
      }
    }
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}
