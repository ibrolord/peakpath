"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { GoalCategory } from "@/types/database"

const CATEGORIES: { value: GoalCategory; label: string; color: string; description: string }[] = [
  { value: "career", label: "Career", color: "#3B82F6", description: "Work, promotion, skills" },
  { value: "finance", label: "Finance", color: "#10B981", description: "Savings, income, investments" },
  { value: "fitness", label: "Fitness", color: "#F97316", description: "Health, training, nutrition" },
  { value: "personal", label: "Personal Dev", color: "#8B5CF6", description: "Learning, habits, mindset" },
]

export default function OnboardingFirstGoalPage() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState<GoalCategory | null>(null)
  const [whyStatement, setWhyStatement] = useState("")
  const [targetYear, setTargetYear] = useState(new Date().getFullYear() + 1)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!category) {
      setError("Please select a category")
      return
    }
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push("/login")
      return
    }

    const { error } = await supabase.from("goals").insert({
      user_id: user.id,
      title: title.trim(),
      category,
      why_statement: whyStatement.trim() || null,
      target_year: targetYear,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span className="font-medium text-[#6C3CE1]">Step 3</span>
          <span>of 3</span>
          <div className="flex gap-1 ml-2">
            <span className="h-1.5 w-6 rounded-full bg-[#6C3CE1]" />
            <span className="h-1.5 w-6 rounded-full bg-[#6C3CE1]" />
            <span className="h-1.5 w-6 rounded-full bg-[#6C3CE1]" />
          </div>
        </div>
        <CardTitle>Your First Big Goal</CardTitle>
        <CardDescription>
          What&apos;s the most important thing you want to achieve this year? Start with one.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-5">
          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-sm">
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label>Category</Label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`flex flex-col items-start p-3 rounded-md border-2 text-left transition-colors ${
                    category === cat.value
                      ? "border-[#6C3CE1] bg-[#6C3CE1]/5"
                      : "border-border hover:border-[#6C3CE1]/30"
                  }`}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: cat.color }}
                  >
                    {cat.label}
                  </span>
                  <span className="text-xs text-muted-foreground">{cat.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Goal Title</Label>
            <Input
              id="title"
              placeholder="e.g. Get promoted to Senior Manager"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="why">Why does this matter? (optional)</Label>
            <Textarea
              id="why"
              placeholder="e.g. Leading a team lets me multiply my impact and mentor others."
              value={whyStatement}
              onChange={(e) => setWhyStatement(e.target.value)}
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
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push("/vision")}
          >
            ← Back
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
            disabled={loading || !title.trim() || !category}
          >
            {loading ? "Creating..." : "Go to My Dashboard →"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
