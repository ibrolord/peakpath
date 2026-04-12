import { createClient } from "@/lib/supabase/server"
import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { GoalOkrSection } from "@/components/goal-okr-section"
import { GoalTaskSection } from "@/components/goal-task-section"
import {
  createOkr,
  createKeyResult,
  updateKeyResultValue,
  createMilestone,
  toggleMilestone,
  createTask,
  deleteTask,
} from "./actions"

const CATEGORY_CONFIG = {
  career: { label: "Career" },
  finance: { label: "Finance" },
  fitness: { label: "Fitness" },
  personal: { label: "Personal Dev" },
} as const

type CategoryKey = keyof typeof CATEGORY_CONFIG

export default async function GoalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Fetch goal
  const { data: goal } = await supabase
    .from("goals")
    .select("id, title, category, status, target_year, why_statement, created_at")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (!goal) notFound()

  // Fetch OKRs for this goal
  const { data: okrs } = await supabase
    .from("okrs")
    .select("id, objective, quarter, year, progress_pct")
    .eq("goal_id", id)
    .order("year", { ascending: true })

  const okrList = okrs ?? []
  const okrIds = okrList.map((o) => o.id)

  // Fetch key results + milestones in parallel
  const [krResult, milestoneResult, taskResult] = await Promise.all([
    okrIds.length > 0
      ? supabase
          .from("key_results")
          .select("id, okr_id, description, metric_type, target_value, current_value")
          .in("okr_id", okrIds)
      : Promise.resolve({ data: [] }),
    okrIds.length > 0
      ? supabase
          .from("milestones")
          .select("id, okr_id, title, due_date, completed_at, notes")
          .in("okr_id", okrIds)
          .order("due_date", { ascending: true })
      : Promise.resolve({ data: [] }),
    supabase
      .from("tasks")
      .select(
        "id, title, size, estimated_minutes, due_date, completed_at, milestone_id, implementation_intention"
      )
      .eq("goal_id", id)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ])

  const keyResults = krResult.data ?? []
  const milestones = milestoneResult.data ?? []
  const tasks = taskResult.data ?? []

  // Assemble OKRs with their children
  const quarterOrder: Record<string, number> = { Q1: 1, Q2: 2, Q3: 3, Q4: 4 }
  const assembledOkrs = okrList
    .map((okr) => ({
      ...okr,
      key_results: keyResults.filter((kr) => kr.okr_id === okr.id),
      milestones: milestones.filter((m) => m.okr_id === okr.id),
    }))
    .sort((a, b) => {
      if (a.year !== b.year) return a.year - b.year
      return (quarterOrder[a.quarter] ?? 0) - (quarterOrder[b.quarter] ?? 0)
    })

  const completedTaskCount = tasks.filter((t) => t.completed_at).length
  const taskCompletionPct =
    tasks.length > 0
      ? Math.round((completedTaskCount / tasks.length) * 100)
      : 0

  const catConfig = CATEGORY_CONFIG[goal.category as CategoryKey]

  return (
    <div className="p-6 max-w-4xl space-y-6">
      {/* Back */}
      <Link
        href="/goals"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All Goals
      </Link>

      {/* Goal header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold leading-tight">{goal.title}</h1>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Badge
              variant={goal.category as "career" | "finance" | "fitness" | "personal"}
              className="text-xs"
            >
              {catConfig?.label ?? goal.category}
            </Badge>
            <span className="text-sm text-muted-foreground">{goal.target_year}</span>
          </div>
        </div>

        {goal.why_statement && (
          <div className="flex items-start gap-2 p-3 rounded-md bg-[#6C3CE1]/5 border border-[#6C3CE1]/15">
            <span className="text-[#6C3CE1] text-sm font-semibold mt-0.5 flex-shrink-0">
              Why:
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {goal.why_statement}
            </p>
          </div>
        )}

        {/* Quick stats */}
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <span>
            <span className="font-medium text-foreground">{okrList.length}</span>{" "}
            OKR{okrList.length !== 1 ? "s" : ""}
          </span>
          <span>
            <span className="font-medium text-foreground">{tasks.length}</span>{" "}
            task{tasks.length !== 1 ? "s" : ""}
          </span>
          {tasks.length > 0 && (
            <span>
              <span className="font-medium text-foreground">{taskCompletionPct}%</span>{" "}
              done
            </span>
          )}
          <Badge
            variant={
              goal.status === "active"
                ? "default"
                : goal.status === "completed"
                ? "outline"
                : "secondary"
            }
            className="capitalize text-xs ml-auto"
          >
            {goal.status}
          </Badge>
        </div>
      </div>

      <Separator />

      {/* OKRs */}
      <GoalOkrSection
        goalId={id}
        okrs={assembledOkrs}
        onCreateOkr={createOkr}
        onCreateKeyResult={createKeyResult}
        onUpdateKeyResultValue={updateKeyResultValue}
        onCreateMilestone={createMilestone}
        onToggleMilestone={toggleMilestone}
      />

      <Separator />

      {/* Tasks */}
      <GoalTaskSection
        goalId={id}
        tasks={tasks}
        userId={user.id}
        onCreateTask={createTask}
        onDeleteTask={deleteTask}
      />
    </div>
  )
}
