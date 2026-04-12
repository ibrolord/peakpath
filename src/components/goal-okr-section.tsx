"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Check,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { OKRQuarter, MetricType } from "@/types/database"

// ─── Types ────────────────────────────────────────────────────────────────────

interface KeyResult {
  id: string
  description: string
  metric_type: string
  target_value: number
  current_value: number
}

interface Milestone {
  id: string
  title: string
  due_date: string
  completed_at: string | null
  notes: string | null
}

interface Okr {
  id: string
  objective: string
  quarter: string
  year: number
  progress_pct: number
  key_results: KeyResult[]
  milestones: Milestone[]
}

interface GoalOkrSectionProps {
  goalId: string
  okrs: Okr[]
  onCreateOkr: (data: {
    goalId: string
    objective: string
    quarter: OKRQuarter
    year: number
  }) => Promise<void>
  onCreateKeyResult: (data: {
    okrId: string
    goalId: string
    description: string
    metricType: MetricType
    targetValue: number
  }) => Promise<void>
  onUpdateKeyResultValue: (data: {
    id: string
    goalId: string
    currentValue: number
  }) => Promise<void>
  onCreateMilestone: (data: {
    okrId: string
    goalId: string
    title: string
    dueDate: string
    notes?: string
  }) => Promise<void>
  onToggleMilestone: (data: {
    id: string
    goalId: string
    completed: boolean
  }) => Promise<void>
}

const QUARTERS: OKRQuarter[] = ["Q1", "Q2", "Q3", "Q4"]
const METRIC_TYPES: { value: MetricType; label: string }[] = [
  { value: "number", label: "Number" },
  { value: "percent", label: "Percent" },
  { value: "boolean", label: "Yes/No" },
]

// ─── KR progress computation ──────────────────────────────────────────────────

function computeOkrProgress(krs: KeyResult[]): number {
  if (krs.length === 0) return 0
  const sum = krs.reduce((acc, kr) => {
    if (kr.target_value === 0) return acc + (kr.current_value > 0 ? 100 : 0)
    return acc + Math.min(100, (kr.current_value / kr.target_value) * 100)
  }, 0)
  return Math.round(sum / krs.length)
}

// ─── Add OKR Form ─────────────────────────────────────────────────────────────

