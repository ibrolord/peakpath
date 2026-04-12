"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Briefcase, TrendingUp, Flame, Star } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { GoalCategory } from "@/types/database"

const CATEGORIES: {
  value: GoalCategory
  label: string
  description: string
  icon: React.ElementType
  color: string
}[] = [
  {
    value: "career",
    label: "Career",
    description: "Work, promotion, skills",
    icon: Briefcase,
    color: "#3B82F6",
  },
  {
    value: "finance",
    label: "Finance",
    description: "Savings, income, investments",
    icon: TrendingUp,
    color: "#10B981",
  },
  {
    value: "fitness",
    label: "Fitness",
    description: "Health, training, nutrition",
    icon: Flame,
    color: "#F97316",
  },
  {
    value: "personal",
    label: "Personal Dev",
    description: "Learning, habits, mindset",
    icon: Star,
    color: "#8B5CF6",
  },
]

function NewGoalForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultCat = (searchParams.get("category") ?? "career") as GoalCategory

  const [category, setCategory] = useState<GoalCategory>(defaultCat)
  const [title, setTitle] = useState("")
  const [why, setWhy] = useState("")
  const [targetYear, setTargetYear] = useState(new Date().getFullYear() + 1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    setError("")
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        router.push("/login")
        return
      }
      const { data, error: dbErr } = await supabase
        .from("goals")
        .insert({
          user_id: user.id,
          title: title.trim(),
          category,
          why_statement: why.trim() || null,
          target_year: targetYear,
          status: "active",
          visibility: "public",
        })
        .select("id")
        .single()
      if (dbErr) throw dbErr
      router.push(`/goals/${data.id}`)
      router.refresh()
    } catch {
      setError("Failed to create goal. Please try again.")
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Goal</CardTitle>
        <CardDescription>
          Define what you want to achieve and why it matters.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-sm">
              {error}
            </p>
          )}

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setCategory(cat.value)}
                    className={cn(
                      "flex items-start gap-2.5 p-3 rounded-md border-2 text-left transition-colors",
                      category === cat.value
                        ? "border-[#6C3CE1] bg-[#6C3CE1]/5"
                        : "border-border hover:border-[#6C3CE1]/30"
                    )}
                  >
                    <Icon
                      className="h-4 w-4 mt-0.5 flex-shrink-0"
                      style={{ color: cat.color }}
                    />
                    <div>
                      <p className="text-sm font-medium" style={{ color: cat.color }}>
                        {cat.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {cat.description}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Goal Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Get promoted to Senior Manager by Dec 2026"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="why">
              Why does this matter?{" "}
              <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="why"
              value={why}
              onChange={(e) => setWhy(e.target.value)}
              placeholder="What deeper purpose does this serve? Connect it to your 5-year vision."
              className="min-h-[80px] resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="year">Target Year</Label>
            <Input
              id="year"
              type="number"
              min={new Date().getFullYear()}
              max={new Date().getFullYear() + 10}
              value={targetYear}
              onChange={(e) => setTargetYear(parseInt(e.target.value))}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              type="submit"
              disabled={loading || !title.trim()}
              className="bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
            >
              {loading ? "Creating..." : "Create Goal"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default function NewGoalPage() {
  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <Link
          href="/goals"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Goals
        </Link>
      </div>
      <Suspense fallback={null}>
        <NewGoalForm />
      </Suspense>
    </div>
  )
}
