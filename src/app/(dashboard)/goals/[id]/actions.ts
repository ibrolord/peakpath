"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import type { OKRQuarter, MetricType, TaskSize } from "@/types/database"

// ─── OKR ─────────────────────────────────────────────────────────────────────

export async function createOkr(data: {
  goalId: string
  objective: string
  quarter: OKRQuarter
  year: number
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("okrs").insert({
    goal_id: data.goalId,
    user_id: user.id,
    objective: data.objective.trim(),
    quarter: data.quarter,
    year: data.year,
    progress_pct: 0,
  })
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
}

// ─── Key Result ───────────────────────────────────────────────────────────────

export async function createKeyResult(data: {
  okrId: string
  goalId: string
  description: string
  metricType: MetricType
  targetValue: number
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("key_results").insert({
    okr_id: data.okrId,
    description: data.description.trim(),
    metric_type: data.metricType,
    target_value: data.targetValue,
    current_value: 0,
  })
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
}

export async function updateKeyResultValue(data: {
  id: string
  goalId: string
  currentValue: number
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase
    .from("key_results")
    .update({ current_value: data.currentValue })
    .eq("id", data.id)
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
}

// ─── Milestone ────────────────────────────────────────────────────────────────

export async function createMilestone(data: {
  okrId: string
  goalId: string
  title: string
  dueDate: string
  notes?: string
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("milestones").insert({
    okr_id: data.okrId,
    title: data.title.trim(),
    due_date: data.dueDate,
    notes: data.notes?.trim() || null,
  })
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
}

export async function toggleMilestone(data: {
  id: string
  goalId: string
  completed: boolean
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase
    .from("milestones")
    .update({ completed_at: data.completed ? null : new Date().toISOString() })
    .eq("id", data.id)
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
}

// ─── Task ─────────────────────────────────────────────────────────────────────

export async function createTask(data: {
  goalId: string
  title: string
  size: TaskSize
  dueDate: string | null
  estimatedMinutes: number | null
  milestoneId?: string | null
  implementationIntention?: string | null
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("tasks").insert({
    user_id: user.id,
    goal_id: data.goalId,
    title: data.title.trim(),
    size: data.size,
    due_date: data.dueDate || null,
    estimated_minutes: data.estimatedMinutes || null,
    milestone_id: data.milestoneId || null,
    implementation_intention: data.implementationIntention?.trim() || null,
  })
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
  revalidatePath("/dashboard")
}

export async function deleteTask(data: { id: string; goalId: string }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", data.id)
    .eq("user_id", user.id)
  if (error) throw error
  revalidatePath(`/goals/${data.goalId}`)
  revalidatePath("/dashboard")
}

// ─── Goal status ──────────────────────────────────────────────────────────────

export async function updateGoalStatus(data: {
  id: string
  status: "active" | "completed" | "paused" | "archived"
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase
    .from("goals")
    .update({ status: data.status })
    .eq("id", data.id)
    .eq("user_id", user.id)
  if (error) throw error
  revalidatePath(`/goals/${data.id}`)
  revalidatePath("/goals")
  revalidatePath("/dashboard")
}
