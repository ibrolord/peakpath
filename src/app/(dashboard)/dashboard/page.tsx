import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CheckSquare, Flame, TrendingUp, Target } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TaskList135 } from "@/components/task-list-135"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/login")

  const today = new Date().toISOString().split("T")[0]

  // Fetch today's tasks
  const { data: tasks } = await supabase
    .from("tasks")
    .select("id, title, size, estimated_minutes, completed_at, goal_id")
    .eq("user_id", user.id)
    .eq("due_date", today)
    .order("created_at", { ascending: true })

  // Fetch active goals count
  const { count: activeGoalsCount } = await supabase
    .from("goals")
    .select("id", { count: "exact" })
    .eq("user_id", user.id)
    .eq("status", "active")

  // Fetch user profile
  const { data: profile } = await supabase
    .from("users")
    .select("name")
    .eq("id", user.id)
    .single()

  const allTasks = tasks ?? []
  const completedToday = allTasks.filter((t) => t.completed_at !== null)
  const completionPct = allTasks.length > 0
    ? Math.round((completedToday.length / allTasks.length) * 100)
    : 0

  const greeting = getGreeting()

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">
          {greeting}, {profile?.name?.split(" ")[0] ?? "there"}.
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-[#6C3CE1]" />
              <span className="text-xs text-muted-foreground">Today</span>
            </div>
            <p className="text-2xl font-bold mt-1">
              {completedToday.length}
              <span className="text-sm font-normal text-muted-foreground">
                /{allTasks.length}
              </span>
            </p>
            <p className="text-xs text-muted-foreground">tasks done</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#00C6AE]" />
              <span className="text-xs text-muted-foreground">Completion</span>
            </div>
            <p className="text-2xl font-bold mt-1">{completionPct}%</p>
            <Progress value={completionPct} className="h-1 mt-1" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#6C3CE1]" />
              <span className="text-xs text-muted-foreground">Active Goals</span>
            </div>
            <p className="text-2xl font-bold mt-1">{activeGoalsCount ?? 0}</p>
            <p className="text-xs text-muted-foreground">goals in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#F97316]" />
              <span className="text-xs text-muted-foreground">Streak</span>
            </div>
            <p className="text-2xl font-bold mt-1">–</p>
            <p className="text-xs text-muted-foreground">days</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's 1-3-5 task list */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Today&apos;s 1-3-5</CardTitle>
            <Badge variant="outline" className="text-xs">
              {completedToday.length}/{allTasks.length} done
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            1 big task · 3 medium · 5 small
          </p>
        </CardHeader>
        <CardContent>
          <TaskList135 tasks={allTasks} userId={user.id} />
        </CardContent>
      </Card>
    </div>
  )
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}
