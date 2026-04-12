"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const VISION_PROMPTS = [
  "What does your ideal life look like in 5 years?",
  "What role are you in? Where do you live? Who are you with?",
  "What have you achieved that you're most proud of?",
]

export default function OnboardingVisionPage() {
  const router = useRouter()
  const [vision, setVision] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push("/login")
      return
    }

    const { error } = await supabase
      .from("users")
      .update({ vision_statement: vision.trim() })
      .eq("id", user.id)

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push("/first-goal")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span className="font-medium text-[#6C3CE1]">Step 2</span>
          <span>of 3</span>
          <div className="flex gap-1 ml-2">
            <span className="h-1.5 w-6 rounded-full bg-[#6C3CE1]" />
            <span className="h-1.5 w-6 rounded-full bg-[#6C3CE1]" />
            <span className="h-1.5 w-6 rounded-full bg-muted" />
          </div>
        </div>
        <CardTitle>Your 5-Year Vision</CardTitle>
        <CardDescription>
          Every goal you set in PeakPath connects back to this. Be specific and inspiring.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-sm">
              {error}
            </p>
          )}
          <div className="rounded-md bg-[#6C3CE1]/5 border border-[#6C3CE1]/20 p-3 space-y-1">
            {VISION_PROMPTS.map((prompt, i) => (
              <p key={i} className="text-xs text-muted-foreground">
                • {prompt}
              </p>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="vision">Describe your ideal life in 5 years</Label>
            <Textarea
              id="vision"
              placeholder="In 5 years, I am a VP of Engineering leading a 50-person team at a company building products that matter. I live in a city I love, I'm financially free, and I wake up energized every day..."
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className="min-h-[140px] resize-none"
              required
            />
            <p className="text-xs text-muted-foreground text-right">
              {vision.length} / 500 chars
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push("/profile")}
          >
            ← Back
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
            disabled={loading || vision.trim().length < 20}
          >
            {loading ? "Saving..." : "Continue →"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
