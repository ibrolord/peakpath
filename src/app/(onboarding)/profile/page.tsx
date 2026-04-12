"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function OnboardingProfilePage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [timezone, setTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
  )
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
      .update({ name, timezone })
      .eq("id", user.id)

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push("/vision")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span className="font-medium text-[#6C3CE1]">Step 1</span>
          <span>of 3</span>
          <div className="flex gap-1 ml-2">
            <span className="h-1.5 w-6 rounded-full bg-[#6C3CE1]" />
            <span className="h-1.5 w-6 rounded-full bg-muted" />
            <span className="h-1.5 w-6 rounded-full bg-muted" />
          </div>
        </div>
        <CardTitle>Tell us about yourself</CardTitle>
        <CardDescription>
          We&apos;ll personalize your PeakPath experience around your profile.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-sm">
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              placeholder="How should we call you?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Input
              id="timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              placeholder="e.g. America/New_York"
            />
            <p className="text-xs text-muted-foreground">
              Used for daily reminders and streak tracking
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full bg-[#6C3CE1] hover:bg-[#6C3CE1]/90"
            disabled={loading || !name.trim()}
          >
            {loading ? "Saving..." : "Continue →"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
