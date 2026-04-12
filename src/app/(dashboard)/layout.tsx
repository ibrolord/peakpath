import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { MissionTower } from "@/components/mission-tower"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/login")

  const { data: profile } = await supabase
    .from("users")
    .select("name, vision_statement")
    .eq("id", user.id)
    .single()

  // If no vision yet, send to onboarding
  if (!profile?.vision_statement) {
    redirect("/profile")
  }

  const { data: goals } = await supabase
    .from("goals")
    .select("id, title, category, status, target_year")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: true })

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <MissionTower
        userName={profile.name}
        visionStatement={profile.vision_statement}
        goals={goals ?? []}
      />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
