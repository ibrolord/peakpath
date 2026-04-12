"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Star, Circle, Minus, Plus, Trash2, Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { TaskSize } from "@/types/database"

// ─── Types ────────────────────────────────────────────────────────────────────

interface Task {
  id: string
  title: string
  size: TaskSize
  estimated_minutes: number | null
  due_date: string | null
  completed_at: string | null
  milestone_id: string | null
  implementation_intention: string | null
}

interface GoalTaskSectionProps {
  goalId: string
  tasks: Task[]
  userId: string
  onCreateTask: (data: {
    goalId: string
    title: string
    size: TaskSize
    dueDate: string | null
    estimatedMinutes: number | null
    milestoneId?: string | null
    implementationIntention?: string | null
  }) => Promise<void>
  onDeleteTask: (data: { id: string; goalId: string }) => Promise<void>
}

const SIZE_CONFIG = {
  big: {
    icon: Star,
    label: "Big",
    limit: 1,
    color: "text-[#6C3CE1]",
    dotColor: "bg-[#6C3CE1]",
  },
  medium: {
    icon: Circle,
    label: "Medium",
    limit: 3,
    color: "text-[#00C6AE]",
    dotColor: "bg-[#00C6AE]",
  },
  small: {
    icon: Minus,
    label: "Small",
    limit: 5,
    color: "text-muted-foreground",
    dotColor: "bg-muted-foreground",
  },
} as const

// ─── Add Task Form ────────────────────────────────────────────────────────────

function AddTaskForm({
  goalId,
  onAdd,
  onCancel,
}: {
  goalId: string
  onAdd: GoalTaskSectionProps["onCreateTask"]
  onCancel: () => void
}) {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [size, setSize] = useState<TaskSize>("medium")
  const [dueDate, setDueDate] = useState(new Date().toISOString().split("T")[0])
  const [minutes, setMinutes] = useState("")
  const [intention, setIntention] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    startTransition(async () => {
      await onAdd({
        goalId,
        title,
        size,
        dueDate: dueDate || null,
        estimatedMinutes: minutes ? parseInt(minutes) : null,
        implementationIntention: intention || null,
      })
      router.refresh()
      onCancel()
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#6C3CE1]/30 rounded-md p-4 bg-[#6C3CE1]/3 space-y-3"
    >
      <p className="text-xs font-semibold text-[#6C3CE1] uppercase tracking-wide">
        New Task
      </p>

      <div className="space-y-1.5">
        <Label className="text-xs">Task *</Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Draft ReactConf CFP abstract"
          autoFocus
          required
        />
      </div>

      <div className="flex gap-3">
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Size</Label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value as TaskSize)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="big">Big (1 per day)</option>
            <option value="medium">Medium (up to 3)</option>
            <option value="small">Small (up to 5)</option>
          </select>
        </div>
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Due Date</Label>
          <Input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <div className="space-y-1.5 w-24">
          <Label className="text-xs">Minutes</Label>
          <Input
            type="number"
            min={1}
            max={480}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            placeholder="Est."
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">
          Implementation Intention{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
          placeholder='e.g. "When I sit down at 9am, I will open the draft doc."'
        />
      </div>

      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          size="sm"
          disabled={isPending || !title.trim()}
          className="bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            "Add Task"
          )}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={onCancel}
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}

// ─── Task Row ─────────────────────────────────────────────────────────────────

