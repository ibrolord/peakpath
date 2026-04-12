"use client"

import { useState, useTransition } from "react"
import { Star, Circle, Minus } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  size: "big" | "medium" | "small"
  estimated_minutes: number | null
  completed_at: string | null
  goal_id: string
}

interface TaskList135Props {
  tasks: Task[]
  userId: string
}

const SIZE_CONFIG = {
  big: {
    icon: Star,
    label: "Big",
    color: "text-[#6C3CE1]",
    bgColor: "bg-[#6C3CE1]/10",
    limit: 1,
  },
  medium: {
    icon: Circle,
    label: "Medium",
    color: "text-[#00C6AE]",
    bgColor: "bg-[#00C6AE]/10",
    limit: 3,
  },
  small: {
    icon: Minus,
    label: "Small",
    color: "text-muted-foreground",
    bgColor: "bg-muted",
    limit: 5,
  },
}

export function TaskList135({ tasks, userId }: TaskList135Props) {
  const [completedIds, setCompletedIds] = useState<Set<string>>(
    new Set(tasks.filter((t) => t.completed_at).map((t) => t.id))
  )
  const [, startTransition] = useTransition()

  function toggleTask(taskId: string) {
    const isCompleted = completedIds.has(taskId)
    setCompletedIds((prev) => {
      const next = new Set(prev)
      if (isCompleted) next.delete(taskId)
      else next.add(taskId)
      return next
    })

    startTransition(async () => {
      const supabase = createClient()
      await supabase
        .from("tasks")
        .update({ completed_at: isCompleted ? null : new Date().toISOString() })
        .eq("id", taskId)
        .eq("user_id", userId)
    })
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">No tasks for today.</p>
        <p className="text-xs mt-1">Go to a goal and add tasks due today.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {(["big", "medium", "small"] as const).map((size) => {
        const config = SIZE_CONFIG[size]
        const Icon = config.icon
        const sizeTasks = tasks.filter((t) => t.size === size)

        if (sizeTasks.length === 0) return null

        return (
          <div key={size}>
            <div className="flex items-center gap-1.5 mb-2">
              <Icon className={cn("h-3.5 w-3.5", config.color)} />
              <span className={cn("text-xs font-semibold", config.color)}>
                {config.label} ({sizeTasks.length}/{config.limit})
              </span>
            </div>
            <div className="space-y-1.5">
              {sizeTasks.map((task) => {
                const isDone = completedIds.has(task.id)
                return (
                  <div
                    key={task.id}
                    className={cn(
                      "flex items-center gap-3 p-2.5 rounded-sm border transition-all cursor-pointer select-none",
                      isDone
                        ? "bg-muted border-transparent opacity-60"
                        : "border-border hover:border-[#6C3CE1]/30 hover:bg-accent"
                    )}
                    onClick={() => toggleTask(task.id)}
                  >
                    {/* Checkbox */}
                    <div
                      className={cn(
                        "h-4 w-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                        isDone
                          ? "bg-[#6C3CE1] border-[#6C3CE1]"
                          : "border-muted-foreground"
                      )}
                    >
                      {isDone && (
                        <svg className="h-2.5 w-2.5 text-white" fill="currentColor" viewBox="0 0 12 12">
                          <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>

                    {/* Title */}
                    <span
                      className={cn(
                        "text-sm flex-1",
                        isDone && "line-through text-muted-foreground"
                      )}
                    >
                      {task.title}
                    </span>

                    {/* Time estimate */}
                    {task.estimated_minutes && (
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {task.estimated_minutes}m
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
