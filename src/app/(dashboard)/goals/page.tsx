import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Plus, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const CATEGORY_CONFIG = {
  career: { color: "#3B82F6", label: "Career" },
  finance: { color: "#10B981", label: "Finance" },
  fitness: { color: "#F97316", label: "Fitness" },
  personal: { color: "#8B5CF6", label: "Personal Dev" },
} as const

const STATUS_VARIANT: Record<string, "default" | "secondary" | "outline"> = {
  active: "default",
  completed: "outline",
  paused: "secondary",
  archived: "secondary",
}

export default async function GoalsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: goals } = await supabase
    .from("goals")
    .select("id, title, category, status, target_year, why_statement, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })

  const allGoals = goals ?? []

  const byCategory = allGoals.reduce<
    Record<string, (typeof allGoals)[number][]>
  >((acc, g) => {
    if (!acc[g.category]) acc[g.category] = []
    acc[g.category].push(g)
    return acc
  }, {})

  return (
    <div className="p-6 max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Goals</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {allGoals.length} goal{allGoals.length !== 1 ? "s" : ""} across all
            categories
          </p>
        </div>
        <Button asChild className="bg-[#6C3CE1] hover:bg-[#6C3CE1]/90">
          <Link href="/goals/new">
            <Plus className="h-4 w-4 mr-1.5" />
            New Goal
          </Link>
        </Button>
      </div>

      {/* Empty state */}
      {allGoals.length === 0 && (
        <div className="text-center py-16 text-muted-foreground border border-dashed rounded-lg">
          <Target className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No goals yet</p>
          <p className="text-sm mt-1">
            Create your first goal to start your journey.
          </p>
          <Button
            asChild
            className="mt-4 bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
          >
            <Link href="/goals/new">Create a goal</Link>
          </Button>
        </div>
      )}

      {/* Category groups */}
      {(["career", "finance", "fitness", "personal"] as const).map((cat) => {
        const catGoals = byCategory[cat] || []
        if (catGoals.length === 0) return null
        const config = CATEGORY_CONFIG[cat]

        return (
          <div key={cat}>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="h-3 w-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: config.color }}
              />
              <h2
                className="text-sm font-semibold"
                style={{ color: config.color }}
              >
                {config.label}
              </h2>
              <span className="text-xs text-muted-foreground">
                {catGoals.length} goal{catGoals.length !== 1 ? "s" : ""}
              </span>
              <Link
                href={`/goals/new?category=${cat}`}
                className="ml-auto text-xs text-muted-foreground hover:text-[#6C3CE1] flex items-center gap-1 transition-colors"
              >
                <Plus className="h-3 w-3" />
                Add
              </Link>
            </div>

            <div className="space-y-2">
              {catGoals.map((goal) => (
                <Link key={goal.id} href={`/goals/${goal.id}`}>
                  <Card className="hover:border-[#6C3CE1]/40 transition-colors cursor-pointer">
                    <CardContent className="py-3 px-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{goal.title}</p>
                          {goal.why_statement && (
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                              {goal.why_statement}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-muted-foreground">
                            {goal.target_year}
                          </span>
                          <Badge
                            variant={STATUS_VARIANT[goal.status] ?? "secondary"}
                            className="text-xs capitalize"
                          >
                            {goal.status}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
