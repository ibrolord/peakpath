"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Target,
  Users,
  Settings,
  ChevronDown,
  ChevronRight,
  Mountain,
  Plus,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

interface Goal {
  id: string
  title: string
  category: "career" | "finance" | "fitness" | "personal"
  status: string
  target_year: number
}

interface MissionTowerProps {
  userName: string
  visionStatement: string
  goals: Goal[]
}

const CATEGORY_CONFIG = {
  career: { color: "#3B82F6", label: "Career" },
  finance: { color: "#10B981", label: "Finance" },
  fitness: { color: "#F97316", label: "Fitness" },
  personal: { color: "#8B5CF6", label: "Personal Dev" },
}

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "War Room" },
  { href: "/goals", icon: Target, label: "Goals" },
  { href: "/circle", icon: Users, label: "My Circle" },
  { href: "/settings", icon: Settings, label: "Settings" },
]

export function MissionTower({ userName, visionStatement, goals }: MissionTowerProps) {
  const pathname = usePathname()
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(["career", "finance", "fitness", "personal"])
  )

  function toggleCategory(cat: string) {
    setExpandedCategories((prev) => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  const goalsByCategory = goals.reduce<Record<string, Goal[]>>((acc, goal) => {
    if (!acc[goal.category]) acc[goal.category] = []
    acc[goal.category].push(goal)
    return acc
  }, {})

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col border-r border-border bg-card overflow-y-auto">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-border">
        <Link href="/dashboard" className="text-lg font-bold">
          Peak<span className="text-[#6C3CE1]">Path</span>
        </Link>
        <p className="text-xs text-muted-foreground mt-0.5">
          {userName}
        </p>
      </div>

      {/* Vision */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center gap-1.5 mb-1">
          <Mountain className="h-3.5 w-3.5 text-[#6C3CE1]" />
          <span className="text-xs font-semibold text-[#6C3CE1] uppercase tracking-wide">
            My Vision
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
          {visionStatement}
        </p>
      </div>

      {/* Goal tree by category */}
      <div className="flex-1 px-2 py-3 space-y-1">
        {(["career", "finance", "fitness", "personal"] as const).map((cat) => {
          const config = CATEGORY_CONFIG[cat]
          const catGoals = goalsByCategory[cat] || []
          const isExpanded = expandedCategories.has(cat)

          return (
            <div key={cat}>
              <button
                onClick={() => toggleCategory(cat)}
                className="flex items-center gap-1.5 w-full px-2 py-1.5 rounded-sm hover:bg-accent text-left"
              >
                {isExpanded ? (
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                )}
                <span
                  className="text-xs font-semibold"
                  style={{ color: config.color }}
                >
                  {config.label}
                </span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {catGoals.length}
                </span>
              </button>

              {isExpanded && (
                <div className="ml-4 space-y-0.5 mt-0.5">
                  {catGoals.map((goal) => (
                    <Link
                      key={goal.id}
                      href={`/goals/${goal.id}`}
                      className={cn(
                        "flex items-center gap-1.5 px-2 py-1.5 rounded-sm text-xs hover:bg-accent transition-colors",
                        pathname === `/goals/${goal.id}`
                          ? "bg-[#6C3CE1]/10 text-[#6C3CE1]"
                          : "text-foreground"
                      )}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: config.color }}
                      />
                      <span className="truncate">{goal.title}</span>
                    </Link>
                  ))}
                  <Link
                    href={`/goals/new?category=${cat}`}
                    className="flex items-center gap-1.5 px-2 py-1 rounded-sm text-xs text-muted-foreground hover:text-[#6C3CE1] hover:bg-accent transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add goal</span>
                  </Link>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <Separator />

      {/* Nav */}
      <nav className="px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-2 py-2 rounded-sm text-sm transition-colors",
                isActive
                  ? "bg-[#6C3CE1]/10 text-[#6C3CE1] font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