function TaskRow({
  task,
  userId,
  goalId,
  onDelete,
}: {
  task: Task
  userId: string
  goalId: string
  onDelete: (data: { id: string; goalId: string }) => Promise<void>
}) {
  const router = useRouter()
  const [completed, setCompleted] = useState(!!task.completed_at)
  const [deleting, setDeleting] = useState(false)
  const [toggling, setToggling] = useState(false)

  async function handleToggle() {
    setToggling(true)
    const supabase = createClient()
    const newCompleted = !completed
    setCompleted(newCompleted)
    await supabase
      .from("tasks")
      .update({
        completed_at: newCompleted ? new Date().toISOString() : null,
      })
      .eq("id", task.id)
      .eq("user_id", userId)
    router.refresh()
    setToggling(false)
  }

  async function handleDelete() {
    if (!confirm("Delete this task?")) return
    setDeleting(true)
    try {
      await onDelete({ id: task.id, goalId })
      router.refresh()
    } finally {
      setDeleting(false)
    }
  }

  const dueDate = task.due_date
    ? new Date(task.due_date + "T00:00:00")
    : null
  const isOverdue =
    !completed && dueDate && dueDate < new Date()

  return (
    <div
      className={cn(
        "group flex items-center gap-3 p-2.5 rounded-sm border transition-all",
        completed
          ? "bg-muted/50 border-transparent opacity-60"
          : "border-border hover:border-[#6C3CE1]/30 hover:bg-accent"
      )}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        disabled={toggling}
        className={cn(
          "h-4 w-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors",
          completed
            ? "bg-[#6C3CE1] border-[#6C3CE1]"
            : "border-muted-foreground hover:border-[#6C3CE1]"
        )}
      >
        {toggling ? (
          <Loader2 className="h-2.5 w-2.5 animate-spin text-white" />
        ) : completed ? (
          <svg
            className="h-2.5 w-2.5 text-white"
            fill="none"
            viewBox="0 0 12 12"
          >
            <path
              d="M10 3L5 8.5 2 5.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </button>

      {/* Title */}
      <span
        className={cn(
          "text-sm flex-1 min-w-0 truncate",
          completed && "line-through text-muted-foreground"
        )}
      >
        {task.title}
      </span>

      {/* Meta */}
      <div className="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        {task.estimated_minutes && (
          <span className="text-xs text-muted-foreground">
            {task.estimated_minutes}m
          </span>
        )}
        {dueDate && (
          <span
            className={cn(
              "text-xs",
              isOverdue ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {dueDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        )}
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="text-muted-foreground hover:text-destructive transition-colors p-0.5"
        >
          {deleting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Trash2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  )
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export function GoalTaskSection({
  goalId,
  tasks,
  userId,
  onCreateTask,
  onDeleteTask,
}: GoalTaskSectionProps) {
  const [showAddTask, setShowAddTask] = useState(false)

  const activeFilter = "all"
  const displayTasks =
    activeFilter === "all"
      ? tasks
      : tasks.filter((t) => !t.completed_at)

  const completedCount = tasks.filter((t) => t.completed_at).length

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">
          Tasks{" "}
          <span className="text-sm font-normal text-muted-foreground">
            {completedCount}/{tasks.length} done
          </span>
        </h2>
        {!showAddTask && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAddTask(true)}
            className="text-xs"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add Task
          </Button>
        )}
      </div>

      {showAddTask && (
        <AddTaskForm
          goalId={goalId}
          onAdd={onCreateTask}
          onCancel={() => setShowAddTask(false)}
        />
      )}

      {tasks.length === 0 && !showAddTask && (
        <div className="text-center py-8 border border-dashed rounded-lg text-muted-foreground">
          <p className="text-sm">No tasks yet.</p>
          <p className="text-xs mt-1">
            Break your goal into daily actions.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => setShowAddTask(true)}
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add First Task
          </Button>
        </div>
      )}

      {(["big", "medium", "small"] as const).map((size) => {
        const config = SIZE_CONFIG[size]
        const Icon = config.icon
        const sizeTasks = displayTasks.filter((t) => t.size === size)
        if (sizeTasks.length === 0) return null

        const completed = sizeTasks.filter((t) => t.completed_at).length

        return (
          <div key={size}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Icon className={cn("h-3.5 w-3.5", config.color)} />
              <span className={cn("text-xs font-semibold", config.color)}>
                {config.label}
              </span>
              <Badge variant="outline" className="text-xs py-0 px-1.5">
                {completed}/{sizeTasks.length}
              </Badge>
            </div>
            <div className="space-y-1">
              {sizeTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  userId={userId}
                  goalId={goalId}
                  onDelete={onDeleteTask}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