function AddOkrForm({
  goalId,
  onAdd,
  onCancel,
}: {
  goalId: string
  onAdd: (data: {
    goalId: string
    objective: string
    quarter: OKRQuarter
    year: number
  }) => Promise<void>
  onCancel: () => void
}) {
  const router = useRouter()
  const [objective, setObjective] = useState("")
  const [quarter, setQuarter] = useState<OKRQuarter>("Q1")
  const [year, setYear] = useState(new Date().getFullYear())
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!objective.trim()) return
    startTransition(async () => {
      await onAdd({ goalId, objective, quarter, year })
      router.refresh()
      onCancel()
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#6C3CE1]/30 rounded-md p-4 bg-[#6C3CE1]/3 space-y-3 mt-3"
    >
      <p className="text-xs font-semibold text-[#6C3CE1] uppercase tracking-wide">
        New OKR
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs">Objective *</Label>
        <Input
          value={objective}
          onChange={(e) => setObjective(e.target.value)}
          placeholder="e.g. Build leadership visibility this quarter"
          autoFocus
          required
        />
      </div>
      <div className="flex gap-3">
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Quarter</Label>
          <select
            value={quarter}
            onChange={(e) => setQuarter(e.target.value as OKRQuarter)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {QUARTERS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Year</Label>
          <Input
            type="number"
            min={2020}
            max={2040}
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
          />
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          size="sm"
          disabled={isPending || !objective.trim()}
          className="bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            "Add OKR"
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

// ─── Add Key Result Form ──────────────────────────────────────────────────────

function AddKrForm({
  okrId,
  goalId,
  onAdd,
  onCancel,
}: {
  okrId: string
  goalId: string
  onAdd: (data: {
    okrId: string
    goalId: string
    description: string
    metricType: MetricType
    targetValue: number
  }) => Promise<void>
  onCancel: () => void
}) {
  const router = useRouter()
  const [description, setDescription] = useState("")
  const [metricType, setMetricType] = useState<MetricType>("number")
  const [targetValue, setTargetValue] = useState(1)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!description.trim()) return
    startTransition(async () => {
      await onAdd({ okrId, goalId, description, metricType, targetValue })
      router.refresh()
      onCancel()
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border rounded-md p-3 bg-muted/30 space-y-3 mt-2"
    >
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        New Key Result
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs">Description *</Label>
        <Input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Give 3 conference talks"
          autoFocus
          required
        />
      </div>
      <div className="flex gap-3">
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Metric</Label>
          <select
            value={metricType}
            onChange={(e) => setMetricType(e.target.value as MetricType)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {METRIC_TYPES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        {metricType !== "boolean" && (
          <div className="space-y-1.5 flex-1">
            <Label className="text-xs">Target</Label>
            <Input
              type="number"
              min={0}
              value={targetValue}
              onChange={(e) => setTargetValue(parseFloat(e.target.value) || 0)}
            />
          </div>
        )}
      </div>
      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          size="sm"
          disabled={isPending || !description.trim()}
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            "Add KR"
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

// ─── Add Milestone Form ───────────────────────────────────────────────────────

function AddMilestoneForm({
  okrId,
  goalId,
  onAdd,
  onCancel,
}: {
  okrId: string
  goalId: string
  onAdd: (data: {
    okrId: string
    goalId: string
    title: string
    dueDate: string
    notes?: string
  }) => Promise<void>
  onCancel: () => void
}) {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [notes, setNotes] = useState("")
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !dueDate) return
    startTransition(async () => {
      await onAdd({ okrId, goalId, title, dueDate, notes: notes || undefined })
      router.refresh()
      onCancel()
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border rounded-md p-3 bg-muted/30 space-y-3 mt-2"
    >
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        New Milestone
      </p>
      <div className="space-y-1.5">
        <Label className="text-xs">Title *</Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Submit CFP to 5 conferences"
          autoFocus
          required
        />
      </div>
      <div className="flex gap-3">
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Due Date *</Label>
          <Input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs">Notes (optional)</Label>
          <Input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any context..."
          />
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          size="sm"
          disabled={isPending || !title.trim() || !dueDate}
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            "Add Milestone"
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

// ─── KR Row (with inline current-value update) ────────────────────────────────

function KrRow({
  kr,
  goalId,
  onUpdate,
}: {
  kr: KeyResult
  goalId: string
  onUpdate: (data: {
    id: string
    goalId: string
    currentValue: number
  }) => Promise<void>
}) {
  const router = useRouter()
  const [value, setValue] = useState(String(kr.current_value))
  const [saving, setSaving] = useState(false)

  const pct =
    kr.target_value === 0
      ? kr.current_value > 0
        ? 100
        : 0
      : Math.min(100, Math.round((kr.current_value / kr.target_value) * 100))

  async function handleBlur() {
    const num = parseFloat(value)
    if (isNaN(num) || num === kr.current_value) return
    setSaving(true)
    try {
      await onUpdate({ id: kr.id, goalId, currentValue: num })
      router.refresh()
    } finally {
      setSaving(false)
    }
  }

  const displayTarget =
    kr.metric_type === "boolean"
      ? kr.current_value >= 1
        ? "Done"
        : "Not done"
      : `${kr.current_value}/${kr.target_value}${kr.metric_type === "percent" ? "%" : ""}`

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 min-w-0">
        <p className="text-xs text-foreground truncate">{kr.description}</p>
        <div className="flex items-center gap-2 mt-1">
          <Progress value={pct} className="h-1.5 flex-1" />
          <span className="text-xs text-muted-foreground flex-shrink-0 w-8 text-right">
            {pct}%
          </span>
        </div>
      </div>
      {kr.metric_type !== "boolean" ? (
        <div className="flex items-center gap-1 flex-shrink-0">
          <input
            type="number"
            min={0}
            className="w-16 text-xs border border-input rounded px-1.5 py-1 bg-background text-center"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={handleBlur}
            title="Current value (click to update)"
          />
          <span className="text-xs text-muted-foreground">
            /{kr.target_value}
            {kr.metric_type === "percent" ? "%" : ""}
          </span>
          {saving && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
        </div>
      ) : (
        <button
          onClick={async () => {
            setSaving(true)
            const newVal = kr.current_value >= 1 ? 0 : 1
            await onUpdate({ id: kr.id, goalId, currentValue: newVal })
            router.refresh()
            setSaving(false)
          }}
          className={cn(
            "h-5 w-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors",
            kr.current_value >= 1
              ? "bg-[#6C3CE1] border-[#6C3CE1] text-white"
              : "border-muted-foreground"
          )}
          title={displayTarget}
        >
          {kr.current_value >= 1 && <Check className="h-3 w-3" />}
        </button>
      )}
    </div>
  )
}

// ─── OKR Card ─────────────────────────────────────────────────────────────────

function OkrCard({
  okr,
  goalId,
  onCreateKeyResult,
  onUpdateKeyResultValue,
  onCreateMilestone,
  onToggleMilestone,
}: {
  okr: Okr
  goalId: string
  onCreateKeyResult: GoalOkrSectionProps["onCreateKeyResult"]
  onUpdateKeyResultValue: GoalOkrSectionProps["onUpdateKeyResultValue"]
  onCreateMilestone: GoalOkrSectionProps["onCreateMilestone"]
  onToggleMilestone: GoalOkrSectionProps["onToggleMilestone"]
}) {
  const router = useRouter()
  const [expanded, setExpanded] = useState(true)
  const [showAddKr, setShowAddKr] = useState(false)
  const [showAddMilestone, setShowAddMilestone] = useState(false)
  const [togglingMilestone, setTogglingMilestone] = useState<string | null>(null)

  const progress = computeOkrProgress(okr.key_results)

  async function handleToggleMilestone(m: Milestone) {
    setTogglingMilestone(m.id)
    try {
      await onToggleMilestone({
        id: m.id,
        goalId,
        completed: !!m.completed_at,
      })
      router.refresh()
    } finally {
      setTogglingMilestone(null)
    }
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      {/* OKR Header */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-2 w-full px-4 py-3 bg-card hover:bg-accent transition-colors text-left"
      >
        {expanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        )}
        <span className="text-xs font-bold text-[#6C3CE1] flex-shrink-0">
          {okr.quarter} {okr.year}
        </span>
        <span className="text-sm font-medium flex-1 truncate">{okr.objective}</span>
        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <div className="w-16 hidden sm:block">
            <Progress value={progress} className="h-1.5" />
          </div>
          <span className="text-xs text-muted-foreground w-8 text-right">
            {progress}%
          </span>
        </div>
      </button>

      {/* OKR Body */}
      {expanded && (
        <div className="px-4 pb-4 pt-2 space-y-4 border-t border-border">
          {/* Key Results */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Key Results ({okr.key_results.length})
              </p>
              {!showAddKr && (
                <button
                  onClick={() => setShowAddKr(true)}
                  className="text-xs text-[#6C3CE1] hover:underline flex items-center gap-1"
                >
                  <Plus className="h-3 w-3" />
                  Add KR
                </button>
              )}
            </div>

            {okr.key_results.length === 0 && !showAddKr && (
              <p className="text-xs text-muted-foreground italic">
                No key results yet. Add measurable outcomes.
              </p>
            )}

            <div className="space-y-2">
              {okr.key_results.map((kr, i) => (
                <div key={kr.id} className="flex items-start gap-2">
                  <span className="text-xs text-muted-foreground font-mono mt-0.5 flex-shrink-0 w-4">
                    {i + 1}.
                  </span>
                  <div className="flex-1 min-w-0">
                    <KrRow
                      kr={kr}
                      goalId={goalId}
                      onUpdate={onUpdateKeyResultValue}
                    />
                  </div>
                </div>
              ))}
            </div>

            {showAddKr && (
              <AddKrForm
                okrId={okr.id}
                goalId={goalId}
                onAdd={onCreateKeyResult}
                onCancel={() => setShowAddKr(false)}
              />
            )}
          </div>

          {/* Milestones */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Milestones ({okr.milestones.length})
              </p>
              {!showAddMilestone && (
                <button
                  onClick={() => setShowAddMilestone(true)}
                  className="text-xs text-[#6C3CE1] hover:underline flex items-center gap-1"
                >
                  <Plus className="h-3 w-3" />
                  Add Milestone
                </button>
              )}
            </div>

            {okr.milestones.length === 0 && !showAddMilestone && (
              <p className="text-xs text-muted-foreground italic">
                No milestones yet. Add monthly checkpoints.
              </p>
            )}

            <div className="space-y-1.5">
              {okr.milestones
                .slice()
                .sort(
                  (a, b) =>
                    new Date(a.due_date).getTime() -
                    new Date(b.due_date).getTime()
                )
                .map((m) => {
                  const isCompleted = !!m.completed_at
                  const isToggling = togglingMilestone === m.id
                  const dueDate = new Date(m.due_date)
                  const isOverdue =
                    !isCompleted && dueDate < new Date()

                  return (
                    <div
                      key={m.id}
                      className={cn(
                        "flex items-center gap-2.5 p-2 rounded-sm transition-colors",
                        isCompleted ? "opacity-60" : ""
                      )}
                    >
                      <button
                        onClick={() => handleToggleMilestone(m)}
                        disabled={isToggling}
                        className={cn(
                          "h-4 w-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                          isCompleted
                            ? "bg-[#00C6AE] border-[#00C6AE]"
                            : "border-muted-foreground hover:border-[#00C6AE]"
                        )}
                      >
                        {isToggling ? (
                          <Loader2 className="h-2.5 w-2.5 animate-spin text-white" />
                        ) : isCompleted ? (
                          <Check className="h-2.5 w-2.5 text-white" />
                        ) : null}
                      </button>
                      <span
                        className={cn(
                          "text-xs flex-1",
                          isCompleted && "line-through text-muted-foreground"
                        )}
                      >
                        {m.title}
                      </span>
                      <span
                        className={cn(
                          "text-xs flex-shrink-0",
                          isCompleted
                            ? "text-muted-foreground"
                            : isOverdue
                            ? "text-destructive"
                            : "text-muted-foreground"
                        )}
                      >
                        {dueDate.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  )
                })}
            </div>

            {showAddMilestone && (
              <AddMilestoneForm
                okrId={okr.id}
                goalId={goalId}
                onAdd={onCreateMilestone}
                onCancel={() => setShowAddMilestone(false)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export function GoalOkrSection({
  goalId,
  okrs,
  onCreateOkr,
  onCreateKeyResult,
  onUpdateKeyResultValue,
  onCreateMilestone,
  onToggleMilestone,
}: GoalOkrSectionProps) {
  const [showAddOkr, setShowAddOkr] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">
          OKRs{" "}
          <span className="text-sm font-normal text-muted-foreground">
            (Quarterly Objectives)
          </span>
        </h2>
        {!showAddOkr && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAddOkr(true)}
            className="text-xs"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add OKR
          </Button>
        )}
      </div>

      {okrs.length === 0 && !showAddOkr && (
        <div className="text-center py-8 border border-dashed rounded-lg text-muted-foreground">
          <p className="text-sm">No OKRs yet.</p>
          <p className="text-xs mt-1">
            Break this goal into quarterly objectives with measurable key
            results.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => setShowAddOkr(true)}
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add First OKR
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {okrs.map((okr) => (
          <OkrCard
            key={okr.id}
            okr={okr}
            goalId={goalId}
            onCreateKeyResult={onCreateKeyResult}
            onUpdateKeyResultValue={onUpdateKeyResultValue}
            onCreateMilestone={onCreateMilestone}
            onToggleMilestone={onToggleMilestone}
          />
        ))}
      </div>

      {showAddOkr && (
        <AddOkrForm
          goalId={goalId}
          onAdd={onCreateOkr}
          onCancel={() => setShowAddOkr(false)}
        />
      )}
    </div>
  )
}
